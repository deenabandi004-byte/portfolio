import { FONTS } from "../styles/tokens.js";

export default function StatusPill({ text }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", padding: "5px 11px", borderRadius: 6, background: "var(--surface)", border: "1px solid var(--line)", fontFamily: FONTS.sans, fontSize: 12.5, fontWeight: 500, color: "var(--ink-2)", whiteSpace: "nowrap" }}>
      {text}
    </span>
  );
}
