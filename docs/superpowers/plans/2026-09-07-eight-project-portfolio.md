# Eight-Project Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the single-page portfolio with a routed site: home (bio, headshot, numbers, eight project cards in three groups), About, and one page per project, with scroll-driven animation.

**Architecture:** React 19 + Vite SPA. `react-router-dom` for `/`, `/about`, `/:projectId`. Content lives in one data file per project under `src/data/projects/`; pages compose small components from `src/components/`. `motion` provides reveal, parallax, count-up, spotlight, page transitions and a colour-shifting background driven by an accent context.

**Tech Stack:** React 19, Vite 7, react-router-dom 7, motion 12, existing fonts (Sora, JetBrains Mono) and dark theme.

**Spec:** `docs/superpowers/specs/2026-09-07-eight-project-portfolio-design.md`

## Global Constraints

- Exactly eight projects in this order: offerloop, crosspost, revler, addstudio, marketing-tracker, memory-vault, mirror, support-agent. Groups: `products`, `growth`, `customer`.
- Memory Vault, Mirror, Support are drafts: `draft: true`, "Draft" tag on card and page, no outcome metrics, empty gallery tile. Invented text is marked `TODO` in the data file.
- Every animation is disabled under `prefers-reduced-motion`.
- Blank `links.*` values hide their buttons.
- Copy: plain, specific, short. No em dashes anywhere in new copy.
- Videos live in `public/media/<id>/`; images under `src/assets/projects/<id>/` or the existing `src/assets/` paths.
- No test runner exists; verification is `npx eslint`, `npx vite build`, `node scripts/check-data.mjs`, and the puppeteer screenshot script in the scratchpad.

---

## File map

Create:
- `src/styles/tokens.js` fonts, colours, shared style objects
- `src/data/site.js` links, bio copy, numbers, groups, timeline
- `src/data/projects/{offerloop,crosspost,revler,addstudio,marketing-tracker,memory-vault,mirror,support-agent}.js` and `index.js`
- `src/context/AccentContext.jsx` accent colour context + `useAccentOnView`
- `src/components/{Nav,Footer,Background,Reveal,Headshot,CountUp,Spotlight,IconLink,StatusPill,TechPill,MetricCard,GroupHeader,ProjectCard,Tabs,Outcomes,Details,Gallery,Lightbox,ScreenshotCard}.jsx`
- `src/components/crosspost/{RecipeDiagram,MarketplaceRow}.jsx`
- `src/pages/{Home,About,Project,NotFound}.jsx`
- `scripts/check-data.mjs`
- `vercel.json`, `public/_redirects`

Modify: `src/main.jsx`, `src/App.jsx`, `src/index.css`, `package.json` (deps).
Delete: `src/porfolio.jsx`, `src/App.css`.

---

### Task 1: Dependencies, tokens, routing skeleton

**Files:**
- Modify: `package.json` (via npm), `src/main.jsx`, `src/App.jsx`
- Create: `src/styles/tokens.js`, `src/pages/NotFound.jsx`, `vercel.json`, `public/_redirects`
- Delete: `src/App.css`

**Interfaces:**
- Produces: `FONTS.sora`, `FONTS.mono`, `MONO_LABEL`, `BODY_TEXT`, `EASE` from tokens; `<App/>` with routes.

- [ ] **Step 1: Install deps**

```bash
npm i react-router-dom@7 motion@12
```

- [ ] **Step 2: Write tokens**

`src/styles/tokens.js`:
```js
export const FONTS = { sora: "'Sora', sans-serif", mono: "'JetBrains Mono', monospace" };
export const EASE = [0.16, 1, 0.3, 1];
export const BG = "#0A0A0B";
export const MONO_LABEL = { fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em" };
export const BODY_TEXT = { fontFamily: FONTS.sora, fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, margin: 0 };
export const CONTAINER = { maxWidth: 960, margin: "0 auto", padding: "0 32px" };
export const CARD = { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14 };
```

- [ ] **Step 3: Router skeleton**

`src/main.jsx`:
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

`src/App.jsx` (pages are added in later tasks; start with NotFound only and grow):
```jsx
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
import { BG, FONTS } from "./styles/tokens.js";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: "smooth" }); return; }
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
          <motion.main
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: "relative", zIndex: 10 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/:projectId" element={<Project />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </AccentProvider>
  );
}
```

`src/pages/NotFound.jsx`:
```jsx
import { Link } from "react-router-dom";
import { CONTAINER, FONTS } from "../styles/tokens.js";
export default function NotFound() {
  return (
    <section style={{ ...CONTAINER, padding: "180px 32px 120px", textAlign: "center" }}>
      <h1 style={{ fontFamily: FONTS.sora, fontSize: 40, fontWeight: 800, margin: "0 0 12px" }}>Nothing here.</h1>
      <Link to="/" style={{ color: "rgba(255,255,255,0.6)", fontFamily: FONTS.mono, fontSize: 12 }}>Back to projects</Link>
    </section>
  );
}
```

`vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
`public/_redirects`: `/* /index.html 200`

- [ ] **Step 4: Remove App.css import and file**

Delete `src/App.css`; ensure nothing imports it.

- [ ] **Step 5: Verify build** (will fail until components exist; complete Tasks 2 to 4 before the first build)

---

### Task 2: Accent context, background, reveal, count-up, spotlight, headshot

**Files:**
- Create: `src/context/AccentContext.jsx`, `src/components/Background.jsx`, `src/components/Reveal.jsx`, `src/components/CountUp.jsx`, `src/components/Spotlight.jsx`, `src/components/Headshot.jsx`
- Modify: `src/index.css` (keep keyframes; drop `#root` centering)

**Interfaces:**
- Produces: `useAccent()` → `{ accent, setAccent }`; `useAccentOnView(ref, color)`; `<Reveal delay>`; `<CountUp value prefix suffix>`; `<Spotlight color style>`; `<Headshot size>`.

- [ ] **Step 1: Accent context**

```jsx
// src/context/AccentContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext({ accent: "#4F8EF7", setAccent: () => {} });
export function AccentProvider({ children }) {
  const [accent, setAccent] = useState("#4F8EF7");
  return <Ctx.Provider value={{ accent, setAccent }}>{children}</Ctx.Provider>;
}
export function useAccent() { return useContext(Ctx); }
// Reports `color` when the element crosses the middle of the viewport.
export function useAccentOnView(ref, color) {
  const { setAccent } = useAccent();
  useEffect(() => {
    if (!ref.current || !color) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAccent(color); }, { rootMargin: "-50% 0px -50% 0px", threshold: 0 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, color, setAccent]);
}
```

- [ ] **Step 2: Background** (mesh + parallax blobs + particles + grain from the old file, plus the accent glow)

```jsx
// src/components/Background.jsx
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useAccent } from "../context/AccentContext.jsx";

const FLOATS = [
  { left: "8%", top: "15%", size: 12, delay: 0 }, { left: "88%", top: "25%", size: 8, delay: 2 },
  { left: "15%", top: "70%", size: 10, delay: 1 }, { left: "82%", top: "75%", size: 6, delay: 3 },
  { left: "50%", top: "40%", size: 4, delay: 0.5 }, { left: "25%", top: "45%", size: 7, delay: 1.5 }, { left: "70%", top: "55%", size: 5, delay: 2.5 },
];

export default function Background() {
  const { accent } = useAccent();
  const reduce = useReducedMotion();
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: null, y: null });
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    let raf = null;
    const onMove = (e) => { if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setMouse({ x: e.clientX, y: e.clientY })); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMove); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const cx = typeof window !== "undefined" ? window.innerWidth / 2 : 960;
  const cy = typeof window !== "undefined" ? window.innerHeight / 2 : 540;
  const dx = mouse.x != null && !reduce ? (mouse.x - cx) / 80 : 0;
  const dy = mouse.y != null && !reduce ? (mouse.y - cy) / 80 : 0;
  const s = reduce ? 0 : scrollY;
  return (
    <>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: "-50%", animation: reduce ? "none" : "meshShift 25s ease-in-out infinite", background: `
          radial-gradient(ellipse 80% 50% at 20% 20%, rgba(15,23,42,0.95) 0%, transparent 50%),
          radial-gradient(ellipse 60% 80% at 80% 80%, rgba(30,27,44,0.9) 0%, transparent 50%),
          radial-gradient(ellipse 70% 60% at 50% 50%, rgba(10,10,11,1) 0%, transparent 60%)` }} />
        {/* accent glow: follows the section in view */}
        <motion.div
          animate={{ background: `radial-gradient(ellipse 55% 45% at 75% 30%, ${accent}22 0%, transparent 65%)` }}
          transition={{ duration: reduce ? 0 : 1.4, ease: "easeInOut" }}
          style={{ position: "absolute", inset: 0, filter: "blur(40px)" }}
        />
        <motion.div
          animate={{ background: `radial-gradient(ellipse 45% 40% at 20% 75%, ${accent}14 0%, transparent 65%)` }}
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
      <div style={{ position: "fixed", inset: 0, opacity: 0.025, pointerEvents: "none", zIndex: 2, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")` }} />
    </>
  );
}
```

- [ ] **Step 3: Reveal, CountUp, Spotlight, Headshot**

```jsx
// src/components/Reveal.jsx
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../styles/tokens.js";
export default function Reveal({ children, delay = 0, style, className, as = "div" }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  if (reduce) return <div style={style} className={className}>{children}</div>;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: EASE }}
      style={style}
    >
      {children}
    </M>
  );
}
```

```jsx
// src/components/CountUp.jsx
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, animate } from "motion/react";
export default function CountUp({ value, prefix = "", suffix = "", decimals = 0, duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(v) });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);
  const shown = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString();
  return <span ref={ref}>{prefix}{shown}{suffix}</span>;
}
```

```jsx
// src/components/Spotlight.jsx
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
// Card wrapper: cursor-following radial highlight and a small tilt.
export default function Spotlight({ children, color = "#4F8EF7", style = {}, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 50, on: false });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, on: true });
  };
  const tilt = reduce || !pos.on ? { rotateX: 0, rotateY: 0 } : { rotateX: (50 - pos.y) / 25, rotateY: (pos.x - 50) / 25 };
  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
      animate={tilt}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ position: "relative", transformStyle: "preserve-3d", ...style }}
    >
      <div style={{ position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", opacity: pos.on && !reduce ? 1 : 0, transition: "opacity 0.3s", background: `radial-gradient(240px circle at ${pos.x}% ${pos.y}%, ${color}22, transparent 70%)` }} />
      {children}
    </motion.div>
  );
}
```

```jsx
// src/components/Headshot.jsx
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import headshotImg from "../assets/headshot.png";
export default function Headshot({ size = 520, parallax = true }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, parallax && !reduce ? -60 : 0]);
  const scale = useTransform(scrollY, [0, 800], [1, parallax && !reduce ? 1.06 : 1]);
  return (
    <motion.div
      ref={ref}
      className="headshot"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ y, scale, width: "100%", maxWidth: size, aspectRatio: "1 / 1", borderRadius: 24, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 24px 80px rgba(0,0,0,0.45)" }}
    >
      <img src={headshotImg} alt="Nicholas Wittig" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: hover ? "grayscale(0) contrast(1)" : "grayscale(1) contrast(1.08)", transition: "filter 0.6s ease" }} />
    </motion.div>
  );
}
```

- [ ] **Step 4: index.css**: remove the `#root` rule from old App.css (file deleted), keep `meshShift`, `float`, `fadeUp`, and the existing media queries for `.hero-grid`, `.project-metrics-grid*`, `.casestudy-*`, `.recipe-*`, `.marketplace-row`, `.tab-grid`, `.work-index-grid`, `.nav-links`, `.hero-section`. Add:

```css
@media (max-width: 768px) {
  .hero-grid .headshot { max-width: 320px !important; margin: 0 auto; }
  .project-cards { grid-template-columns: 1fr !important; }
  .gallery-grid { grid-template-columns: 1fr 1fr !important; }
  .about-grid { grid-template-columns: 1fr !important; }
  .numbers-strip { grid-template-columns: 1fr 1fr !important; }
}
@media (max-width: 480px) { .gallery-grid { grid-template-columns: 1fr !important; } }
```

---

### Task 3: Small shared components (moved from porfolio.jsx)

**Files:** Create `src/components/{IconLink,StatusPill,TechPill,MetricCard,GroupHeader,ScreenshotCard,Lightbox}.jsx`, `src/components/crosspost/{RecipeDiagram,MarketplaceRow}.jsx`

Move each function verbatim from `src/porfolio.jsx` into its own file with a default export, replacing the inline font strings with `FONTS.*` from tokens. `IconLink` keeps `ICONS` (github, linkedin, mail) in the same file. `MarketplaceRow` imports the eleven logos from `src/assets/crosspost/platforms/` and exports `CROSSPOST_MARKETPLACES` too. `GroupHeader` signature becomes `({ index, count, title, blurb })`.

- [ ] Step 1: create the files
- [ ] Step 2: `npx eslint src/components` clean

---

### Task 4: Site data and project data files

**Files:** Create `src/data/site.js`, `src/data/projects/*.js`, `src/data/projects/index.js`, `scripts/check-data.mjs`

**Interfaces:**
- Produces: `SITE = { links, hero, numbers, groups, about }`, `PROJECTS` (array in display order), `getProject(id)`, `GROUPS`.

- [ ] **Step 1: site.js**

```js
export const LINKS = {
  github: "https://github.com/nwittig42",
  linkedin: "https://www.linkedin.com/in/nicholas-wittig/",
  email: "mailto:nwittig@usc.edu",
  emailText: "nwittig@usc.edu",
  resume: "/resume.pdf",
};
export const HERO = {
  eyebrow: "Nicholas Wittig · USC Marshall '27 · Los Angeles",
  headline: ["I build products,", "then get them into people's hands."],
  bio: "Co-founder and CEO of Offerloop, an AI job-search assistant for college students with 840 active users and $4.5K in monthly revenue. Now building Crosspost, which lists an item on eleven marketplaces at once. Along the way I keep building the tools that market and run those businesses. B.B.A. and M.S. in Applied Data Science at USC Marshall.",
};
export const NUMBERS = [
  { label: "Active users on Offerloop", value: 840 },
  { label: "Monthly revenue", value: 4.5, prefix: "$", suffix: "K", decimals: 1 },
  { label: "Marketplaces Crosspost posts to", value: 11 },
  { label: "Projects on this page", value: 8 },
];
export const GROUPS = [
  { id: "products", title: "Products", blurb: "Built for other people to use." },
  { id: "growth", title: "Growth tools", blurb: "Built to market and run the business." },
  { id: "customer", title: "Customer systems", blurb: "Built to make the product serve customers better." },
];
export const ABOUT = {
  paragraphs: [
    "I'm a junior at USC Marshall doing a B.B.A. and an M.S. in Applied Data Science, and I've spent the last year running Offerloop with two co-founders: an AI job-search assistant for college students that grew to 840 active users and $4,500 in monthly revenue, won first of 255 startups at the New Venture Seed Competition, and got into the UC Berkeley LAUNCH Accelerator.",
    "The pattern I keep repeating is building the thing, then building the tools around it. Offerloop needed marketing, so I built a sixteen-agent system to write and post, then a dashboard to watch what it did, then an ad studio to make the videos. Support needed context, so I started structuring recordings and complaints into something Claude can read. Crosspost came from the same instinct pointed at resellers.",
    "Before this: a renovation business that did $132,000 in twenty projects, a tutoring non-profit that put 43 tutors in front of 500 students, and a summer validating 1.5 billion records at People Data Labs.",
  ],
  timeline: [
    { when: "2021", what: "Co-founded Education Bear, a tutoring non-profit in Portland" },
    { when: "2023", what: "Founded Wittig Restoration, 20+ renovation projects" },
    { when: "2024", what: "Started at USC Marshall" },
    { when: "2025", what: "Data Analyst Intern at People Data Labs" },
    { when: "Aug 2025", what: "Co-founded Offerloop" },
    { when: "2026", what: "Started Crosspost; UC Berkeley LAUNCH Accelerator" },
    { when: "May 2027", what: "B.B.A. and M.S. in Applied Data Science, expected" },
  ],
};
```

- [ ] **Step 2: Project files.** Each exports a default object matching the spec's shape. Full content:

`offerloop.js`
```js
import logo from "../../assets/offerlooplogo.png";
import ext from "../../assets/chromeextension.png";
import prompt from "../../assets/findpeopleprompt.png";
import results from "../../assets/spreadsheetoloop.png";
import gmail from "../../assets/emailscreenshot.png";
import site from "../../assets/offerloopwebsite.png";
export default {
  id: "offerloop", title: "Offerloop", group: "products", color: "#4F8EF7", logo,
  oneLiner: "An AI job-search assistant for college students. Finds the jobs, applies, emails the right people, preps for interviews.",
  status: "Live · 840 users", role: "Co-Founder & CEO", period: "Aug 2025 – Present",
  links: { live: "https://offerloop.ai", repo: "", store: "" },
  parts: [
    { id: "mcp", label: "MCP", lead: "An MCP server so Claude and other agents can network on the student's behalf.",
      points: ["find_contacts: who to reach at a target company", "get_company_intel: firm overview and alumni density at your school", "draft_outreach: a personalised cold email, written into Gmail with the resume attached"],
      more: "Anonymous use is free with daily limits. Sign in with OAuth and connect Gmail, and drafts land in your own account ready to send." },
    { id: "extension", label: "Chrome extension", lead: "Sits on LinkedIn and pulls up contact details without leaving the page.",
      points: ["Built from scratch on Manifest V3", "Live on the Chrome Web Store", "Passed multiple compliance reviews"], media: [{ src: ext, alt: "Extension overlay on LinkedIn", caption: "Overlay on LinkedIn profiles and search results" }] },
    { id: "website", label: "Website", lead: "offerloop.ai carries the pitch, pricing and sign-up.",
      points: ["Free, Pro and Elite tiers", "Stripe checkout", "App Store download"], media: [{ src: site, alt: "offerloop.ai homepage", caption: "offerloop.ai, September 2026" }] },
    { id: "app", label: "App", lead: "Search in plain English, get real contacts, get a personal email for each one already drafted in Gmail.",
      points: ["Search by role, company and school", "Contacts drawn from 1.5B+ profiles", "Search to sent in under two minutes; also on iOS"],
      more: "Agentic workflows pull from several data sources per query and write each email against the contact's actual background.",
      media: [{ src: prompt, alt: "Natural language search", caption: "Search by role, company and school", step: "01" }, { src: results, alt: "Contact results", caption: "Results, ready for outreach", step: "02" }, { src: gmail, alt: "Drafts in Gmail", caption: "Drafts land in the user's own Gmail", step: "03" }] },
  ],
  outcomes: { metrics: [{ label: "Active users", value: "840" }, { label: "Paying users", value: "213" }, { label: "MRR", value: "$4,500" }, { label: "Free to paid", value: "20%" }],
    summary: "First of 255 startups at the New Venture Seed Competition, with $35,000 in grant funding. UC Berkeley LAUNCH Accelerator, Spring 2026. Three-person founding team; I run product, pricing and go-to-market." },
  details: {
    problem: "Students were juggling LinkedIn, spreadsheets and Gmail with no single workflow: find a person, write a cold email from scratch, remember who you contacted.",
    how: "One loop. Search in plain English, get contacts from 1.5B+ profiles, get a personalised email drafted into your own Gmail, track it. The same backend serves the web app, the iOS app, the Chrome extension and the MCP server.",
    decisions: ["50+ customer discovery interviews during LAUNCH set the roadmap; 100+ iterations since", "Chrome extension built from scratch on MV3 and published after multiple compliance reviews", "Free / Pro / Elite pricing that converts 20% of free users", "An MCP server so agents can use Offerloop without the UI"],
    stack: ["React", "TypeScript", "Python Flask", "Firebase", "People Data Labs API", "OpenAI", "Stripe", "Chrome Extension (MV3)", "MCP"] },
  gallery: [
    { type: "image", src: prompt, caption: "Natural language search" }, { type: "image", src: results, caption: "Contact results" },
    { type: "image", src: gmail, caption: "AI-drafted emails in Gmail" }, { type: "image", src: ext, caption: "Chrome extension on LinkedIn" },
    { type: "image", src: site, caption: "offerloop.ai" },
  ],
};
```

`crosspost.js`: imports from `src/assets/crosspost/`; parts Web app (media: ai-draft, ai-price with `fit: "contain"`, picker), Chrome extension (media: listings; more: the Facebook label-text detail), iPhone app (points: React Native / Expo SDK 57 + NativeWind; 141 TypeScript files, 176 tests; posting from a phone is the current work, the 254-line step walker runs in a hidden browser window), Backend and recipes (points: recipes as pure JSON, fix once for everyone; 10 recipes, 83 categories; eBay through its real API server-side; Claude Opus drafts, prices and negotiates; `Extra: RecipeDiagram`). Status "In development · core working". Outcomes metrics 11 marketplaces, 83 categories, 637 backend tests, 10 recipes; summary from the brief's status section. Details: problem (the couch), how (the split), decisions (label-text anchoring; JSON recipes; eBay API; portable walker), stack from the brief. Gallery: hub-alpha as `{ type: "video", src: webm, mp4, poster }` then the six shots. `MarketplaceRow` renders in the header of this project via `HeaderExtra: MarketplaceRow`.

`revler.js`: existing copy; no parts; outcomes 1,000+ downloads, 74 connections, partner Watershed; gallery of the four images; `links.store: ""`.

`addstudio.js`
```js
import logo from "../../assets/claudecode.png"; // TODO real AddStudio mark
export default {
  id: "addstudio", title: "AddStudio", group: "growth", color: "#F59E0B", logo,
  oneLiner: "Prompt-driven ad videos for Offerloop: real screen recordings, generated hooks and voiceover, rendered with Remotion.",
  status: "Internal · in use", role: "Builder", period: "2026", links: { live: "", repo: "", store: "" },
  parts: [
    { id: "shortcut", label: "Shortcut", draft: true, lead: "Description coming.", points: ["TODO what the shortcut does", "TODO where it runs", "TODO what it produces"] },
    { id: "website", label: "Website", draft: true, lead: "Description coming.", points: ["TODO what the site is for", "TODO who uses it", "TODO status"] },
    { id: "tool", label: "Internal tool", lead: "Prompt Claude in plain English; it orchestrates brand assets from Figma, generated video and audio from Higgsfield, local screen recordings, and Remotion for composition and rendering.",
      points: ["Three outputs: a 60 to 90 second YouTube ad, a 2 to 5 minute explainer, and vertical cutdowns", "Typed scene plans; the asset validator fails a render if anything referenced is missing", "Storyboard tool and Slidev deck export built alongside"],
      more: "Renders are local and free, so iteration happens in Remotion and credits are spent only on new source material. Five craft skills distilled from Google launch films guide story, pacing, lighting, type and sound." },
  ],
  outcomes: { metrics: [{ label: "Output formats", value: "3" }, { label: "Craft skills", value: "5" }], summary: "TODO outcome numbers once the first ads have run." },
  details: { problem: "Every ad needed a designer, an editor and a week. The team had none of the three.", how: "A pipeline instead of a person: Claude reads a script, pulls brand tokens from Figma, generates b-roll and voiceover, drops screen recordings into typed scene plans, and Remotion renders every aspect ratio from one plan.",
    decisions: ["Remotion for the final render so re-renders are free and on-brand", "A manifest for every asset so edit planning works without rewatching footage", "Mock UI scenes in code when Figma export was rate-limited"], stack: ["Remotion", "TypeScript", "Higgsfield", "Figma MCP", "Slidev", "ffmpeg"] },
  gallery: [],
};
```

`marketing-tracker.js`
```js
import logo from "../../assets/claudecode.png"; // TODO real mark
import dash from "../../assets/maindashboard.png";
export default {
  id: "marketing-tracker", title: "Marketing Tracker", group: "growth", color: "#10B981", logo,
  oneLiner: "The internal dashboard the three co-founders use to watch every marketing channel, the email list, spend, and the content pipeline.",
  status: "Internal · daily use", role: "Builder", period: "2025 – Present", links: { live: "", repo: "", store: "" },
  parts: [],
  outcomes: { metrics: [{ label: "Views", value: "9" }, { label: "Connectors", value: "9" }, { label: "Site visits tracked", value: "10K+" }, { label: "Sign-ups tracked", value: "3,000+" }],
    summary: "Watches the output of a sixteen-agent marketing system that wrote 3,200+ Reddit threads and drove 72.5K TikTok views, plus the paid channels. Every number carries a freshness badge from its connector." },
  details: { problem: "Three founders, a dozen channels, and no shared view of who was joining the email list, what content was due, or what each channel cost.",
    how: "Nine views grouped as Pulse, Content, Channels and System. Connectors for Stripe, Mercury, Search Console, the MCP, four social platforms and Reddit Ads run as backend sync jobs that upsert into the app's own database, so the dashboard never waits on a live API. Every connector runs in mock mode with zero credentials until a key is added server-side.",
    decisions: ["The UI talks only to a DataStore interface; local storage now, Firestore next, no rewrite", "Connectors are sync jobs, not live calls, so one broken platform never takes down the others", "Command palette and keyboard shortcuts because founders live in it daily"],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Firebase Functions", "Stripe API", "Mercury API"] },
  gallery: [{ type: "image", src: dash, caption: "TODO replace with a capture of the tracker itself" }],
};
```

`memory-vault.js`, `mirror.js`, `support-agent.js`: `draft: true`, `status: "Draft"`, group `customer`, colours `#A78BFA`, `#22D3EE`, `#FB7185`, logo `claudecode.png` (TODO), `parts: []`, `outcomes: { metrics: [], summary: "" }`, `details: null`, `gallery: []`. One-liners: Memory Vault "A vault of PostHog session recordings and customer complaints, structured like a knowledge graph, so Claude answers support with real context."; Mirror "Description coming."; Support "An agentic customer support system for Offerloop. Description coming."

`index.js`
```js
import offerloop from "./offerloop.js"; import crosspost from "./crosspost.js"; import revler from "./revler.js"; import addstudio from "./addstudio.js";
import marketingTracker from "./marketing-tracker.js"; import memoryVault from "./memory-vault.js"; import mirror from "./mirror.js"; import supportAgent from "./support-agent.js";
export const PROJECTS = [offerloop, crosspost, revler, addstudio, marketingTracker, memoryVault, mirror, supportAgent];
export const getProject = (id) => PROJECTS.find((p) => p.id === id);
export const neighbours = (id) => { const i = PROJECTS.findIndex((p) => p.id === id); const n = PROJECTS.length; return { prev: PROJECTS[(i - 1 + n) % n], next: PROJECTS[(i + 1) % n] }; };
```

- [ ] **Step 3: check-data.mjs** (imports are JS with image imports, so validate via a Vite-free approach: strip imports with a regex and `eval` is fragile; instead run it through Vite's SSR loader)

```js
// scripts/check-data.mjs
import { createServer } from "vite";
const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { PROJECTS } = await server.ssrLoadModule("/src/data/projects/index.js");
const { GROUPS } = await server.ssrLoadModule("/src/data/site.js");
const errors = [];
const ids = new Set();
const groupIds = new Set(GROUPS.map((g) => g.id));
if (PROJECTS.length !== 8) errors.push(`expected 8 projects, got ${PROJECTS.length}`);
for (const p of PROJECTS) {
  if (ids.has(p.id)) errors.push(`duplicate id ${p.id}`); ids.add(p.id);
  if (!/^[a-z0-9-]+$/.test(p.id)) errors.push(`bad id ${p.id}`);
  if (!groupIds.has(p.group)) errors.push(`${p.id}: unknown group ${p.group}`);
  for (const k of ["title", "oneLiner", "status", "color", "logo"]) if (!p[k]) errors.push(`${p.id}: missing ${k}`);
  if (!p.links || !["live", "repo", "store"].every((k) => typeof p.links[k] === "string")) errors.push(`${p.id}: links must have live/repo/store strings`);
  for (const part of p.parts || []) if (!part.id || !part.label || !part.lead || !Array.isArray(part.points)) errors.push(`${p.id}: part ${part.id} incomplete`);
  for (const g of p.gallery || []) if (!["image", "video"].includes(g.type) || !g.src) errors.push(`${p.id}: bad gallery item`);
  if (p.draft && p.outcomes?.metrics?.length) errors.push(`${p.id}: drafts must not have metrics`);
}
await server.close();
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`ok: ${PROJECTS.length} projects`);
```

- [ ] Step 4: `node scripts/check-data.mjs` → `ok: 8 projects`

---

### Task 5: Nav, Footer, ProjectCard, Home page

**Files:** Create `src/components/Nav.jsx`, `src/components/Footer.jsx`, `src/components/ProjectCard.jsx`, `src/pages/Home.jsx`

- [ ] **Step 1: Nav**: fixed bar as before; left NW `Link to="/"`; centre links Projects (`/#projects`), About (`/about`), Resume (`LINKS.resume`, new tab); right `IconLink`s. Background blur after 60px scroll (same logic as before). On mobile, `.nav-links .iconlink-label` hidden and centre links shrink to 12px.

- [ ] **Step 2: Footer**: three IconLinks + "Nicholas Wittig · nwittig@usc.edu".

- [ ] **Step 3: ProjectCard**

```jsx
import { Link } from "react-router-dom";
import Spotlight from "./Spotlight.jsx";
import StatusPill from "./StatusPill.jsx";
import { FONTS, CARD } from "../styles/tokens.js";
export default function ProjectCard({ project, number }) {
  return (
    <Link to={`/${project.id}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
      <Spotlight color={project.color} style={{ ...CARD, padding: 22, height: "100%", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <span style={{ width: 44, height: 44, borderRadius: 11, overflow: "hidden", background: "rgba(255,255,255,0.05)", flexShrink: 0 }}>
            <img src={project.logo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </span>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10.5, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>{number}</div>
            <div style={{ fontFamily: FONTS.sora, fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>{project.title}</div>
          </div>
          <span style={{ fontFamily: FONTS.mono, color: project.color, fontSize: 16 }}>→</span>
        </div>
        <p style={{ fontFamily: FONTS.sora, fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, margin: "0 0 16px", minHeight: 44 }}>{project.oneLiner}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <StatusPill text={project.status} color={project.color} />
          {project.draft && <StatusPill text="Draft" color="rgba(255,255,255,0.5)" />}
        </div>
      </Spotlight>
    </Link>
  );
}
```

- [ ] **Step 4: Home**: sections in order: hero (`.hero-grid`, headline from `HERO`, buttons, `<Headshot size={520}/>`), numbers strip (`.numbers-strip`, four `MetricCard`-like tiles using `CountUp`), `<section id="projects">` with, per group, a `ref` + `useAccentOnView(ref, firstProjectColour)`, `GroupHeader`, and a `.project-cards` grid (`repeat(auto-fill, minmax(280px, 1fr))`) of `ProjectCard`s numbered 01 to 08 across groups. Each card also wrapped in `Reveal` with `delay = i * 60`.

- [ ] Step 5: build passes; `/` renders eight cards.

---

### Task 6: Project page components and page

**Files:** Create `src/components/{Tabs,Outcomes,Details,Gallery}.jsx`, `src/pages/Project.jsx`

- [ ] **Step 1: Tabs** = the old `TabbedProject` generalised: props `{ parts, color }`; renders nothing if `parts.length < 2`; tab label shows a small "Draft" pill when `part.draft`; below points, renders `part.Extra` if present (`<part.Extra color={color} />`); media grid as before.

- [ ] **Step 2: Outcomes**: `{ outcomes, color }`; metric cards in a 4-up grid (`.project-metrics-grid-4`), then summary in `BODY_TEXT`. Returns null when no metrics and no summary.

- [ ] **Step 3: Details**: `{ details, color }`; button "More about how it works ↓" toggles a `motion.div` (height auto animate) containing Problem, How it works, Key decisions (numbered rows as in the old process list), Stack (TechPills). Returns null when `details` is null.

- [ ] **Step 4: Gallery**: `{ items, color }`; `.gallery-grid` three columns; image items use `ScreenshotCard` (click → Lightbox); video items render `<video controls playsInline poster>` with webm/mp4 sources inside the same frame. Empty items → a dashed tile "Photos and video coming".

- [ ] **Step 5: Project page**

```jsx
import { useParams, Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { getProject, neighbours } from "../data/projects/index.js";
import { GROUPS } from "../data/site.js";
import { useAccent } from "../context/AccentContext.jsx";
import NotFound from "./NotFound.jsx";
// ...imports of Reveal, StatusPill, Tabs, Outcomes, Details, Gallery, tokens
export default function Project() {
  const { projectId } = useParams();
  const project = getProject(projectId);
  const { setAccent } = useAccent();
  useEffect(() => { if (project) setAccent(project.color); }, [project, setAccent]);
  if (!project) return <NotFound />;
  const group = GROUPS.find((g) => g.id === project.group);
  const { prev, next } = neighbours(project.id);
  const buttons = [
    project.links.live && { href: project.links.live, label: "Visit ↗" },
    project.links.repo && { href: project.links.repo, label: "Repo ↗" },
    project.links.store && { href: project.links.store, label: "Store ↗" },
  ].filter(Boolean);
  // header, then <Tabs/>, <Outcomes/>, <Details/>, <Gallery/>, then prev/next row
}
```
Header layout: mono line `{group.title} · {role} · {period}` + StatusPill (+ Draft pill), logo + h1, one-liner, buttons row (primary white for the first, outlined for the rest), then `project.HeaderExtra` if present (Crosspost's marketplace row). Each of the five parts sits under a `MONO_LABEL` ("Parts", "Outcomes", "Details", "Gallery") inside a `Reveal`. Bottom row: `← {prev.title}` and `{next.title} →` links plus "All projects" to `/#projects`.

- [ ] Step 6: build; visit all eight routes; drafts show Draft pills and the empty gallery tile.

---

### Task 7: About page

**Files:** Create `src/pages/About.jsx`

`.about-grid` two columns: left `<Headshot size={420} parallax={false}/>` and the Resume button; right the three `ABOUT.paragraphs` in `BODY_TEXT` at 16px, then a vertical timeline (`ABOUT.timeline`: mono year column, 1px line with dots in the accent, text). Sets accent to `#4F8EF7` on mount.

- [ ] Step 1: write page; Step 2: build; `/about` renders.

---

### Task 8: Delete the old file, final verification

- [ ] Step 1: `git rm src/porfolio.jsx src/App.css`; grep for `porfolio` → none.
- [ ] Step 2: `npx eslint .` clean; `npx vite build` passes; `node scripts/check-data.mjs` ok.
- [ ] Step 3: Extend the scratchpad puppeteer script to visit `/`, `/about`, and the eight project ids at 1440 and 400 wide, click each tab on `/offerloop` and `/crosspost`, screenshot; review. Assert `document.documentElement.scrollWidth === innerWidth` at 400.
- [ ] Step 4: Emulate `prefers-reduced-motion: reduce` once in puppeteer (`page.emulateMediaFeatures`) and confirm the page renders fully without waiting.
- [ ] Step 5: Console has no errors on any route.
