import { FONTS } from "../styles/tokens.js";

// Project mark: the logo image, or a lettermark on the accent colour until one exists.
export default function Logo({ project, size = 44, radius = 11 }) {
  const box = { width: size, height: size, borderRadius: radius, overflow: "hidden", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center" };
  if (project.logo) {
    return (
      <span style={{ ...box, background: "var(--line)" }}>
        <img src={project.logo} alt="" style={{ width: "100%", height: "100%", objectFit: project.logoFit || "cover", padding: project.logoFit === "contain" ? Math.round(size * 0.12) : 0, boxSizing: "border-box", background: project.logoFit === "contain" ? (project.logoBg || "#fff") : undefined }} />
      </span>
    );
  }
  return (
    <span style={{ ...box, background: "var(--navy)", color: "#fff", fontFamily: FONTS.sans, fontWeight: 800, fontSize: size * 0.42, letterSpacing: "-0.02em" }}>
      {project.title.slice(0, 1)}
    </span>
  );
}
