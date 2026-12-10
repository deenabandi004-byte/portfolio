import offerloop from "./offerloop.js";
import crosspost from "./crosspost.js";
import addstudio from "./addstudio.js";
import marketingTracker from "./marketing-tracker.js";
import memoryVault from "./memory-vault.js";
import mirror from "./mirror.js";
import edgeFinder from "./edge-finder.js";
import supportAgent from "./support-agent.js";
import launchCrm from "./launch-crm.js";
import killCall from "./kill-call.js";
import chalkline from "./chalkline.js";

// Display order. Groups are read from each project.
export const PROJECTS = [offerloop, killCall, crosspost, mirror, edgeFinder, launchCrm, chalkline, addstudio, marketingTracker, memoryVault, supportAgent];

export const getProject = (id) => PROJECTS.find((p) => p.id === id);

export const neighbours = (id) => {
  const i = PROJECTS.findIndex((p) => p.id === id);
  const n = PROJECTS.length;
  return { prev: PROJECTS[(i - 1 + n) % n], next: PROJECTS[(i + 1) % n] };
};

export const numberOf = (id) => String(PROJECTS.findIndex((p) => p.id === id) + 1).padStart(2, "0");

/**
 * What a project's card shows. A project can draw its own cover (`Cover`, a
 * component); otherwise it is the first still from the gallery: an image, or a
 * video's poster. A video marked `animateCover` also hands back its file, so
 * the card plays it.
 */
/**
 * The numbers a project shows, on its own page and on the Projects page: only
 * the ones about users or money, which are marked `headline` in the data.
 */
export const statsOf = (project) => (project.outcomes?.metrics || []).filter((m) => m.headline);

export const coverItemOf = (project) => {
  if (project.Cover) return { Component: project.Cover, fit: "cover" };
  const item = (project.gallery || []).find((g) => g.type === "image" || g.poster);
  if (!item) return null;
  const video = item.type === "video" && item.animateCover ? item.src : null;
  // `coverReel` is more clips to play after the first, one after another.
  const reel = video && project.coverReel?.length ? [{ src: video, fit: "cover" }, ...project.coverReel] : null;
  return { src: item.type === "image" ? item.src : item.poster, fit: item.fit || "cover", video, reel };
};
