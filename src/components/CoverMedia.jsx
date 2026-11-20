import { useEffect, useRef } from "react";

// Cover recordings play one at a time. Which one:
//  - by default, the recording nearest the middle of the screen; when two sit
//    side by side, the first one (so Offerloop, not Crosspost, on the top row);
//  - hovering a card hands it over to that card, and it keeps it until you
//    scroll to a different row or hover another card.
// Every other recording is paused and wound back to its first frame.
const covers = new Set(); // video elements currently mounted
let active = null;
let queued = false;

const visible = (video) => {
  const r = video.getBoundingClientRect();
  const shown = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
  return r.height > 0 && shown / r.height >= 0.35;
};
const rowOf = (video) => Math.round(video.getBoundingClientRect().top / 40);

function setActive(next) {
  if (next === active) return;
  active = next;
  covers.forEach((video) => {
    if (video === active) {
      video.play().catch(() => {});
    } else if (video.rewindCover) {
      video.rewindCover(); // a reel goes back to its first clip
    } else {
      video.pause();
      if (video.currentTime) video.currentTime = 0;
    }
  });
}

// The scroll rule. A hovered card keeps the floor while it is still on screen
// and the nearest row is still its own.
function pickByScroll() {
  queued = false;
  const middle = window.innerHeight / 2;
  let best = null;
  let bestGap = Infinity;
  // DOM order, so the first of two on a row wins the tie.
  const ordered = [...covers].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  for (const video of ordered) {
    if (!visible(video)) continue;
    const r = video.getBoundingClientRect();
    const gap = Math.abs(r.top + r.height / 2 - middle);
    if (gap < bestGap - 1) {
      best = video;
      bestGap = gap;
    }
  }
  if (active && covers.has(active) && visible(active) && best && rowOf(best) === rowOf(active)) return;
  setActive(best);
}
const queuePick = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(pickByScroll);
};

// Joins the one-at-a-time group above for as long as the video is mounted, and
// lets a hover on its card take over.
function useCoverTurn(ref) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    video.muted = true; // React does not write the muted attribute, and autoplay needs it
    const card = video.closest("a") || video;
    const onEnter = () => setActive(video);
    if (covers.size === 0) {
      window.addEventListener("scroll", queuePick, { passive: true });
      window.addEventListener("resize", queuePick);
    }
    covers.add(video);
    card.addEventListener("mouseenter", onEnter);
    queuePick();
    return () => {
      card.removeEventListener("mouseenter", onEnter);
      covers.delete(video);
      if (active === video) active = null;
      if (covers.size === 0) {
        window.removeEventListener("scroll", queuePick);
        window.removeEventListener("resize", queuePick);
      }
    };
  }, [ref]);
}

const COVER_VIDEO = { width: "100%", height: "100%", objectPosition: "top", display: "block" };

// A card cover that is a screen recording.
export function CoverVideo({ src, poster }) {
  const ref = useRef(null);
  useCoverTurn(ref);
  return <video ref={ref} src={src} poster={poster} loop muted playsInline preload="metadata" aria-hidden="true" style={{ ...COVER_VIDEO, objectFit: "cover" }} />;
}

// A card cover that plays several clips in order, then starts over. Each clip
// says how it should fit the frame ("contain" for a phone-shaped recording).
// When another card takes over, it goes back to the start of its first clip.
export function CoverReel({ clips, poster }) {
  const ref = useRef(null);
  const index = useRef(0);
  useCoverTurn(ref);
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    const show = (i, play) => {
      index.current = i;
      const clip = clips[i];
      video.src = clip.src;
      video.style.objectFit = clip.fit || "cover";
      video.style.objectPosition = clip.fit === "contain" ? "center" : "top";
      if (play) video.play().catch(() => {});
    };
    const onEnded = () => show((index.current + 1) % clips.length, true);
    video.addEventListener("ended", onEnded);
    video.rewindCover = () => {
      video.pause();
      if (index.current !== 0) show(0, false);
      else if (video.currentTime) video.currentTime = 0;
    };
    return () => {
      video.removeEventListener("ended", onEnded);
      delete video.rewindCover;
    };
  }, [clips]);
  return <video ref={ref} src={clips[0].src} poster={poster} muted playsInline preload="metadata" aria-hidden="true" style={{ ...COVER_VIDEO, objectFit: clips[0].fit || "cover", background: "#0b0b0c" }} />;
}

/**
 * The cover for anything that is not a plain still: a project's own drawn
 * cover, or a recording. Returns null for stills, which each card lays out itself.
 */
export default function CoverMedia({ cover }) {
  if (cover?.Component) {
    const Drawn = cover.Component;
    return <Drawn cover />;
  }
  if (cover?.reel) return <CoverReel clips={cover.reel} poster={cover.src} />;
  if (cover?.video) return <CoverVideo src={cover.video} poster={cover.src} />;
  return null;
}
