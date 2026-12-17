import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Image,
  Lightformer,
  MeshTransmissionMaterial,
  Sparkles,
} from "@react-three/drei";
import { brand } from "../brand/brand";
import { heroFrames } from "../content/site";

const RED = new THREE.Color(brand.colors.brand);
const BLADE = new THREE.Color(brand.colors.brand).multiplyScalar(0.62);
const damp = THREE.MathUtils.damp;
const tmp = new THREE.Vector3();

/* ---------- Lens parts ---------- */

function KnurledRing({ radius = 1.62, z = -0.45, count = 140 }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      m.position.set(Math.cos(a) * radius, Math.sin(a) * radius, z);
      m.rotation.set(0, 0, a);
      m.updateMatrix();
      ref.current.setMatrixAt(i, m.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [count, radius, z]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.07, 0.035, 0.34]} />
      <meshStandardMaterial color="#1a171d" metalness={1} roughness={0.45} />
    </instancedMesh>
  );
}

/** Classic camera iris: a red blade disc with an N-sided opening, blade edges drawn as dark seams. */
function irisShape(r, twist, n, R) {
  const rc = r / Math.cos(Math.PI / n);
  const verts = Array.from({ length: n }, (_, i) => {
    const a = twist + (i / n) * Math.PI * 2;
    return new THREE.Vector2(Math.cos(a) * rc, Math.sin(a) * rc);
  });
  const shape = new THREE.Shape();
  shape.absarc(0, 0, R, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.moveTo(verts[0].x, verts[0].y);
  for (let i = n - 1; i >= 0; i--) hole.lineTo(verts[i].x, verts[i].y);
  shape.holes.push(hole);
  return { shape, verts };
}

function Iris({ progress, blades = 9, R = 1.46 }) {
  const mesh = useRef();
  const seams = useRef();
  const radius = useRef(0.45);
  const seamGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(blades * 6), 3));
    return g;
  }, [blades]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    // breathe gently, then open wide as the visitor scrolls into the site
    const breathe = 0.42 + Math.sin(t * 0.7) * 0.1;
    const target = THREE.MathUtils.lerp(breathe, 1.3, progress.current);
    radius.current = damp(radius.current, target, 3, dt);
    const r = radius.current;
    const { shape, verts } = irisShape(r, -r * 1.4, blades, R);

    const old = mesh.current.geometry;
    mesh.current.geometry = new THREE.ShapeGeometry(shape, 48);
    old.dispose();

    const pos = seamGeo.attributes.position;
    const d = new THREE.Vector2();
    for (let i = 0; i < blades; i++) {
      const a = verts[i];
      const b = verts[(i + 1) % blades];
      d.subVectors(b, a).normalize();
      const vd = b.dot(d);
      const tt = -vd + Math.sqrt(Math.max(vd * vd - (b.lengthSq() - R * R), 0));
      pos.setXYZ(i * 2, b.x, b.y, 0.002);
      pos.setXYZ(i * 2 + 1, b.x + d.x * tt, b.y + d.y * tt, 0.002);
    }
    pos.needsUpdate = true;
  });

  return (
    <group position-z={-0.38}>
      <mesh ref={mesh}>
        <circleGeometry args={[R, 8]} />
        <meshStandardMaterial color={BLADE} metalness={0.6} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments ref={seams} geometry={seamGeo}>
        <lineBasicMaterial color="#1a0204" />
      </lineSegments>
    </group>
  );
}

function Lens({ progress, quality }) {
  const group = useRef();
  const core = useRef();

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const p = progress.current;
    if (group.current) {
      group.current.rotation.y = damp(group.current.rotation.y, state.pointer.x * 0.35 - 0.25, 3, dt);
      group.current.rotation.x = damp(group.current.rotation.x, -state.pointer.y * 0.25 + 0.08, 3, dt);
      group.current.position.z = damp(group.current.position.z, p * 2.4, 4, dt);
    }
    if (core.current) {
      core.current.material.emissiveIntensity = 1.4 + Math.sin(t * 1.4) * 0.25 + p * 2;
    }
  });

  return (
    <group ref={group}>
      {/* barrel */}
      <mesh rotation-x={Math.PI / 2} position-z={-0.55}>
        <cylinderGeometry args={[1.52, 1.58, 1.3, 96, 1, true]} />
        <meshStandardMaterial color="#121014" metalness={1} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      {/* back plate */}
      <mesh position-z={-1.18}>
        <circleGeometry args={[1.56, 96]} />
        <meshStandardMaterial color="#09080b" metalness={0.6} roughness={0.6} />
      </mesh>
      {/* front bezel */}
      <mesh position-z={0.06}>
        <torusGeometry args={[1.5, 0.13, 32, 160]} />
        <meshStandardMaterial color="#1b181e" metalness={1} roughness={0.22} />
      </mesh>
      {/* gold signature ring */}
      <mesh position-z={0.17}>
        <torusGeometry args={[1.33, 0.022, 16, 160]} />
        <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={1.4} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position-z={-0.98}>
        <torusGeometry args={[1.6, 0.05, 16, 160]} />
        <meshStandardMaterial color="#1b181e" metalness={1} roughness={0.3} />
      </mesh>
      <mesh position-z={-0.12}>
        <torusGeometry args={[1.61, 0.018, 12, 160]} />
        <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.5} metalness={0.9} roughness={0.3} />
      </mesh>
      <KnurledRing />
      <Iris progress={progress} />

      {/* glowing core behind the iris */}
      <mesh ref={core} position-z={-0.46}>
        <circleGeometry args={[1.4, 64]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffe9e0" emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0, -0.6]} color={RED} intensity={10} distance={4} />

      {/* front glass element */}
      <mesh position-z={0.02} rotation-x={Math.PI / 2} scale={[1, 0.3, 1]}>
        <sphereGeometry args={[1.36, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2]} />
        {quality === "high" ? (
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            thickness={0.5}
            roughness={0.04}
            ior={1.45}
            chromaticAberration={0.12}
            anisotropy={0.25}
            distortion={0.15}
            distortionScale={0.4}
            temporalDistortion={0.05}
            color="#e6ecff"
          />
        ) : (
          <meshPhysicalMaterial
            color="#9fb3ff"
            transparent
            opacity={0.16}
            metalness={0.2}
            roughness={0.02}
            clearcoat={1}
          />
        )}
      </mesh>
    </group>
  );
}

/* ---------- Film-reel halo of real Marota photos turning around the lens ---------- */

function FrameRing({ progress, radius = 3.05, compact }) {
  const ring = useRef();
  const imgs = useRef([]);
  const holders = useRef([]);
  const frames = compact ? heroFrames.slice(0, 6) : heroFrames;
  const size = compact ? [1.05, 0.7] : [1.25, 0.82];

  useFrame((state, dt) => {
    if (!ring.current) return;
    ring.current.rotation.z -= dt * (0.05 + progress.current * 0.35);
    // keep every frame upright, like cars on a wheel
    holders.current.forEach((h) => h && (h.rotation.z = -ring.current.rotation.z));
    imgs.current.forEach((img) => {
      if (!img) return;
      const world = img.getWorldPosition(tmp);
      // frames light up on the right, fade where they pass behind the headline
      const lit = compact ? 0.75 : THREE.MathUtils.clamp((world.x + 0.6) / 2.6, 0.08, 1);
      img.material.grayscale = 1 - lit * 0.9;
      img.material.opacity = 0.12 + lit * 0.78;
    });
  });

  return (
    <group rotation={[0.42, -0.5, 0]} position-z={-1.1}>
      <group ref={ring}>
        {frames.map((url, i) => {
          const a = (i / frames.length) * Math.PI * 2;
          return (
            <group key={url} ref={(el) => (holders.current[i] = el)} position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
              {/* black film border with sprocket edge */}
              <mesh position-z={-0.01}>
                <planeGeometry args={[size[0] + 0.12, size[1] + 0.34]} />
                <meshBasicMaterial color="#0b0b0b" transparent opacity={0.85} />
              </mesh>
              <Image
                ref={(el) => (imgs.current[i] = el)}
                url={url}
                transparent
                radius={0.03}
                scale={size}
                side={THREE.DoubleSide}
              />
            </group>
          );
        })}
      </group>
    </group>
  );
}

function Rig({ progress }) {
  const { camera } = useThree();
  useFrame((state, dt) => {
    camera.position.x = damp(camera.position.x, state.pointer.x * 0.5, 2, dt);
    camera.position.y = damp(camera.position.y, state.pointer.y * 0.35 + progress.current * 0.6, 2, dt);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Stage({ progress, quality }) {
  const { viewport, size } = useThree();
  const compact = size.width < 768;
  // Sit to the right of the headline on wide screens, centred behind it on phones
  const x = compact ? 0 : Math.min(viewport.width * 0.2, 2.4);
  const s = compact ? 0.56 : 1;
  return (
    <group position={[x, compact ? 1.3 : 0.1, 0]} scale={s}>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.35}>
        <Lens progress={progress} quality={quality} />
      </Float>
      <Suspense fallback={null}>
        <FrameRing progress={progress} compact={compact} />
      </Suspense>
      <Sparkles count={compact ? 40 : 90} scale={[9, 5, 6]} size={2} speed={0.25} color="#ffffff" opacity={0.45} />
    </group>
  );
}

export default function HeroScene({ progress, active = true }) {
  const quality = useMemo(() => {
    if (typeof window === "undefined") return "low";
    const small = window.innerWidth < 768;
    const weak = (navigator.hardwareConcurrency || 4) <= 4;
    return small || weak ? "low" : "high";
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, quality === "high" ? 1.75 : 1.25]}
      camera={{ position: [0, 0, 7.2], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.25} />
      <spotLight position={[5, 6, 6]} angle={0.4} penumbra={1} intensity={60} color="#fff4e0" />
      <directionalLight position={[-6, -2, 3]} intensity={0.6} color={brand.colors.brand} />
      <Stage progress={progress} quality={quality} />
      <Rig progress={progress} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="ring" intensity={3} color={brand.colors.brandSoft} position={[0, 4, -6]} scale={4} />
        <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[-5, 2, 2]} scale={[6, 2, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[5, -1, 2]} scale={[4, 3, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="circle" intensity={2} color={brand.colors.brand} position={[0, -5, 4]} scale={3} />
      </Environment>
    </Canvas>
  );
}
