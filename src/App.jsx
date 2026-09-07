import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AccentProvider } from "./context/AccentContext.jsx";
import Background from "./components/Background.jsx";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Project from "./pages/Project.jsx";
import NotFound from "./pages/NotFound.jsx";
import { BG, FONTS, EASE } from "./styles/tokens.js";

const MotionMain = motion.main;

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        // let the route transition mount first
        const t = setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 60);
        return () => clearTimeout(t);
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <AccentProvider>
      <div style={{ minHeight: "100vh", background: BG, color: "#fff", fontFamily: FONTS.sora }}>
        <Background />
        <Nav />
        <ScrollToTop />
        <AnimatePresence mode="wait" initial={false}>
          <MotionMain
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ position: "relative", zIndex: 10 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/:projectId" element={<Project />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </MotionMain>
        </AnimatePresence>
        <Footer />
      </div>
    </AccentProvider>
  );
}
