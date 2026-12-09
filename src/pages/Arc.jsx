import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PROJECTS, statsOf } from "../data/projects/index.js";
import { HERO, LINKS } from "../data/site.js";
import { gradientOf, mediaOf } from "../arc/cards.js";
import Headshot from "../components/Headshot.jsx";
import Intro from "../arc/Intro.jsx";
import { introWanted } from "../arc/introSeen.js";
import Sheet from "../arc/Sheet.jsx";
import { ArrowUpRight, GitHub, LinkedIn, Mail } from "../arc/icons.jsx";
import "../arc/arc.css";

const MotionDiv = motion.div;
const COUNT = PROJECTS.length;
const CONTACT = [
  { label: "Email", href: LINKS.email, Icon: Mail },
  { label: "GitHub", href: LINKS.github, Icon: GitHub },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: LinkedIn },
];
const two = (n) => String(n).padStart(2, "0");

// One project as a poster: its name, what it is, its first number, its screen.
function Card({ project, onTop, onClick, innerRef }) {
  const cover = mediaOf(project);
  const phone = cover?.reel?.find((clip) => clip.fit === "contain");
  const [top, bottom] = gradientOf(project);
  const stat = statsOf(project)[0];
  const video = phone?.src || cover?.video;
  return (
    <button
      ref={innerRef}
      type="button"
      className={`deck-card${cover?.src ? "" : " words"}${onTop ? " top" : ""}`}
      style={{ background: `linear-gradient(150deg, ${top}, ${bottom})` }}
      tabIndex={onTop ? 0 : -1}
      aria-hidden={onTop ? undefined : "true"}
      aria-label={`Open ${project.title}`}
      onClick={onClick}
    >
      <span className="deck-name">{project.title}</span>
      <span className="deck-line">{project.line}</span>
      {stat && (
        <span className="deck-stat">
          <b>{stat.value}</b>
          <span>{stat.label}</span>
        </span>
      )}
      {cover?.src && (
        <span className={phone ? "deck-phone" : "deck-window"}>
          {onTop && video
            ? <video src={video} poster={phone ? undefined : cover.src} autoPlay muted loop playsInline />
            : !phone && <img src={cover.src} alt="" loading="lazy" />}
        </span>
      )}
      <span className="deck-open">Open <ArrowUpRight size={16} /></span>
    </button>
  );
}

// A card's place on the wheel, `d` cards from the middle: it tips back and
// falls away above or below, the way a drum of cards would turn.
function place(el, d) {
  const far = Math.abs(d);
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
  const wheel = useRef({ pos: Math.max(0, openIndex), goal: Math.max(0, openIndex), speed: 0, touched: false });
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
    w.touched = true;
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
      // left alone, it turns by itself every few seconds until someone takes over
      if (!w.touched && !reduced && live.current.settled && !live.current.isOpen) {
        if (now - idle > 5200) { w.goal = Math.round(w.goal) + 1; idle = now; }
      } else idle = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);

    function onWheel(event) {
      if (live.current.isOpen || !live.current.settled) return;
      const now = performance.now();
      if (now < quietUntil.current) { quietUntil.current = now + 160; return; }
      w.touched = true;
      w.goal += Math.max(-0.5, Math.min(0.5, event.deltaY / 420));
      window.clearTimeout(settle);
      settle = window.setTimeout(() => { w.goal = Math.round(w.goal); }, 130);
    }
    function onKey(event) {
      if (live.current.isOpen) { if (event.key === "Escape") close(); return; }
      const by = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
      if (by) { w.touched = true; turn(by); }
    }
    let touchY = null, touchGoal = 0;
    const onTouchStart = (event) => { touchY = live.current.isOpen ? null : event.touches[0].clientY; touchGoal = w.goal; };
    function onTouchMove(event) {
      if (touchY === null) return;
      w.touched = true;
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
    <main className="arc" style={{ backgroundColor: project?.page ?? "#0b0405" }}>
      <AnimatePresence>
        {intro === "playing" && <Intro key="intro" onDone={endIntro} />}
      </AnimatePresence>

      <MotionDiv inert={isOpen || !settled} animate={{ opacity: isOpen ? 0 : 1 }} transition={{ duration: 0.35 }} className={`home${settled ? " in" : ""}`}>
        <div className="home-ground" aria-hidden="true" />
        <p className="home-number" aria-hidden="true">{two(active + 1)}</p>

        <section className="home-me">
          <div className="home-photo"><Headshot position="50% 15%" /></div>
          <div className="home-words">
            <h1><button type="button" title="Replay the intro" onClick={() => setIntro("playing")}>{HERO.headline}</button></h1>
            <p className="home-role">USC 2026 · Co-Founder &amp; CEO, Offerloop</p>
            <p className="home-intro">I&apos;m a senior at USC studying business, with minors in artificial intelligence and product management. Pretty much everything I&apos;ve built started as a problem I had myself.</p>
            <nav aria-label="Contact" className="home-links">
              <a href={LINKS.resumePdf} target="_blank" rel="noopener noreferrer" className="home-resume">Résumé</a>
              <Link to="/about" className="home-about">About</Link>
              {CONTACT.map((link) => (
                <a key={link.label} href={link.href} aria-label={link.label} className="home-icon" {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <link.Icon size={18} />
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="deck" aria-label="Projects" aria-roledescription="carousel">
          <div className="deck-stack">
            {PROJECTS.map((p, i) => (
              <Card key={p.id} project={p} onTop={i === active} innerRef={(el) => { cards.current[i] = el; }} onClick={() => (i === active ? openProject(i) : goTo(i))} />
            ))}
          </div>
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
