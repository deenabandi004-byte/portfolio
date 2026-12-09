import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { HERO } from "../data/site.js";
import { PROJECTS } from "../data/projects/index.js";
import { mediaOf } from "./cards.js";
import { markIntroSeen } from "./introSeen.js";

const MotionDiv = motion.div;
const MotionSpan = motion.span;
const MotionP = motion.p;
const IN_OUT = [0.76, 0, 0.24, 1];

// The stills the ribbon opens on, fetched while the intro counts up.
const WARM = PROJECTS.map((p) => mediaOf(p)?.src).filter(Boolean);

// Letters rise into place one after another.
function Word({ text, delay }) {
  return (
    <span className="intro-word">
      {text.split("").map((letter, i) => (
        <MotionSpan key={i} initial={{ y: "110%", rotate: 8 }} animate={{ y: "0%", rotate: 0 }} transition={{ delay: delay + 0.045 * i, duration: 0.8, ease: IN_OUT }}>
          {letter}
        </MotionSpan>
      ))}
    </span>
  );
}

/** A cardinal and gold title card that counts to 100, then lifts away. */
export default function Intro({ onDone }) {
  const [count, setCount] = useState(0);
  const [first, ...rest] = HERO.headline.split(" ");
  const last = rest.join(" ");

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
    // The count follows the pictures loading, but never runs faster than 2.6s.
    frame = requestAnimationFrame(function step(now) {
      started ??= now;
      const elapsed = now - started;
      const ready = elapsed > 5000 ? 1 : WARM.length ? loaded / WARM.length : 1;
      const goal = Math.min(ready, elapsed / 2600);
      shown += (goal - shown) * 0.2;
      if (goal === 1 && shown > 0.995) shown = 1;
      setCount(Math.round(shown * 100));
      if (shown === 1 && elapsed > 2850) finish();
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

  return (
    <MotionDiv className="intro" exit={{ y: "-112%" }} transition={{ duration: 1, ease: IN_OUT }}>
      <div className="intro-curve intro-curve-gold" />
      <div className="intro-curve intro-curve-red" />
      <div className="intro-card">
        <MotionP initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} className="intro-school">
          University of Southern California
        </MotionP>
        <div>
          <h2 aria-label={HERO.headline} className="intro-name">
            <span aria-hidden="true">
              <Word text={first} delay={0.15} />
              {last && <Word text={last} delay={0.35} />}
            </span>
          </h2>
          <MotionP initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.7 }} className="intro-class">
            Class of 2026
          </MotionP>
        </div>
        <div>
          <div className="intro-row">
            <p className="intro-skip">Click to skip</p>
            <p className="intro-count">{count}</p>
          </div>
          <div className="intro-track"><div style={{ transform: `scaleX(${count / 100})` }} /></div>
        </div>
      </div>
    </MotionDiv>
  );
}
