// What each card on the ribbon looks like. Every card is a 1600 × 1000 poster
// drawn on a 2D canvas: the project's colour, its name, what it is in large
// type, its first number, and its screen (a still, a recording, or a small
// drawing for projects with nothing to show yet).
import { coverItemOf, statsOf } from "../data/projects/index.js";

const W = 1600;
const H = 1000;
// Where the project's screen sits. A poster card has its words on the left and
// a tilted window (or a phone, for phone recordings) running off the right.
const SHAPES = {
  window: { x: 770, y: 150, w: 980, h: 960, r: 30, tilt: -0.035 },
  phone: { x: 1010, y: 120, w: 420, h: 900, r: 70, tilt: 0.06, rim: 16 },
  wide: { x: 110, y: 330, w: 1380, h: 780, r: 30, tilt: 0 }, // under the words, for the drawn cards
};

const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const shade = (hex, toBlack) => {
  const [r, g, b] = rgb(hex).map((v) => Math.round(v * (1 - toBlack)));
  return `rgb(${r}, ${g}, ${b})`;
};

/**
 * The picture or recording a project is shown with here. A cover that is a
 * drawn component cannot go on a canvas, so the gallery's first still stands in.
 */
export const mediaOf = (project) => coverItemOf({ ...project, Cover: undefined });

/** The two ends of a card's gradient. */
export const gradientOf = (project) => [shade(project.color, 0.22), shade(project.color, 0.66)];
/** The same colour for a page's hero: a bright spot, falling away to the edges. */
export const heroColorsOf = (project) => [shade(project.color, 0.14), shade(project.color, 0.32), shade(project.color, 0.58)];

// Runs `paint` in the shape's own tilted frame, with (0, 0) at its corner.
function inShape(ctx, shape, paint) {
  ctx.save();
  ctx.translate(shape.x + shape.w / 2, shape.y + shape.h / 2);
  ctx.rotate(shape.tilt);
  ctx.translate(-shape.w / 2, -shape.h / 2);
  paint();
  ctx.restore();
}

// The picture inside its window: from the top-left corner, so what you read
// first on the page is what shows. A phone recording fills its phone.
function drawMedia(ctx, source, sw, sh, shape) {
  if (!sw || !sh) return;
  const rim = shape.rim || 0;
  inShape(ctx, shape, () => {
    ctx.beginPath();
    ctx.roundRect(rim, rim, shape.w - 2 * rim, shape.h - 2 * rim, shape.r - rim);
    ctx.clip();
    const w = shape.w - 2 * rim, h = shape.h - 2 * rim;
    const scale = Math.max(w / sw, h / sh);
    const x = rim ? rim + (w - sw * scale) / 2 : 0;
    ctx.drawImage(source, x, rim, sw * scale, sh * scale);
  });
}

// Words broken into lines no wider than `max`.
function wrap(ctx, text, max) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function drawBase(ctx, project, font, shape) {
  const [top, bottom] = gradientOf(project);
  const fill = ctx.createLinearGradient(0, 0, W * 0.5, H);
  fill.addColorStop(0, top);
  fill.addColorStop(1, bottom);
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = "alphabetic";
  const spacing = (v) => { if ("letterSpacing" in ctx) ctx.letterSpacing = v; };

  if (shape === SHAPES.wide) {
    ctx.fillStyle = "#ffffff";
    ctx.font = `600 96px ${font}`;
    spacing("-3px");
    ctx.fillText(project.title, 108, 190);
    spacing("0px");
    ctx.font = `500 36px ${font}`;
    ctx.fillStyle = "rgba(255,255,255,0.74)";
    ctx.fillText(project.line, 112, 254);
    return;
  }

  // the poster: name, what it is in large type, and its first number
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = `600 44px ${font}`;
  spacing("-1px");
  ctx.fillText(project.title, 100, 150);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 84px ${font}`;
  spacing("-3px");
  const room = shape === SHAPES.phone ? 840 : 610;
  wrap(ctx, project.line, room).slice(0, 4).forEach((line, i) => ctx.fillText(line, 96, 300 + i * 92));
  const stat = statsOf(project)[0];
  if (stat) {
    ctx.font = `700 128px ${font}`;
    spacing("-5px");
    ctx.fillText(stat.value, 94, 850);
    spacing("0px");
    ctx.font = `500 34px ${font}`;
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.fillText(stat.label, 100, 906);
  }
  spacing("0px");

  inShape(ctx, shape, () => {
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 80;
    ctx.shadowOffsetY = 30;
    ctx.beginPath();
    ctx.roundRect(0, 0, shape.w, shape.h, shape.r);
    ctx.fillStyle = "#06070d";
    ctx.fill();
  });
}

function paneEdge(ctx, shape) {
  if (shape.rim) return;
  inShape(ctx, shape, () => {
    ctx.beginPath();
    ctx.roundRect(0, 0, shape.w, shape.h, shape.r);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.stroke();
  });
}

// ---- drawings for the projects that have no screenshot yet ------------------
// Memory Vault: hubs of customer signals with their items around them, and
// light running along the links between hubs.
const HUBS = [
  { label: "Recordings", x: 300, y: 470 },
  { label: "Complaints", x: 1290, y: 450 },
  { label: "Emails", x: 800, y: 640 },
  { label: "Transcripts", x: 330, y: 840 },
  { label: "Ratings", x: 1270, y: 850 },
];
const HUB_LINKS = [[0, 2], [1, 2], [2, 4], [3, 2], [0, 1]];
function drawVault(ctx, t, font) {
  const at = (hub, i) => {
    const drift = Math.sin(t * 0.5 + i * 1.7) * 8;
    return { x: hub.x + Math.cos(t * 0.3 + i) * 6, y: hub.y + drift };
  };
  const spots = HUBS.map(at);
  ctx.lineCap = "round";
  HUB_LINKS.forEach(([a, b], i) => {
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(spots[a].x, spots[a].y);
    ctx.lineTo(spots[b].x, spots[b].y);
    ctx.stroke();
    const k = (t * 0.22 + i * 0.21) % 1;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(lerp(spots[a].x, spots[b].x, k), lerp(spots[a].y, spots[b].y, k), 7, 0, Math.PI * 2);
    ctx.fill();
  });
  HUBS.forEach((hub, i) => {
    const c = spots[i];
    for (let leaf = 0; leaf < 6; leaf++) {
      const angle = (165 + leaf * 42) * (Math.PI / 180) + Math.sin(t * 0.4 + i + leaf) * 0.05;
      const reach = leaf % 2 ? 128 : 96;
      const x = c.x + Math.cos(angle) * reach, y = c.y + Math.sin(angle) * reach;
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(c.x, c.y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `600 30px ${font}`;
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(hub.label, c.x, c.y + 70);
    ctx.textAlign = "left";
  });
}
const lerp = (a, b, k) => a + (b - a) * k;

// Agentic Customer Support: an email comes in, the agent types, a reply goes out.
function bubble(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 28);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.lineWidth = 2; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function drawSupport(ctx, t, font) {
  const lap = (t % 8) / 8;
  const ease = (v) => Math.max(0, Math.min(1, v));
  const replied = ease((lap - 0.42) / 0.1);

  bubble(ctx, 110, 350, 860, 230, "rgba(255,255,255,0.12)", "rgba(255,255,255,0.2)");
  ctx.font = `600 26px ${font}`;
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.fillText("Support inbox", 150, 406);
  ctx.font = `600 40px ${font}`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText("My drafts never show up", 150, 466);
  ctx.font = `500 30px ${font}`;
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.fillText("I connected Gmail, but no emails appear in my drafts.", 150, 522);

  const y = 630 + (1 - replied) * 18;
  ctx.save();
  ctx.globalAlpha = 0.25 + 0.75 * replied;
  bubble(ctx, 630, y, 860, 250, "#ffffff");
  ctx.font = `600 26px ${font}`;
  ctx.fillStyle = "rgba(20,10,12,0.55)";
  ctx.fillText("Agent reply", 670, y + 56);
  ctx.font = `500 30px ${font}`;
  ctx.fillStyle = "#1a080c";
  ctx.fillText("You connected a different Google account than the", 670, y + 118);
  ctx.fillText("one you signed up with. Here is how to switch it.", 670, y + 162);
  ctx.restore();

  // typing dots while the agent works
  if (replied < 1) {
    for (let i = 0; i < 3; i++) {
      const beat = 0.5 + 0.5 * Math.sin(t * 6 - i * 0.9);
      ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.6 * beat})`;
      ctx.beginPath();
      ctx.arc(150 + i * 34, 640 + 22, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
const DRAWN = { "memory-vault": drawVault, "support-agent": drawSupport };

/**
 * One card per project, for the scene to paint and show. `version` goes up
 * when a picture or font arrives, which tells the scene to paint it again.
 */
export function makeCards(projects, font) {
  return projects.map((project) => {
    const cover = DRAWN[project.id] ? null : mediaOf(project);
    const drawn = DRAWN[project.id] || null;
    // A project with phone recordings shows those, in a phone.
    const phoneClips = cover?.reel?.filter((c) => c.fit === "contain");
    const shape = drawn ? SHAPES.wide : phoneClips?.length ? SHAPES.phone : SHAPES.window;
    const clips = phoneClips?.length ? phoneClips : cover?.reel || (cover?.video ? [{ src: cover.video, fit: "cover" }] : null);
    const card = { accent: rgb(project.color).map((v) => v / 255), animated: !!(drawn || clips), version: 0 };

    let still = null;
    if (cover?.src) {
      still = new Image();
      still.decoding = "async";
      still.onload = () => { card.version += 1; };
      still.src = cover.src;
    }

    // Recordings play only while their card is near the middle.
    let video = null, clip = 0, near = false;
    if (clips) {
      video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.loop = clips.length === 1;
      video.src = clips[0].src;
      if (clips.length > 1) {
        video.addEventListener("ended", () => {
          clip = (clip + 1) % clips.length;
          video.src = clips[clip].src;
          if (near) video.play().catch(() => {});
        });
      }
    }
    card.setNear = (on) => {
      if (on === near) return;
      near = on;
      if (!video) return;
      if (on) video.play().catch(() => {});
      else video.pause();
    };

    // The parts that never change are drawn once and kept.
    let base = null, baseVersion = -1;
    const baseFor = (ctx) => {
      if (base && baseVersion === card.version) return base;
      const scale = ctx.getTransform().a;
      base = base || document.createElement("canvas");
      base.width = ctx.canvas.width;
      base.height = ctx.canvas.height;
      const b = base.getContext("2d");
      b.setTransform(scale, 0, 0, scale, 0, 0);
      drawBase(b, project, font, shape);
      if (shape === SHAPES.window && still?.complete && still.naturalWidth) drawMedia(b, still, still.naturalWidth, still.naturalHeight, shape);
      if (!drawn && !clips) paneEdge(b, shape);
      baseVersion = card.version;
      return base;
    };
    // Returns true when the canvas changed and needs sending to the GPU again.
    card.draw = (ctx, t) => {
      const kept = baseFor(ctx); // reads the scale, so before it is reset below
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(kept, 0, 0);
      ctx.restore();
      if (drawn) drawn(ctx, t, font);
      else if (video) {
        if (video.readyState >= 2 && video.videoWidth) drawMedia(ctx, video, video.videoWidth, video.videoHeight, shape);
        paneEdge(ctx, shape);
      }
      return true;
    };

    card.dispose = () => {
      if (!video) return;
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
    // Fonts arrive after first paint; draw the words again when they do.
    card.refresh = () => { card.version += 1; };
    return card;
  });
}
