import { useRef } from "react";
import Reveal from "../components/Reveal.jsx";
import Headshot from "../components/Headshot.jsx";
import CountUp from "../components/CountUp.jsx";
import MetricCard from "../components/MetricCard.jsx";
import GroupHeader from "../components/GroupHeader.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Arrow from "../components/Arrow.jsx";
import { useAccentOnView } from "../context/accent.js";
import { HERO, NUMBERS, GROUPS, LINKS } from "../data/site.js";
import { PROJECTS, numberOf } from "../data/projects/index.js";
import { FONTS, CONTAINER, MONO_LABEL, BUTTON_PRIMARY, BUTTON_GHOST } from "../styles/tokens.js";

function GroupSection({ group, index }) {
  const ref = useRef(null);
  const items = PROJECTS.filter((p) => p.group === group.id);
  useAccentOnView(ref, items[0]?.color);
  return (
    <div ref={ref} style={{ marginBottom: 72 }}>
      <GroupHeader index={index} count={GROUPS.length} title={group.title} blurb={group.blurb} />
      <div className="project-cards" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {items.map((p, i) => (
          <Reveal key={p.id} delay={i * 60} style={{ height: "100%" }}>
            <ProjectCard project={p} number={numberOf(p.id)} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  useAccentOnView(heroRef, "#4F8EF7");

  return (
    <>
      <section ref={heroRef} className="hero-section" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "clamp(24px, 4vw, 40px)", position: "relative" }}>
        <div className="hero-grid" style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr minmax(0, 600px)", gap: "clamp(24px, 4vw, 64px)", alignItems: "center" }}>
          <div style={{ minWidth: 0 }}>
            <Reveal delay={0}>
              <div style={{ ...MONO_LABEL, fontSize: 12, letterSpacing: "0.15em", color: "rgba(255,255,255,0.35)", marginBottom: 28 }}>{HERO.eyebrow}</div>
            </Reveal>
            <Reveal delay={80}>
              <h1 style={{ fontFamily: FONTS.sora, fontSize: "clamp(40px, 4.8vw, 64px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.02, margin: 0 }}>
                <span className="hero-line1">{HERO.headline[0]}</span>
                <br />
                <span style={{ color: "rgba(255,255,255,0.3)" }}>{HERO.headline[1]}</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p style={{ fontSize: 17, color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 560, margin: "32px 0 40px", fontWeight: 300 }}>{HERO.bio}</p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <a href={LINKS.email} style={BUTTON_PRIMARY}>Get in touch <Arrow dir="right" /></a>
                <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" style={BUTTON_GHOST}>Resume <Arrow dir="down" /></a>
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer" style={BUTTON_GHOST}>GitHub <Arrow dir="upRight" /></a>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" style={BUTTON_GHOST}>LinkedIn <Arrow dir="upRight" /></a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <Headshot size={600} />
          </Reveal>
        </div>
        <div className="scroll-hint" style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, pointerEvents: "none" }}>
          <div style={{ ...MONO_LABEL, fontSize: 10, letterSpacing: "0.15em", color: "rgba(255,255,255,0.2)" }}>Scroll</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)" }} />
        </div>
      </section>

      <section style={{ ...CONTAINER, padding: "0 32px 96px" }}>
        <Reveal>
          <div className="numbers-strip" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {NUMBERS.map((n, i) => (
              <MetricCard key={i} label={n.label} color="#fff" size="m">
                <CountUp value={n.value} prefix={n.prefix} suffix={n.suffix} decimals={n.decimals} />
              </MetricCard>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="projects" style={{ ...CONTAINER, paddingTop: 24, paddingBottom: 40 }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24, flexWrap: "wrap", marginBottom: 48 }}>
            <h2 style={{ fontFamily: FONTS.sora, fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Projects</h2>
            <span style={{ fontFamily: FONTS.sora, fontSize: 14, color: "rgba(255,255,255,0.55)", display: "inline-flex", alignItems: "center", gap: 8 }}>Open any project to see how it works, what happened, and the screenshots <Arrow dir="down" size={14} /></span>
          </div>
        </Reveal>
        {GROUPS.map((g, i) => (
          <GroupSection key={g.id} group={g} index={i} />
        ))}
      </section>
    </>
  );
}
