import { FONTS } from "../styles/tokens.js";

// A figure and its label. No box; a hairline above does the grouping.
export default function MetricCard({ label, value, size = "m", subtitle, children }) {
  const big = size === "l";
  const small = size === "s";
  return (
    <div style={{ borderTop: "1px solid var(--line-strong)", paddingTop: small ? 10 : 14 }}>
      <div style={{ fontFamily: FONTS.sans, fontSize: big ? 40 : small ? 24 : 32, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.02em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
        {children ?? value}
      </div>
      <div style={{ fontFamily: FONTS.sans, fontSize: small ? 12 : 13, color: "var(--muted)", marginTop: 6 }}>{label}</div>
      {subtitle && <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: "var(--faint)", marginTop: 4 }}>{subtitle}</div>}
    </div>
  );
}
