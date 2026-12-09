import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { heroColorsOf, mediaOf } from "./cards.js";
import Logo from "../components/Logo.jsx";
import ProjectBody from "../pages/Project.jsx";
import { ArrowLeft } from "./icons.jsx";

const MotionDiv = motion.div;
const MotionP = motion.p;
const MotionH1 = motion.h1;
const MotionPath = motion.path;
const OUT = [0.22, 1, 0.36, 1];
const IN_OUT = [0.76, 0, 0.24, 1];

// Hand-drawn marks for the hero. Each draws itself in, like a pen stroke.
const DOODLES = {
  arrow: "M6 72 C 22 36 54 20 90 30 M70 12 L91 30 L68 46",
  sparks: "M50 6 L50 26 M50 74 L50 94 M6 50 L26 50 M74 50 L94 50 M19 19 L33 33 M67 67 L81 81 M81 19 L67 33 M33 67 L19 81",
  squiggle: "M4 58 Q 15 30 27 58 T 51 58 T 75 58 T 97 52",
  // one for each project: a small picture of what it is about
  envelope: "M10 28 H90 V76 H10 Z M10 30 L50 58 L90 30",
  camera: "M12 34 H32 L40 24 H60 L68 34 H88 V78 H12 Z M50 44 A12 12 0 1 0 50.1 44",
  question: "M34 34 C34 14 68 14 68 34 C68 48 50 48 50 64 M50 80 L50 82",
  chart: "M12 14 V86 H90 M22 70 L42 50 L56 60 L84 26 M68 26 H84 V42",
  board: "M12 18 H34 V70 H12 Z M40 18 H62 V52 H40 Z M68 18 H90 V82 H68 Z",
  play: "M50 8 A42 42 0 1 0 50.1 8 M40 32 L70 50 L40 68 Z",
  bars: "M14 86 V56 M38 86 V34 M62 86 V46 M86 86 V16",
  nodes: "M26 36 L50 58 L76 32 M50 58 L50 80 M24 22 A8 8 0 1 0 24.1 22 M78 18 A8 8 0 1 0 78.1 18 M50 80 A8 8 0 1 0 50.1 80",
  phone: "M30 10 H70 V90 H30 Z M44 80 H56 M36 34 Q43 24 50 34 T64 34",
  bubble: "M14 20 H86 V66 H44 L26 84 V66 H14 Z M32 40 H68 M32 52 H56",
};
const MARKS = {
  offerloop: "envelope", crosspost: "camera", mirror: "question", "edge-finder": "chart", "launch-crm": "board",
  addstudio: "play", "marketing-tracker": "bars", "memory-vault": "nodes", "support-agent": "bubble", "kill-call": "phone",
};
function Doodle({ name, color = "currentColor", delay = 0, className }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={`doodle ${className ?? ""}`} aria-hidden="true">
      <MotionPath
        d={DOODLES[name]}
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ pathLength: { delay, duration: 1.1, ease: "easeInOut" }, opacity: { delay, duration: 0.05 } }}
      />
    </svg>
  );
}

// Each part of the hero rises in a beat after the one before.
const rise = (delay) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.7, ease: OUT } });

// What plays beside the name: a phone recording in a phone, or the project's
// screen recording or screenshot in a tilted window.
function HeroMedia({ cover }) {
  const video = useRef(null);
  useEffect(() => { if (video.current) video.current.muted = true; }, []);
  const phone = cover.reel?.find((clip) => clip.fit === "contain");
  if (phone) {
    return (
      <MotionDiv {...rise(0.4)} className="hero-phone">
        <video ref={video} src={phone.src} autoPlay muted loop playsInline aria-hidden="true" />
      </MotionDiv>
    );
  }
  return (
    <MotionDiv {...rise(0.4)} className="hero-window">
      {cover.video
        ? <video ref={video} src={cover.video} poster={cover.src} autoPlay muted loop playsInline aria-hidden="true" />
        : <img src={cover.src} alt="" />}
    </MotionDiv>
  );
}

// The top of a project's page. It is revealed out of the card's own place on
// the ribbon: a window that starts as the card and opens to the full width.
function Hero({ project, from }) {
  const reduce = useReducedMotion();
  const cover = mediaOf(project);
  const [light, mid, dark] = heroColorsOf(project);
  const [start] = useState(() => {
    if (!from) return null;
    const height = Math.min(Math.max(0.74 * window.innerHeight, 460), 700);
    const right = Math.max(0, window.innerWidth - from.left - from.width);
    const bottom = Math.max(0, height - from.top - from.height);
    return `inset(${from.top}px ${right}px ${bottom}px ${Math.max(0, from.left)}px round 16px)`;
  });

  return (
    <MotionDiv
      className="hero-top"
      initial={reduce ? false : start ? { clipPath: start } : { opacity: 0 }}
      animate={{ clipPath: "inset(0px 0px 0px 0px round 0px)", opacity: 1 }}
      transition={{ duration: 0.75, ease: IN_OUT }}
    >
      <div className="hero-ground" style={{ background: `radial-gradient(90% 100% at 75% 30%, ${light}, ${mid} 55%, ${dark})` }} />
      <div className="hero-copy">
        {project.logo && <MotionDiv {...rise(0.15)}><Logo project={project} size={60} radius={15} /></MotionDiv>}
        <MotionH1 {...rise(0.25)} className={project.title.length > 14 ? "long" : undefined}>{project.title}</MotionH1>
        <MotionP {...rise(0.4)} className="hero-line">{project.line}</MotionP>
        {project.aside && (
          <div className="hero-note">
            <MotionP className="hero-aside" initial={{ opacity: 0, y: 10, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ delay: 1.1, duration: 0.5 }}>{project.aside}</MotionP>
            {cover?.src && <Doodle name="arrow" color="#ffe27a" delay={1.3} className="hero-arrow" />}
          </div>
        )}
      </div>
      {cover?.src && <HeroMedia cover={cover} />}
      <Doodle name="sparks" color="#ffffff" delay={0.8} className="hero-sparks" />
      <Doodle name={MARKS[project.id] || "squiggle"} color="rgba(255,255,255,0.75)" delay={1.6} className={cover?.src ? "hero-mark" : "hero-mark alone"} />
    </MotionDiv>
  );
}

/**
 * A project, opened over the ribbon. Scrolling up again at the very top, the
 * back button and Escape all return to the ribbon.
 */
export default function Sheet({ project, from, onClose }) {
  const pull = useRef({ armed: false, sum: 0, at: 0 });

  // Only a fresh upward scroll at the top counts, so the momentum left over
  // from scrolling back up the page does not close it by accident.
  function onWheel(event) {
    const state = pull.current;
    const gap = event.timeStamp - state.at;
    state.at = event.timeStamp;
    if (event.currentTarget.scrollTop > 0 || event.deltaY >= 0) { state.armed = false; state.sum = 0; return; }
    if (gap > 220) state.armed = true;
    if (gap > 650) state.sum = 0;
    if (!state.armed) return;
    state.sum -= Math.max(-110, event.deltaY);
    if (state.sum > 300) { state.armed = false; state.sum = 0; onClose(); }
  }

  return (
    <MotionDiv role="dialog" aria-modal="true" aria-label={project.title} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onWheel={onWheel} className="sheet" style={{ "--accent": project.color }}>
      <button type="button" autoFocus onClick={onClose} className="sheet-back"><ArrowLeft size={16} /> All projects</button>
      <Hero project={project} from={from} />
      <div className="sheet-body"><ProjectBody project={project} /></div>
    </MotionDiv>
  );
}
