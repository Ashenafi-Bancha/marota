# Marota Film and Software College — website

The public website of **Marota Film and Software College**, Wolaita Sodo, Ethiopia (https://marota.tech).

It is a single cinematic landing page, with no accounts, admin area or database:

- **3D hero**: a camera lens with a red aperture that opens as you scroll, ringed by a film reel of real Marota photos (React Three Fiber).
- **Programs**: the diploma pathway (choose a level and see its three fields and units) and every short course.
- **Life at Marota**: a scroll-driven horizontal film strip of campus photos.
- **Mentors, graduate testimonials, FAQ.**
- **Contact & admissions**: phone numbers, map, and an enquiry form that emails admissions through [FormSubmit](https://formsubmit.co). There is no backend.

## Rebranding

| What | Where |
| --- | --- |
| Colours and fonts | `src/brand/tokens.css` |
| Name, slogan, phones, address, socials, form address, 3D colours | `src/brand/brand.js` |
| Courses | `src/content/courses.js` |
| Instructors, testimonials, stats, FAQ, photos | `src/content/site.js` |
| Wordmark | `src/components/Wordmark.jsx` |

## Structure

```text
src/
├─ brand/        design tokens + brand facts
├─ content/      all page copy and course data
├─ components/   Nav, Footer, Preloader, SmoothScroll, Reveal, TiltCard, Wordmark
├─ sections/     Hero, About, Programs, Campus, Journey, Mentors, Voices, Faq, Contact
├─ three/        HeroScene (3D, lazy-loaded)
├─ pages/        Home, Privacy
├─ App.jsx
└─ main.jsx
```

## Development

Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview
npm run lint
```

No environment variables are needed.

## Deployment

Vercel. `vercel.json` rewrites every path to `/`, so `/privacy` and deep links work.

## Accessibility & performance

- People who prefer reduced motion get no smooth scrolling, intro, grain or 3D scene.
- The 3D scene is lazy-loaded, pauses when the hero is off-screen, and uses a lighter glass material on phones and low-core devices.
