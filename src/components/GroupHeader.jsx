import { FONTS } from "../styles/tokens.js";

// Opens each group of projects. Plain heading and one line, nothing numbered.
export default function GroupHeader({ title, blurb }) {
  return (
    <div style={{ paddingBottom: 16, marginBottom: 24, borderBottom: "1px solid var(--line)" }}>
      <h2 style={{ fontFamily: FONTS.sans, fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 6px", color: "var(--ink)" }}>{title}</h2>
      <p style={{ fontFamily: FONTS.sans, fontSize: 15, color: "var(--muted)", margin: 0 }}>{blurb}</p>
    </div>
  );
}
