import Reveal from "./Reveal.jsx";
import { FONTS } from "../styles/tokens.js";

// Band that opens each group of projects.
export default function GroupHeader({ index, count, title, blurb }) {
  return (
    <Reveal>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, flexWrap: "wrap", paddingBottom: 24, marginBottom: 28, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </div>
          <h2 style={{ fontFamily: FONTS.sora, fontSize: "clamp(34px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, margin: 0, color: "#fff" }}>{title}</h2>
        </div>
        <p style={{ fontFamily: FONTS.sora, fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: 0, maxWidth: 380 }}>{blurb}</p>
      </div>
    </Reveal>
  );
}
