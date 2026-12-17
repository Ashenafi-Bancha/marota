import { useCallback, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { SmoothScroll } from "./components/SmoothScroll";
import { LanguageProvider } from "./i18n/LanguageProvider";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";

export default function App() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <BrowserRouter>
      <SmoothScroll>
        <LanguageProvider>
        <Preloader onDone={onDone} />
        <div className="grain-wrap" aria-hidden="true">
          <div className="grain" />
        </div>
        <Nav />
        <Routes>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
        </LanguageProvider>
      </SmoothScroll>
    </BrowserRouter>
  );
}
