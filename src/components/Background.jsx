import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useAccent } from "../context/accent.js";

const MotionDiv = motion.div;

const FLOATS = [
  { left: "8%", top: "15%", size: 12, delay: 0 },
  { left: "88%", top: "25%", size: 8, delay: 2 },
  { left: "15%", top: "70%", size: 10, delay: 1 },
  { left: "82%", top: "75%", size: 6, delay: 3 },
  { left: "50%", top: "40%", size: 4, delay: 0.5 },
  { left: "25%", top: "45%", size: 7, delay: 1.5 },
  { left: "70%", top: "55%", size: 5, delay: 2.5 },
];

const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

export default function Background() {
  const { accent } = useAccent();
  const reduce = useReducedMotion();
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: null, y: null });

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    let raf = null;
    const onMove = (e) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setMouse({ x: e.clientX, y: e.clientY }));
    };
    const onLeave = () => setMouse({ x: null, y: null });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const cx = typeof window !== "undefined" ? window.innerWidth / 2 : 960;
  const cy = typeof window !== "undefined" ? window.innerHeight / 2 : 540;
  const dx = mouse.x != null && !reduce ? (mouse.x - cx) / 80 : 0;
  const dy = mouse.y != null && !reduce ? (mouse.y - cy) / 80 : 0;
  const s = reduce ? 0 : scrollY;

  return (
    <>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: "-50%",
            animation: reduce ? "none" : "meshShift 25s ease-in-out infinite",
            background: `
              radial-gradient(ellipse 80% 50% at 20% 20%, rgba(15,23,42,0.95) 0%, transparent 50%),
              radial-gradient(ellipse 60% 80% at 80% 80%, rgba(30,27,44,0.9) 0%, transparent 50%),
              radial-gradient(ellipse 70% 60% at 50% 50%, rgba(10,10,11,1) 0%, transparent 60%)`,
          }}
        />
        {/* Accent glows: colour follows whatever section is in view */}
        <MotionDiv
          animate={{ background: `radial-gradient(ellipse 55% 45% at 75% 30%, ${accent}26 0%, transparent 65%)` }}
          transition={{ duration: reduce ? 0 : 1.4, ease: "easeInOut" }}
          style={{ position: "absolute", inset: 0, filter: "blur(40px)", transform: `translateY(${s * 0.04}px)` }}
        />
        <MotionDiv
          animate={{ background: `radial-gradient(ellipse 45% 40% at 20% 75%, ${accent}16 0%, transparent 65%)` }}
          transition={{ duration: reduce ? 0 : 1.8, ease: "easeInOut" }}
          style={{ position: "absolute", inset: 0, filter: "blur(60px)", transform: `translateY(${-s * 0.05}px)` }}
        />
      </div>

      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1 }}>
        {FLOATS.map((f, i) => (
          <div key={i} style={{ position: "absolute", left: f.left, top: f.top, width: f.size, height: f.size, animation: reduce ? "none" : "float 20s ease-in-out infinite", animationDelay: `${f.delay}s` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: i % 3 === 0 ? "50%" : 4, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.04)", transform: `translate(${dx}px, ${dy}px)`, transition: "transform 0.4s ease-out" }} />
          </div>
        ))}
      </div>

      <div style={{ position: "fixed", inset: 0, opacity: 0.025, pointerEvents: "none", zIndex: 2, backgroundImage: GRAIN }} />
    </>
  );
}
