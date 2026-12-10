import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PROJECTS, statsOf } from "../data/projects/index.js";
import { HERO, LINKS } from "../data/site.js";
import { mediaOf } from "../arc/cards.js";
import Logo from "../components/Logo.jsx";
import Intro from "../arc/Intro.jsx";
import { introWanted } from "../arc/introSeen.js";
import Sheet from "../arc/Sheet.jsx";
import Motif from "../arc/Motif.jsx";
import CardArt from "../arc/CardArt.jsx";
import { ArrowUpRight, GitHub, LinkedIn, Mail } from "../arc/icons.jsx";
import "../arc/arc.css";

const MotionDiv = motion.div;
const COUNT = PROJECTS.length;
const CONTACT = [
  { label: "Email", href: LINKS.email, Icon: Mail },
  { label: "GitHub", href: LINKS.github, Icon: GitHub },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: LinkedIn },
];
// Projects whose card shows a drawing (arc/CardArt.jsx) instead of a screenshot.
const DRAWN = ["support-agent", "memory-vault", "kill-call"];
const two = (n) => String(n).padStart(2, "0");

// React does not write the muted attribute, and some browsers will not autoplay
// without it, so the card's video is muted and started by hand as it mounts.
const startMuted = (el) => {
  if (!el) return;
  el.muted = true;
  el.play?.().catch(() => {});
};

// One project as a poster: its name, what it is, its first number, its screen.
function Card({ project, onTop, onClick, innerRef }) {
  const cover = mediaOf(project);
  const phone = cover?.reel?.find((clip) => clip.fit === "contain");
  // Its results: the headline numbers if it has them, else its first three figures.
  const stats = (project.cardStats || (statsOf(project).length ? statsOf(project) : project.outcomes?.metrics) || []).slice(0, 3);
  const drawn = DRAWN.includes(project.id);
  const video = phone?.src || cover?.video;
  return (
    <button
      ref={innerRef}
      type="button"
      className={`deck-card${cover?.src || drawn ? "" : " words"}${onTop ? " top" : ""}${project.marks?.length > 7 ? " many" : ""}`}
      style={{ "--p": project.color }}
      tabIndex={onTop ? 0 : -1}
      aria-hidden={onTop ? undefined : "true"}
      aria-label={`Open ${project.title}`}
      onClick={onClick}
    >
      {project.award && <span className="deck-award">{project.award}</span>}
      <span className="deck-name">
        {project.logo && <Logo project={project} size={30} radius={8} />}
        {project.title}
      </span>
      <span className="deck-line">{project.line}</span>
      {project.marks && (
        <span className="deck-marks">
          {project.marks.map((mark) => (mark.src
            ? <img key={mark.alt} src={mark.src} alt={mark.alt} title={mark.alt} />
            : <em key={mark.alt}>{mark.alt}</em>))}
          {project.marksMore && <i>{project.marksMore}</i>}
        </span>
      )}
      {stats.length > 0 && (
        <span className={`deck-stats${stats.length === 1 ? " one" : ""}`}>
          {stats.map((stat) => (
            <span key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </span>
          ))}
        </span>
      )}
      {drawn && <CardArt id={project.id} on={onTop} />}
      {cover?.src && !drawn && (
        <span className={phone ? "deck-phone" : `deck-window${project.cardWhole ? " whole" : ""}`}>
          {onTop && video
            ? <video ref={startMuted} src={video} poster={phone ? undefined : cover.src} autoPlay muted loop playsInline />
            : !phone && <img src={cover.src} alt="" loading="lazy" />}
        </span>
      )}
      <span className="deck-open">Open <ArrowUpRight size={16} /></span>
    </button>
  );
}

// A card's place on the wheel, `d` cards from the middle: it tips back and
// falls away above or below, the way a drum of cards would turn.
const PHONE = typeof window !== "undefined" ? window.matchMedia("(max-width: 899px)") : { matches: false };
function place(el, d) {
  const far = Math.abs(d);
  // On a phone the cards are a stack: the next ones wait underneath, slightly
  // smaller, and the one you swipe away lifts off the top and tilts as it goes.
  if (PHONE.matches) {
    if (d <= 0) {
      el.style.transform = `translate3d(${d * -10}%, ${d * 118}%, 0) rotate(${d * 7}deg)`;
      el.style.opacity = String(Math.max(0, Math.min(1, 1 + (d + 0.5) * 2.4)));
    } else {
      const under = Math.min(d, 3);
      el.style.transform = `translate3d(0, ${under * 15}px, 0) scale(${1 - under * 0.05})`;
      el.style.opacity = String(Math.max(0, Math.min(1, 2.7 - d)));
    }
    el.style.zIndex = String(100 - Math.round(d * 10));
    el.style.pointerEvents = far < 0.5 ? "auto" : "none";
    el.dataset.under = d > 0.45 ? "yes" : "no"; // a waiting card shows only its edge
    return;
  }
  el.style.transform = `translate3d(0, ${d * 64}%, ${-far * 300}px) rotateX(${Math.max(-2, Math.min(2, d)) * -34}deg)`;
  el.style.opacity = String(Math.max(0, Math.min(1, 1.5 - far * 0.9)));
  el.style.zIndex = String(100 - Math.round(far * 10));
  el.style.pointerEvents = far > 1.4 ? "none" : "auto";
}

/**
 * The whole site on one screen. A title card counts up and lifts away, and the
 * projects drop in: a wheel of cards that turns up and down, beside who made
 * them. `/` is the wheel, `/offerloop` is the wheel with Offerloop open.
 */
export default function Arc() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const openIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = openIndex >= 0 ? PROJECTS[openIndex] : null;
  const isOpen = !!project;

  // The intro plays once per visit, and never over a project someone linked to.
  const [intro, setIntro] = useState(() => (introWanted(isOpen) ? "playing" : "done"));
  const settled = intro === "done";
  const endIntro = useCallback(() => setIntro("done"), []);

  const [active, setActive] = useState(Math.max(0, openIndex));
  const [from, setFrom] = useState(null); // the card a project opens out of
  const cards = useRef([]);
  const wheel = useRef({ pos: Math.max(0, openIndex), goal: Math.max(0, openIndex), speed: 0, touched: 0 });
  const quietUntil = useRef(0);
  const live = useRef({ isOpen, settled });
  useEffect(() => { live.current = { isOpen, settled }; }, [isOpen, settled]);

  const turn = useCallback((by) => { wheel.current.goal = Math.round(wheel.current.goal) + by; }, []);
  const goTo = useCallback((index) => {
    const w = wheel.current;
    const here = ((Math.round(w.goal) % COUNT) + COUNT) % COUNT;
    let by = index - here;
    if (by > COUNT / 2) by -= COUNT;
    if (by < -COUNT / 2) by += COUNT;
    w.goal = Math.round(w.goal) + by;
    w.touched = performance.now();
  }, []);
  const openProject = useCallback((index) => {
    setFrom(cards.current[index]?.getBoundingClientRect() ?? null);
    navigate(`/${PROJECTS[index].id}`);
  }, [navigate]);
  // A trackpad keeps sending scroll for a moment after the fingers lift, so the
  // wheel sits still for a beat after a project closes.
  const close = useCallback(() => { quietUntil.current = performance.now() + 600; navigate("/"); }, [navigate]);

  // The wheel: a spring pulls it to where it has been asked to go.
  useEffect(() => {
    const w = wheel.current;
    let frame = 0, before = performance.now(), shown = -1, idle = performance.now(), settle = 0;
    function tick(now) {
      const dt = Math.min(0.05, (now - before) / 1000);
      before = now;
      if (reduced) { w.pos = w.goal; w.speed = 0; }
      else {
        w.speed += ((w.goal - w.pos) * 90 - w.speed * 17) * dt;
        w.pos += w.speed * dt;
      }
      cards.current.forEach((el, i) => {
        if (!el) return;
        let d = (((i - w.pos) % COUNT) + COUNT) % COUNT;
        if (d > COUNT / 2) d -= COUNT;
        place(el, d);
      });
      const at = ((Math.round(w.pos) % COUNT) + COUNT) % COUNT;
      if (at !== shown) { shown = at; setActive(at); }
      // left alone, it turns by itself every few seconds; after someone scrolls or
      // clicks it waits a while, then carries on
      if ((!w.touched || now - w.touched > 7000) && !reduced && live.current.settled && !live.current.isOpen) {
        if (now - idle > 6500) { w.goal = Math.round(w.goal) + 1; idle = now; }
      } else idle = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);

    function onWheel(event) {
      if (live.current.isOpen || !live.current.settled) return;
      const now = performance.now();
      if (now < quietUntil.current) { quietUntil.current = now + 160; return; }
      w.touched = performance.now();
      w.goal += Math.max(-0.5, Math.min(0.5, event.deltaY / 420));
      window.clearTimeout(settle);
      settle = window.setTimeout(() => { w.goal = Math.round(w.goal); }, 130);
    }
    function onKey(event) {
      if (live.current.isOpen) { if (event.key === "Escape") close(); return; }
      const by = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
      if (by) { w.touched = performance.now(); turn(by); }
    }
    let touchY = null, touchGoal = 0;
    const onTouchStart = (event) => { touchY = live.current.isOpen ? null : event.touches[0].clientY; touchGoal = w.goal; };
    function onTouchMove(event) {
      if (touchY === null) return;
      w.touched = performance.now();
      w.goal = touchGoal + (touchY - event.touches[0].clientY) / (window.innerHeight * 0.34);
    }
    const onTouchEnd = () => { if (touchY !== null) { touchY = null; w.goal = Math.round(w.goal + w.speed * 0.12); } };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [reduced, turn, close]);

  // When the title card lifts, the wheel spins down into place.
  useEffect(() => {
    if (settled && !reduced && !live.current.isOpen) wheel.current.pos = wheel.current.goal - 2.6;
  }, [settled, reduced]);

  useEffect(() => { document.title = project ? `${project.title} · ${HERO.headline}` : HERO.headline; }, [project]);
  useEffect(() => {
    document.documentElement.classList.add("arc-on");
    return () => document.documentElement.classList.remove("arc-on");
  }, []);

  return (
    <main className="arc" style={{ backgroundColor: project?.page ?? "#07080c" }}>
      <AnimatePresence>
        {intro === "playing" && <Intro key="intro" onDone={endIntro} />}
      </AnimatePresence>

      <MotionDiv inert={isOpen || !settled} animate={{ opacity: isOpen ? 0 : 1 }} transition={{ duration: 0.35 }} className={`home${settled ? " in" : ""}`} style={{ "--c": PROJECTS[active].color }}>
        {/* the front project's own screen, large and faint, behind everything */}
        <div className="home-backdrop" aria-hidden="true">
          {PROJECTS.map((p, i) => {
            const still = mediaOf(p)?.src;
            return still ? <i key={p.id} className={i === active ? "on" : undefined} style={{ backgroundImage: `url("${still}")` }} /> : null;
          })}
        </div>
        <div className="home-ground" aria-hidden="true" />
        <Motif key={PROJECTS[active].id} id={PROJECTS[active].id} color={PROJECTS[active].color} />
        <p className="home-number" aria-hidden="true">{two(active + 1)}</p>

        <header className="home-bar">
          <div className="home-who">
            <h1 id="home-name"><button type="button" title="Replay the intro" onClick={() => setIntro("playing")}>Nicholas Wittig</button></h1>
            <p className="home-role">USC 2027 · Co-Founder &amp; CEO, Offerloop</p>
          </div>
          <nav aria-label="Contact" className="home-links">
            <a href={LINKS.resumePdf} target="_blank" rel="noopener noreferrer" className="home-resume">Résumé</a>
            <Link to="/about" className="home-about">About</Link>
            {CONTACT.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} className="home-icon" {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <link.Icon size={18} />
              </a>
            ))}
          </nav>
        </header>

        <section className="deck" aria-label="Projects" aria-roledescription="carousel">
          <div className="deck-stack">
            {PROJECTS.map((p, i) => (
              <Card key={p.id} project={p} onTop={i === active} innerRef={(el) => { cards.current[i] = el; }} onClick={() => (i === active ? openProject(i) : goTo(i))} />
            ))}
          </div>
          {/* phones only: a hand showing the swipe, until the first card has gone */}
          <span className={`swipe-hint${active === 0 ? "" : " gone"}`} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10" />
              <path d="M12 10V8.5a1.5 1.5 0 0 1 3 0V11" />
              <path d="M15 11v-1a1.5 1.5 0 0 1 3 0v4.5c0 3.6-2.4 6-6 6h-1.2c-1.9 0-3.1-.8-4.2-2.2L4.2 14a1.5 1.5 0 0 1 2.4-1.8L9 14.5" />
            </svg>
            Swipe up
          </span>
        </section>

        <nav aria-label="Projects" className="rail">
          <p className="rail-count" aria-live="polite"><b>{two(active + 1)}</b> / {two(COUNT)}</p>
          {PROJECTS.map((p, i) => (
            <button key={p.id} type="button" onClick={() => goTo(i)} aria-current={i === active ? "true" : undefined} className={`rail-tick${i === active ? " on" : ""}`}>
              <span>{p.navName || p.title}</span>
            </button>
          ))}
          <p className="rail-hint">Scroll</p>
        </nav>
      </MotionDiv>

      <AnimatePresence>
        {project && <Sheet key={project.id} project={project} from={from} onClose={close} />}
      </AnimatePresence>
    </main>
  );
}
