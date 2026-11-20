import { FONTS } from "../styles/tokens.js";

export default function TechPill({ name }) {
  return (
    <span style={{ display: "inline-block", padding: "4px 12px", borderRadius: 100, background: "var(--line)", border: "1px solid var(--line)", fontFamily: FONTS.small, fontSize: 11, color: "var(--muted)", marginRight: 6, marginBottom: 6 }}>
      {name}
    </span>
  );
}
