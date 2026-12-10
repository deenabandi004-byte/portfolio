// The intro plays on every load of the site, reloads included, but not again
// when coming back to the home page from another page within the same load.
let seen = false;

/** Whether to play it: not over a linked project, not with reduced motion, not twice in one load. */
export function introWanted(projectOpen) {
  if (typeof window === "undefined" || projectOpen || seen) return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function markIntroSeen() {
  seen = true;
}
