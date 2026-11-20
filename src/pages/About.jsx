import { Link } from "react-router-dom";
import Headshot from "../components/Headshot.jsx";
import { ABOUT, LINKS } from "../data/site.js";
import { FONTS, CONTAINER, BODY_TEXT, BUTTON_PRIMARY, BUTTON_GHOST } from "../styles/tokens.js";

export default function About() {
  return (
    <section style={{ ...CONTAINER, padding: "72px 32px 80px" }}>
      <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 360px) 1fr", gap: 64, alignItems: "start" }}>
        <div>
          <div className="about-photo" style={{ aspectRatio: "4 / 5", borderRadius: 10, overflow: "hidden" }}>
            <Headshot position="50% 15%" />
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
            <Link to={LINKS.resume} className="btn-primary" style={BUTTON_PRIMARY}>Resume</Link>
            <a href={LINKS.email} className="btn-ghost" style={BUTTON_GHOST}>Email</a>
          </div>
        </div>
        <div>
          <h1 style={{ fontFamily: FONTS.sans, fontSize: "clamp(36px, 4.5vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, margin: "0 0 24px" }}>Nicholas Wittig</h1>
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} style={{ ...BODY_TEXT, fontSize: 17, marginBottom: 16, maxWidth: "62ch" }}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
