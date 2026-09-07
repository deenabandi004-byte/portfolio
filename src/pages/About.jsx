import { useEffect } from "react";
import Reveal from "../components/Reveal.jsx";
import Headshot from "../components/Headshot.jsx";
import Arrow from "../components/Arrow.jsx";
import { useAccent } from "../context/accent.js";
import { ABOUT, LINKS } from "../data/site.js";
import { FONTS, CONTAINER, MONO_LABEL, BODY_TEXT, BUTTON_PRIMARY, BUTTON_GHOST } from "../styles/tokens.js";

export default function About() {
  const { setAccent } = useAccent();
  useEffect(() => { setAccent("#4F8EF7"); }, [setAccent]);

  return (
    <section style={{ ...CONTAINER, padding: "150px 32px 100px" }}>
      <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 400px) 1fr", gap: 64, alignItems: "start" }}>
        <div>
          <Reveal>
            <Headshot size={400} parallax={false} />
          </Reveal>
          <Reveal delay={120}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
              <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" style={BUTTON_PRIMARY}>Resume <Arrow dir="down" /></a>
              <a href={LINKS.email} style={BUTTON_GHOST}>Email</a>
            </div>
          </Reveal>
        </div>
        <div>
          <Reveal>
            <div style={{ ...MONO_LABEL, marginBottom: 14 }}>About</div>
            <h1 style={{ fontFamily: FONTS.sora, fontSize: "clamp(36px, 4.5vw, 52px)", fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, margin: "0 0 28px" }}>Nicholas Wittig</h1>
          </Reveal>
          {ABOUT.paragraphs.map((p, i) => (
            <Reveal key={i} delay={80 + i * 60}>
              <p style={{ ...BODY_TEXT, fontSize: 16, marginBottom: 18 }}>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={300}>
            <div style={{ ...MONO_LABEL, margin: "40px 0 18px" }}>Timeline</div>
            <div style={{ position: "relative", paddingLeft: 24, borderLeft: "1px solid rgba(255,255,255,0.1)" }}>
              {ABOUT.timeline.map((t, i) => (
                <div key={i} style={{ position: "relative", display: "grid", gridTemplateColumns: "90px 1fr", gap: 16, padding: "10px 0" }}>
                  <span style={{ position: "absolute", left: -29, top: 17, width: 9, height: 9, borderRadius: "50%", background: "#4F8EF7", boxShadow: "0 0 10px #4F8EF7" }} />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em", paddingTop: 3 }}>{t.when}</span>
                  <span style={{ fontFamily: FONTS.sora, fontSize: 14.5, color: "rgba(255,255,255,0.7)", lineHeight: 1.55 }}>{t.what}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
