// The intro plays once per visit; this is where that is remembered.
const SEEN = "arc:intro";

/** Whether to play it: not over a linked project, not with reduced motion, not twice. */
export function introWanted(projectOpen) {
  if (typeof window === "undefined" || projectOpen) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try { return !window.sessionStorage.getItem(SEEN); } catch { return false; }
}

export function markIntroSeen() {
  try { window.sessionStorage.setItem(SEEN, "1"); } catch { /* private mode: it plays again next load */ }
}
