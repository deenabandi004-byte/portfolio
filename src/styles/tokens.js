// One family, Geist, in two roles (loaded in index.html). Colours come from the
// headshot: navy from the suit, cardinal from the tie (and from USC), white for the page.
export const FONTS = { sans: "'Geist', system-ui, sans-serif", small: "'Geist', system-ui, sans-serif" };
export const EASE = [0.16, 1, 0.3, 1];

export const NAVY = "#0F1C2E";
export const NAVY_DEEP = "#0A1422";
export const CARDINAL = "#A6192E";
export const CARDINAL_DARK = "#8A1426";
export const PAPER = "#FFFFFF";
export const BG = PAPER;

export const SMALL_HEADING = { fontFamily: FONTS.sans, fontSize: 13, fontWeight: 600, color: "var(--ink)", letterSpacing: "0" };
// Kept under the old name so components that used the mono label keep working; it is a plain small heading now.
export const MONO_LABEL = SMALL_HEADING;
export const BODY_TEXT = { fontFamily: FONTS.sans, fontSize: 16, color: "var(--ink-2)", lineHeight: 1.65, margin: 0 };
export const CONTAINER = { maxWidth: 1080, margin: "0 auto", padding: "0 32px" };
export const CARD = { background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12 };

export const BUTTON_PRIMARY = {
  display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 22px", borderRadius: 8,
  background: CARDINAL, color: "#fff", fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600,
  textDecoration: "none", letterSpacing: "0",
};
export const BUTTON_GHOST = {
  display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 20px", borderRadius: 8,
  background: "transparent", border: "1px solid var(--line-strong)", color: "var(--ink)",
  fontFamily: FONTS.sans, fontSize: 14, fontWeight: 500, textDecoration: "none", letterSpacing: "0",
};
// Ghost button for use on the navy hero and footer.
export const BUTTON_GHOST_ON_NAVY = { ...BUTTON_GHOST, border: "1px solid var(--faint)", color: "#fff" };
