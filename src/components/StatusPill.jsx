import { FONTS } from "../styles/tokens.js";

export default function StatusPill({ text, color }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 100, background: `${color}14`, border: `1px solid ${color}40`, fontFamily: FONTS.mono, fontSize: 11, color: color, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}`, flexShrink: 0 }} />
      {text}
    </span>
  );
}
