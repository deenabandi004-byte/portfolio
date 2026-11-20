import AwardText from "../components/AwardText.jsx";
import { useParams, Link } from "react-router-dom";
import { getProject, neighbours, statsOf } from "../data/projects/index.js";
import { GROUPS } from "../data/site.js";
import Reveal from "../components/Reveal.jsx";
import StatusPill from "../components/StatusPill.jsx";
import Logo from "../components/Logo.jsx";
import Arrow from "../components/Arrow.jsx";
import BrandMark from "../components/BrandMark.jsx";
import Platforms from "../components/Platforms.jsx";
import Tabs from "../components/Tabs.jsx";
import Outcomes from "../components/Outcomes.jsx";
import Details from "../components/Details.jsx";
import Gallery from "../components/Gallery.jsx";
import NotFound from "./NotFound.jsx";
import { FONTS, CONTAINER, BUTTON_PRIMARY, BUTTON_GHOST } from "../styles/tokens.js";

function Section({ label, children }) {
  return (
    <div style={{ marginTop: 56, paddingTop: 28, borderTop: "1px solid var(--line)" }}>
      <h2 style={{ fontFamily: FONTS.sans, fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em", margin: "0 0 20px" }}>{label}</h2>
      {children}
    </div>
  );
}

export default function Project() {
  const { projectId } = useParams();
  const project = getProject(projectId);
  if (!project) return <NotFound />;

  const group = GROUPS.find((g) => g.id === project.group);
  const { prev, next } = neighbours(project.id);
  const HeaderExtra = project.HeaderExtra;
  const Story = project.Story;
  const buttons = [
    project.links.live && { href: project.links.live, label: "Visit the site" },
    project.links.appStore && { href: project.links.appStore, label: "App Store", mark: "apple" },
    project.links.chromeStore && { href: project.links.chromeStore, label: "Chrome Web Store", mark: "chrome" },
    project.links.repo && { href: project.links.repo, label: "Source", mark: "github" },
  ].filter(Boolean);
  const hasParts = project.parts && project.parts.length >= 2;

  return (
    <article style={{ ...CONTAINER, padding: "56px 32px 80px" }}>
      <Reveal>
        <Link to="/projects" style={{ fontFamily: FONTS.sans, fontSize: 14, fontWeight: 500, color: "var(--muted)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}><Arrow dir="left" size={14} /> All projects</Link>
      </Reveal>

      <header style={{ marginTop: 28, position: "relative" }}>
        <Reveal delay={40}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 14 }}>
            <StatusPill text={project.status} />
            {project.award && <StatusPill text={<AwardText text={project.award} />} />}
            {project.draft && project.status !== "Draft" && <StatusPill text="Draft" />}
            <span style={{ fontFamily: FONTS.sans, fontSize: 14, color: "var(--muted)" }}>
              {group?.title}. {project.role}, since {project.started}
            </span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 style={{ fontFamily: FONTS.sans, fontSize: "clamp(40px, 5.5vw, 56px)", fontWeight: 800, color: "var(--ink)", margin: "16px 0 0", letterSpacing: "-0.03em", lineHeight: 1.05, display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            <Logo project={project} size={52} radius={12} />
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p style={{ fontFamily: FONTS.sans, fontSize: 19, color: "var(--ink-2)", margin: "16px 0 0", maxWidth: "60ch", lineHeight: 1.5 }}>{project.oneLiner}</p>
        </Reveal>
        <Reveal delay={190}>
          <div style={{ marginTop: 20 }}><Platforms keys={project.platforms} size="m" /></div>
        </Reveal>
        {(buttons.length > 0 || project.links.repoPrivate) && (
          <Reveal delay={220}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
              {buttons.map((b, i) => (
                <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn-primary" : "btn-ghost"} style={i === 0 ? BUTTON_PRIMARY : BUTTON_GHOST}>
                  {b.mark ? <BrandMark name={b.mark} size={17} /> : null}
                  {b.label} <Arrow dir="upRight" />
                </a>
              ))}
              {!project.links.repo && project.links.repoPrivate && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "0 6px", fontFamily: FONTS.sans, fontSize: 14, fontWeight: 500, color: "var(--muted)" }}>
                  <BrandMark name="github" size={17} /> GitHub · private repo
                </span>
              )}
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
          <div style={{ marginTop: 40, border: "1px dashed var(--line-strong)", borderRadius: 10, padding: "18px 20px" }}>
            <p style={{ fontFamily: FONTS.sans, fontSize: 14, color: "var(--muted)", margin: 0, lineHeight: 1.6 }}>
              This page is a placeholder. Outcomes, details and media are still to come.
            </p>
          </div>
        </Reveal>
      )}

      {Story && (
        <Section label={project.storyLabel || "What it does"}>
          <Story />
        </Section>
      )}

      {hasParts && (
        <Section label={project.partsLabel || "Parts"}>
          <Tabs parts={project.parts} color={project.color} metrics={statsOf(project)} />
        </Section>
      )}

      {(statsOf(project).length > 0 || project.outcomes?.summary) && (
        <Section label="Outcomes">
          <Outcomes outcomes={{ ...project.outcomes, metrics: statsOf(project) }} />
        </Section>
      )}

      {project.details && (
        <Section label="Details">
          <Details details={project.details} />
        </Section>
      )}

      {project.gallery?.length > 0 && (
        <Section label="Gallery">
          <Gallery items={project.gallery} />
        </Section>
      )}

      <Reveal>
        <nav style={{ marginTop: 80, paddingTop: 28, borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <Link to={`/${prev.id}`} className="btn-ghost" style={BUTTON_GHOST}><Arrow dir="left" size={15} /> {prev.title}</Link>
          <Link to="/projects" style={{ fontFamily: FONTS.sans, fontSize: 14, color: "var(--muted)", textDecoration: "none", alignSelf: "center" }}>All projects</Link>
          <Link to={`/${next.id}`} className="btn-ghost" style={BUTTON_GHOST}>{next.title} <Arrow dir="right" size={15} /></Link>
        </nav>
      </Reveal>
    </article>
  );
}
