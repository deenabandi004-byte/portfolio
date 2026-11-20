import { Link } from "react-router-dom";
import Headshot from "../components/Headshot.jsx";
import Reveal from "../components/Reveal.jsx";
import GroupHeader from "../components/GroupHeader.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Arrow from "../components/Arrow.jsx";
import Platforms from "../components/Platforms.jsx";
import { HERO, NOW, GROUPS, LINKS } from "../data/site.js";
import { PROJECTS } from "../data/projects/index.js";
import { FONTS, CONTAINER, BUTTON_PRIMARY, BUTTON_GHOST_ON_NAVY } from "../styles/tokens.js";

export default function Home() {
  return (
    <>
      <section className="hero hero-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.12fr) minmax(0, 0.88fr)", color: "#fff", position: "relative", overflow: "hidden" }}>
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-copy" style={{ padding: "clamp(56px, 8vw, 112px) clamp(24px, 6vw, 88px)", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
          <h1 className="hero-headline hero-in" style={{ fontFamily: FONTS.sans, fontSize: "clamp(44px, 5.6vw, 76px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.98, margin: 0, textWrap: "balance" }}>
            {HERO.headline}
          </h1>
          <p className="hero-in-2" style={{ fontFamily: FONTS.sans, fontSize: 19, lineHeight: 1.5, color: "rgba(255,255,255,0.78)", maxWidth: 480, margin: "28px 0 36px" }}>{HERO.intro}</p>
          <div className="hero-in-3" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href={LINKS.email} className="btn-primary" style={BUTTON_PRIMARY}>Email me</a>
            <Link to={LINKS.resume} className="btn-ghost-navy" style={BUTTON_GHOST_ON_NAVY}>Resume</Link>
          </div>
        </div>
        <div className="hero-photo hero-photo-in" style={{ minHeight: 600, position: "relative" }}>
          <Headshot className="hero-photo-img" style={{ position: "absolute", inset: 0 }} position="50% 12%" />
          <div className="hero-photo-fade" aria-hidden="true" />
        </div>
      </section>

      <section style={{ ...CONTAINER, padding: "72px 32px 24px" }}>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)", gap: 64, alignItems: "start" }}>
          <Reveal>
            <h2 style={{ fontFamily: FONTS.sans, fontSize: 13, fontWeight: 600, color: "var(--muted)", margin: "0 0 16px" }}>About</h2>
            {NOW.about.map((p, i) => (
              <p key={i} style={{ fontFamily: FONTS.sans, fontSize: 17, lineHeight: 1.6, color: "var(--ink-2)", margin: "0 0 16px", maxWidth: "60ch" }}>{p}</p>
            ))}
            <Link to="/about" className="text-link" style={{ fontFamily: FONTS.sans, fontSize: 15, fontWeight: 500 }}>More about me</Link>
          </Reveal>
          <Reveal delay={120}>
            <h2 style={{ fontFamily: FONTS.sans, fontSize: 13, fontWeight: 600, color: "var(--muted)", margin: "0 0 8px" }}>Now</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {NOW.now.map((n, i) => (
                <li key={i} style={{ padding: "14px 0", borderTop: "1px solid var(--line)", fontFamily: FONTS.sans, fontSize: 16, lineHeight: 1.45 }}>
                  <span style={{ color: "var(--ink)", fontWeight: 600 }}>{n.what}</span>
                  {n.where && (
                    <span style={{ color: "var(--muted)" }}>
                      {n.join === "," ? ", " : " at "}
                      {n.href ? <a href={n.href} target="_blank" rel="noopener noreferrer" className="text-link">{n.where}</a> : n.where}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="projects" style={{ ...CONTAINER, padding: "64px 32px 80px" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24, flexWrap: "wrap", marginBottom: 40 }}>
            <h2 style={{ fontFamily: FONTS.sans, fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Projects</h2>
            <Link to="/projects" style={{ fontFamily: FONTS.sans, fontSize: 15, fontWeight: 600, color: "var(--cardinal)", display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none" }}>Every project in detail <Arrow dir="right" size={14} /></Link>
          </div>
        </Reveal>
        {GROUPS.map((g) => {
          const items = PROJECTS.filter((p) => p.group === g.id);
          return (
            <div key={g.id} className="group-section" style={{ marginBottom: 56, position: "relative" }}>
              <span className="group-watermark" aria-hidden="true">{g.title}</span>
              <Reveal><GroupHeader title={g.title} blurb={g.blurb} /></Reveal>
              <div className="project-cards" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "40px 32px" }}>
                {items.map((p, i) => <Reveal key={p.id} delay={i * 90}><ProjectCard project={p} /></Reveal>)}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
