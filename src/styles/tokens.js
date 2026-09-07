export const FONTS = { sora: "'Sora', sans-serif", mono: "'JetBrains Mono', monospace" };
export const EASE = [0.16, 1, 0.3, 1];
export const BG = "#0A0A0B";
export const MONO_LABEL = { fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em" };
export const BODY_TEXT = { fontFamily: FONTS.sora, fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, margin: 0 };
export const CONTAINER = { maxWidth: 960, margin: "0 auto", padding: "0 32px" };
export const CARD = { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14 };

export const BUTTON_PRIMARY = {
  display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 26px", borderRadius: 10,
  background: "#fff", color: BG, fontFamily: FONTS.sora, fontSize: 13, fontWeight: 600,
  textDecoration: "none", letterSpacing: "-0.01em", boxShadow: "0 0 24px rgba(255,255,255,0.08)",
};
export const BUTTON_GHOST = {
  display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 22px", borderRadius: 10,
  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)",
  fontFamily: FONTS.sora, fontSize: 13, fontWeight: 500, textDecoration: "none", letterSpacing: "-0.01em",
};
