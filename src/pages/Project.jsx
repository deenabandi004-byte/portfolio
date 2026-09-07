import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProject, neighbours, numberOf } from "../data/projects/index.js";
import { GROUPS } from "../data/site.js";
import { useAccent } from "../context/accent.js";
import Reveal from "../components/Reveal.jsx";
import StatusPill from "../components/StatusPill.jsx";
import Logo from "../components/Logo.jsx";
import Arrow from "../components/Arrow.jsx";
import Platforms from "../components/Platforms.jsx";
import Tabs from "../components/Tabs.jsx";
import Outcomes from "../components/Outcomes.jsx";
import Details from "../components/Details.jsx";
import Gallery from "../components/Gallery.jsx";
import NotFound from "./NotFound.jsx";
import { FONTS, CONTAINER, MONO_LABEL, BUTTON_PRIMARY, BUTTON_GHOST } from "../styles/tokens.js";

function Section({ label, children, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div style={{ marginTop: 64, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ ...MONO_LABEL, marginBottom: 20 }}>{label}</div>
        {children}
      </div>
    </Reveal>
  );
}

export default function Project() {
  const { projectId } = useParams();
  const project = getProject(projectId);
  const { setAccent } = useAccent();
  useEffect(() => { if (project) setAccent(project.color); }, [project, setAccent]);
  if (!project) return <NotFound />;

  const group = GROUPS.find((g) => g.id === project.group);
  const { prev, next } = neighbours(project.id);
  const HeaderExtra = project.HeaderExtra;
  const buttons = [
    project.links.live && { href: project.links.live, label: "Visit the site" },
    project.links.repo && { href: project.links.repo, label: "Source on GitHub" },
    project.links.store && { href: project.links.store, label: "Get the app" },
  ].filter(Boolean);
  const hasParts = project.parts && project.parts.length >= 2;

  return (
    <article style={{ ...CONTAINER, padding: "140px 32px 100px" }}>
      <Reveal>
        <Link to="/#projects" style={{ ...MONO_LABEL, color: "rgba(255,255,255,0.5)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}><Arrow dir="left" size={14} /> All projects</Link>
      </Reveal>

      <header style={{ marginTop: 28, position: "relative" }}>
        <div style={{ position: "absolute", top: -40, right: 0, width: 260, height: 260, borderRadius: "50%", background: `radial-gradient(circle, ${project.color}14 0%, transparent 70%)`, filter: "blur(50px)", pointerEvents: "none" }} />
        <Reveal delay={40}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 14 }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: project.color, textTransform: "uppercase", letterSpacing: "0.12em" }}>
              {numberOf(project.id)} · {group?.title} · {project.role} · Started {project.started}
            </span>
            <StatusPill text={project.status} color={project.color} />
            {project.draft && project.status !== "Draft" && <StatusPill text="Draft" color="#9CA3AF" />}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 style={{ fontFamily: FONTS.sora, fontSize: "clamp(40px, 5.5vw, 56px)", fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.05, display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            <Logo project={project} size={52} radius={12} />
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p style={{ fontFamily: FONTS.sora, fontSize: 19, color: "rgba(255,255,255,0.5)", margin: "16px 0 0", maxWidth: 720, lineHeight: 1.5 }}>{project.oneLiner}</p>
        </Reveal>
        <Reveal delay={190}>
          <div style={{ marginTop: 20 }}><Platforms keys={project.platforms} size="m" /></div>
        </Reveal>
        {buttons.length > 0 && (
          <Reveal delay={220}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              {buttons.map((b, i) => (
                <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer" style={i === 0 ? BUTTON_PRIMARY : BUTTON_GHOST}>{b.label} <Arrow dir="upRight" /></a>
              ))}
            </div>
          </Reveal>
        )}
        {HeaderExtra && (
          <Reveal delay={260}>
            <div style={{ marginTop: 36 }}><HeaderExtra color={project.color} /></div>
          </Reveal>
        )}
      </header>

      {project.draft && (
        <Reveal delay={200}>
          <div style={{ marginTop: 48, border: "1px dashed rgba(255,255,255,0.14)", borderRadius: 14, padding: "22px 24px" }}>
            <div style={{ ...MONO_LABEL, marginBottom: 8 }}>Draft</div>
            <p style={{ fontFamily: FONTS.sora, fontSize: 14, color: "rgba(255,255,255,0.5)", margin: 0, lineHeight: 1.6 }}>
              This page is a placeholder. Outcomes, details and media are still to come.
            </p>
          </div>
        </Reveal>
      )}

      {hasParts && (
        <Section label="Parts" delay={40}>
          <Tabs parts={project.parts} color={project.color} metrics={project.outcomes?.metrics} />
        </Section>
      )}

      {(project.outcomes?.metrics?.length > 0 || project.outcomes?.summary) && (
        <Section label="Outcomes" delay={60}>
          <Outcomes outcomes={project.outcomes} color={project.color} />
        </Section>
      )}

      {project.details && (
        <Section label="Details" delay={80}>
          <Details details={project.details} color={project.color} />
        </Section>
      )}

      <Section label="Gallery" delay={100}>
        <Gallery items={project.gallery} color={project.color} />
      </Section>

      <Reveal>
        <nav style={{ marginTop: 80, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <Link to={`/${prev.id}`} style={{ ...BUTTON_GHOST, padding: "12px 18px" }}><Arrow dir="left" size={15} /> {prev.title}</Link>
          <Link to="/#projects" style={{ ...MONO_LABEL, color: "rgba(255,255,255,0.4)", textDecoration: "none", alignSelf: "center" }}>All projects</Link>
          <Link to={`/${next.id}`} style={{ ...BUTTON_GHOST, padding: "12px 18px" }}>{next.title} <Arrow dir="right" size={15} /></Link>
        </nav>
      </Reveal>
    </article>
  );
}
