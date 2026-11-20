import AwardText from "./AwardText.jsx";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import StatusPill from "./StatusPill.jsx";
import Platforms from "./Platforms.jsx";
import MetricCard from "./MetricCard.jsx";
import Arrow from "./Arrow.jsx";
import BrandMark from "./BrandMark.jsx";
import CoverMedia from "./CoverMedia.jsx";
import { coverItemOf, statsOf } from "../data/projects/index.js";
import { FONTS, BUTTON_PRIMARY, BUTTON_GHOST } from "../styles/tokens.js";

function Cover({ project }) {
  const cover = coverItemOf(project);
  const frame = { borderRadius: 10, overflow: "hidden", border: "1px solid var(--line)", background: "var(--surface)", aspectRatio: "16 / 10" };
  if (!cover) {
    return (
      <div style={{ ...frame, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <Logo project={project} size={64} radius={16} />
      </div>
    );
  }
  if (cover.Component || cover.video) {
    return (
      <div style={frame}>
        <CoverMedia cover={cover} />
      </div>
    );
  }
  const contain = cover.fit === "contain";
  return (
    <div style={{ ...frame, background: contain ? "#fff" : "var(--surface)", padding: contain ? 10 : 0, boxSizing: "border-box" }}>
      <img src={cover.src} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: cover.fit, objectPosition: contain ? "center" : "top", display: "block" }} />
    </div>
  );
}

// One wide row per project on the Projects page: pitch, numbers, screenshot.
export default function ProjectFeature({ project, flip = false }) {
  const metrics = statsOf(project).slice(0, 3);
  const pitch = project.details?.how || project.details?.problem;
  const hasCover = Boolean(coverItemOf(project));
  return (
    <div className="feature-row" style={{ display: "grid", gridTemplateColumns: hasCover ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)", gap: 48, alignItems: "center", padding: "44px 0" }}>
      <div style={{ order: flip ? 2 : 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <Logo project={project} size={40} radius={10} />
          <h2 style={{ fontFamily: FONTS.sans, fontSize: "clamp(26px, 3vw, 32px)", fontWeight: 800, letterSpacing: "-0.02em", margin: 0, lineHeight: 1.1 }}>{project.title}</h2>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 16, fontFamily: FONTS.sans, fontSize: 14, color: "var(--muted)" }}>
          <StatusPill text={project.status} />
          {project.award && <StatusPill text={<AwardText text={project.award} />} />}
          <span>{project.role}, since {project.started}</span>
        </div>
        <p style={{ fontFamily: FONTS.sans, fontSize: 18, color: "var(--ink)", lineHeight: 1.5, margin: "0 0 10px" }}>{project.oneLiner}</p>
        {pitch && <p style={{ fontFamily: FONTS.sans, fontSize: 15, color: "var(--muted)", lineHeight: 1.65, margin: "0 0 18px", maxWidth: "60ch" }}>{pitch}</p>}
        <div style={{ marginBottom: 22 }}><Platforms keys={project.platforms} /></div>
        {metrics.length > 0 && (
          <div className="feature-metrics" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
            {metrics.map((m, i) => <MetricCard key={i} {...m} size="s" />)}
          </div>
        )}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link to={`/${project.id}`} className="btn-primary" style={BUTTON_PRIMARY}>Open project <Arrow dir="right" size={14} /></Link>
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={BUTTON_GHOST}>Visit the site <Arrow dir="upRight" size={14} /></a>
          )}
          {project.links.repo && (
            <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={BUTTON_GHOST}><BrandMark name="github" size={16} /> GitHub <Arrow dir="upRight" size={14} /></a>
          )}
          {!project.links.repo && project.links.repoPrivate && (
            <span style={{ ...{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: FONTS.sans, fontSize: 14, fontWeight: 500, color: "var(--muted)" }, padding: "0 6px" }}>
              <BrandMark name="github" size={16} /> GitHub · private repo
            </span>
          )}
        </div>
      </div>
      {hasCover && (
      <div className="feature-media" style={{ order: flip ? 1 : 2, minWidth: 0 }}>
        <Link to={`/${project.id}`} style={{ display: "block" }}><Cover project={project} /></Link>
      </div>
      )}
    </div>
  );
}
