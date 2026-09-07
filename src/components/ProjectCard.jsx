import { Link } from "react-router-dom";
import Spotlight from "./Spotlight.jsx";
import StatusPill from "./StatusPill.jsx";
import Logo from "./Logo.jsx";
import Arrow from "./Arrow.jsx";
import Platforms from "./Platforms.jsx";
import { FONTS, CARD } from "../styles/tokens.js";

export default function ProjectCard({ project, number }) {
  return (
    <Link to={`/${project.id}`} className="project-card" style={{ "--accent": project.color, textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
      <Spotlight color={project.color} style={{ ...CARD, border: "1px solid rgba(255,255,255,0.1)", padding: 22, height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <Logo project={project} size={44} radius={11} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10.5, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }}>{number} · Started {project.started}</div>
            <div style={{ fontFamily: FONTS.sora, fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em", color: "#fff" }}>{project.title}</div>
          </div>
        </div>
        <p style={{ fontFamily: FONTS.sora, fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, margin: "0 0 14px", minHeight: 44 }}>{project.oneLiner}</p>
        <div style={{ marginBottom: 18 }}><Platforms keys={project.platforms} /></div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <StatusPill text={project.status} color={project.color} />
            {project.draft && project.status !== "Draft" && <StatusPill text="Draft" color="#9CA3AF" />}
          </div>
          <span className="project-card-open" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 14px", borderRadius: 10, background: "#fff", color: "#0A0A0B", fontFamily: FONTS.sora, fontSize: 12.5, fontWeight: 700, whiteSpace: "nowrap" }}>
            Open project <Arrow dir="right" size={15} stroke={3} />
          </span>
        </div>
      </Spotlight>
    </Link>
  );
}
