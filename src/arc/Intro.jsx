import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { HERO } from "../data/site.js";
import { PROJECTS } from "../data/projects/index.js";
import { mediaOf } from "./cards.js";
import { markIntroSeen } from "./introSeen.js";
import Headshot from "../components/Headshot.jsx";

const MotionDiv = motion.div;
const MotionSpan = motion.span;
const MotionP = motion.p;
const MotionH2 = motion.h2;
const IN_OUT = [0.76, 0, 0.24, 1];
const OUT = [0.22, 1, 0.36, 1];
const AROUND = 2 * Math.PI * 47; // the ring's length, in its own units

// The stills the wheel opens on, fetched while the ring fills.
const WARM = PROJECTS.map((p) => mediaOf(p)?.src).filter(Boolean);

/**
 * The loading screen: the photo in the middle of a dark screen, a ring
 * filling around it, the name rising in underneath. When the
 * ring closes, the screen opens outward from the photo onto the site, and the
 * name flies up into the top bar.
 */
export default function Intro({ onDone }) {
  const [count, setCount] = useState(0);
  const name = useRef(null);
  // On the way out the big name shrinks and flies to where the header's name
  // sits, so it reads as the same name landing in the top bar.
  const flyToHeader = () => {
    const from = name.current, to = document.getElementById("home-name");
    if (!from || !to) return { opacity: 0 };
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const scale = parseFloat(getComputedStyle(to).fontSize) / parseFloat(getComputedStyle(from).fontSize);
    return { x: b.left - a.left, y: b.top - a.top, scale, opacity: [1, 1, 0], transition: { duration: 0.95, ease: IN_OUT, opacity: { duration: 0.95, times: [0, 0.8, 1] } } };
  };

  useEffect(() => {
    let loaded = 0;
    WARM.forEach((src) => {
      const image = new window.Image();
      image.onload = image.onerror = () => { loaded += 1; };
      image.src = src;
    });

    let frame = 0, started = null, shown = 0, finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      markIntroSeen();
      onDone();
    };
    // The ring follows the pictures loading, but never closes faster than 2.4s.
    frame = requestAnimationFrame(function step(now) {
      started ??= now;
      const elapsed = now - started;
      const ready = elapsed > 5000 ? 1 : WARM.length ? loaded / WARM.length : 1;
      const goal = Math.min(ready, elapsed / 2400);
      shown += (goal - shown) * 0.2;
      if (goal === 1 && shown > 0.995) shown = 1;
      setCount(Math.round(shown * 100));
      if (shown === 1 && elapsed > 2700) finish();
      else frame = requestAnimationFrame(step);
    });
    const limit = window.setTimeout(finish, 6500);
    window.addEventListener("pointerdown", finish);
    window.addEventListener("keydown", finish);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(limit);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };
  }, [onDone]);

  const [first, ...rest] = HERO.headline.split(" ");
  const words = [first, rest.join(" ")].filter(Boolean);
  const lit = Math.round((count / 100) * PROJECTS.length);

  return (
    <MotionDiv
      className="intro"
      style={{ "--hole": "-30%" }}
      exit="exit"
      variants={{ exit: { "--hole": "106%", transition: { duration: 1.15, ease: IN_OUT } } }}
    >
      <MotionP initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} className="intro-top">
        Portfolio <span>USC · Class of 2027</span>
      </MotionP>

      <MotionDiv className="intro-face" initial={{ opacity: 0, scale: 0.6, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, ease: OUT }}>
        <div className="intro-photo"><Headshot position="50% 12%" /></div>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="47" className="intro-ring-track" />
          <circle cx="50" cy="50" r="47" className="intro-ring" strokeDasharray={AROUND} strokeDashoffset={AROUND * (1 - count / 100)} />
          <circle r="2.2" className="intro-head" cx={50 + 47 * Math.cos((count / 100) * 2 * Math.PI)} cy={50 + 47 * Math.sin((count / 100) * 2 * Math.PI)} />
        </svg>
      </MotionDiv>

      <MotionH2 ref={name} aria-label={HERO.headline} className="intro-name" variants={{ exit: flyToHeader }}>
        {words.map((word, w) => (
          <span key={word} aria-hidden="true">
            {word.split("").map((letter, i) => (
              <MotionSpan key={i} initial={{ y: "110%", rotate: 6 }} animate={{ y: "0%", rotate: 0 }} transition={{ delay: 0.15 + 0.2 * w + 0.045 * i, duration: 0.8, ease: IN_OUT }}>
                {letter}
              </MotionSpan>
            ))}
          </span>
        ))}
      </MotionH2>

      <div className="intro-foot">
        <div className="intro-ticks" aria-hidden="true">
          {PROJECTS.map((p, i) => <i key={p.id} className={i < lit ? "lit" : undefined} />)}
        </div>
      </div>
    </MotionDiv>
  );
}
