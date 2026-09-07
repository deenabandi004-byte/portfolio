import { FONTS } from "../styles/tokens.js";

export default function TechPill({ name }) {
  return (
    <span style={{ display: "inline-block", padding: "4px 12px", borderRadius: 100, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.5)", marginRight: 6, marginBottom: 6 }}>
      {name}
    </span>
  );
}
