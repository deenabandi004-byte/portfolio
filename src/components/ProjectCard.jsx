import { Link } from "react-router-dom";
import Spotlight from "./Spotlight.jsx";
import StatusPill from "./StatusPill.jsx";
import Logo from "./Logo.jsx";
import { FONTS, CARD } from "../styles/tokens.js";

export default function ProjectCard({ project, number }) {
  return (
    <Link to={`/${project.id}`} style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
      <Spotlight color={project.color} style={{ ...CARD, padding: 22, height: "100%", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <Logo project={project} size={44} radius={11} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10.5, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>{number}</div>
            <div style={{ fontFamily: FONTS.sora, fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em", color: "#fff" }}>{project.title}</div>
          </div>
          <span style={{ fontFamily: FONTS.mono, color: project.color, fontSize: 16 }}>→</span>
        </div>
        <p style={{ fontFamily: FONTS.sora, fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, margin: "0 0 16px", minHeight: 44 }}>{project.oneLiner}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <StatusPill text={project.status} color={project.color} />
          {project.draft && project.status !== "Draft" && <StatusPill text="Draft" color="#9CA3AF" />}
        </div>
      </Spotlight>
    </Link>
  );
}
