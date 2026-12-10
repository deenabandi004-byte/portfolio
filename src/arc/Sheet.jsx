import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { mediaOf } from "./cards.js";
import Logo from "../components/Logo.jsx";
import ProjectBody from "../pages/Project.jsx";
import { ArrowLeft } from "./icons.jsx";

const MotionDiv = motion.div;
const MotionP = motion.p;
const MotionH1 = motion.h1;
const OUT = [0.22, 1, 0.36, 1];
const IN_OUT = [0.76, 0, 0.24, 1];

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
      <div className="hero-ground" style={{ background: `radial-gradient(80% 90% at 78% 30%, color-mix(in srgb, ${project.color} 24%, #15171c), #0c0d11 72%)` }} />
      <div className="hero-copy">
        {project.logo && <MotionDiv {...rise(0.15)}><Logo project={project} size={60} radius={15} /></MotionDiv>}
        <MotionH1 {...rise(0.25)} className={project.title.length > 14 ? "long" : undefined}>{project.title}</MotionH1>
        <MotionP {...rise(0.4)} className="hero-line">{project.line}</MotionP>
      </div>
      {cover?.src && <HeroMedia cover={cover} />}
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
