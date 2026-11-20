import { Link } from "react-router-dom";
import { LINKS } from "../data/site.js";
import { FONTS, BUTTON_PRIMARY } from "../styles/tokens.js";

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)", color: "#fff", padding: "72px 40px 40px", position: "relative", zIndex: 1 }}>
      <div className="footer-grid" style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr auto", gap: 40, alignItems: "end" }}>
        <div>
          <h2 style={{ fontFamily: FONTS.sans, fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, margin: "0 0 20px" }}>Let&apos;s talk.</h2>
          <a href={LINKS.email} className="btn-primary" style={BUTTON_PRIMARY}>Email me</a>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: FONTS.sans, fontSize: 14, color: "rgba(255,255,255,0.75)" }}>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="nav-link">LinkedIn</a>
          <Link to={LINKS.resume} className="nav-link">Resume</Link>
          <span style={{ color: "rgba(255,255,255,0.5)", marginTop: 8 }}>{LINKS.emailText}</span>
        </div>
      </div>
    </footer>
  );
}
