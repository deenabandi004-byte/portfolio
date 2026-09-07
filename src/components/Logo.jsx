import { FONTS } from "../styles/tokens.js";

// Project mark: the logo image, or a lettermark on the accent colour until one exists.
export default function Logo({ project, size = 44, radius = 11 }) {
  const box = { width: size, height: size, borderRadius: radius, overflow: "hidden", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center" };
  if (project.logo) {
    return (
      <span style={{ ...box, background: "rgba(255,255,255,0.05)" }}>
        <img src={project.logo} alt="" style={{ width: "100%", height: "100%", objectFit: project.logoFit || "cover", padding: project.logoFit === "contain" ? Math.round(size * 0.12) : 0, boxSizing: "border-box", background: project.logoFit === "contain" ? (project.logoBg || "#0f0f10") : undefined }} />
      </span>
    );
  }
  return (
    <span style={{ ...box, background: `linear-gradient(135deg, ${project.color}33, ${project.color}0D)`, border: `1px solid ${project.color}55`, color: project.color, fontFamily: FONTS.sora, fontWeight: 800, fontSize: size * 0.42, letterSpacing: "-0.02em" }}>
      {project.title.slice(0, 1)}
    </span>
  );
}
