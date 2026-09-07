import offerloop from "./offerloop.js";
import crosspost from "./crosspost.js";
import revler from "./revler.js";
import addstudio from "./addstudio.js";
import marketingTracker from "./marketing-tracker.js";
import memoryVault from "./memory-vault.js";
import mirror from "./mirror.js";
import supportAgent from "./support-agent.js";

// Display order. Groups are read from each project.
export const PROJECTS = [offerloop, crosspost, revler, mirror, addstudio, marketingTracker, memoryVault, supportAgent];

export const getProject = (id) => PROJECTS.find((p) => p.id === id);

export const neighbours = (id) => {
  const i = PROJECTS.findIndex((p) => p.id === id);
  const n = PROJECTS.length;
  return { prev: PROJECTS[(i - 1 + n) % n], next: PROJECTS[(i + 1) % n] };
};

export const numberOf = (id) => String(PROJECTS.findIndex((p) => p.id === id) + 1).padStart(2, "0");
