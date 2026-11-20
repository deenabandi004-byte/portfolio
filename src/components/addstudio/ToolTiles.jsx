import { MONO_LABEL } from "../../styles/tokens.js";
import claude from "../../assets/projects/addstudio/tools/claude.png";
import remotion from "../../assets/projects/addstudio/tools/remotion.png";
import react from "../../assets/projects/addstudio/tools/react.svg";
import higgsfield from "../../assets/projects/addstudio/tools/higgsfield.png";
import figma from "../../assets/projects/addstudio/tools/figma.svg";
import typescript from "../../assets/projects/addstudio/tools/typescript.svg";
import slidev from "../../assets/projects/addstudio/tools/slidev.png";
import playwright from "../../assets/projects/addstudio/tools/playwright.svg";
import ffmpeg from "../../assets/projects/addstudio/tools/ffmpeg.svg";
import studio from "../../assets/projects/addstudio/studio.jpg";

// The tools the pipeline runs on, as icon tiles drifting over a screenshot of
// the studio itself, in two staggered rows. x / y place a tile's centre as a
// percentage of the stage; size is a percentage of its width. `fill` is for
// marks that are already a full square of colour. With `cover` it fills a card's
// cover frame; without, it is the wide panel at the top of the project page.
const SIZE = 11;
const TILES = [
  { label: "Claude", src: claude, x: 14, y: 31, tilt: -6, drift: "driftA" },
  { label: "Remotion", src: remotion, x: 32, y: 34, tilt: 4, drift: "driftC" },
  { label: "React", src: react, x: 50, y: 30, tilt: -3, drift: "driftB" },
  { label: "Higgsfield", src: higgsfield, x: 68, y: 34, tilt: 6, drift: "driftD", fill: true },
  { label: "Figma", src: figma, x: 86, y: 31, tilt: -5, drift: "driftA" },
  { label: "TypeScript", src: typescript, x: 23, y: 70, tilt: 5, drift: "driftD" },
  { label: "Slidev", src: slidev, x: 41, y: 67, tilt: -4, drift: "driftB" },
  { label: "Playwright", src: playwright, x: 59, y: 71, tilt: 3, drift: "driftC" },
  { label: "ffmpeg", src: ffmpeg, x: 77, y: 67, tilt: -7, drift: "driftA" },
];

export default function ToolTiles({ cover = false }) {
  const size = cover ? 13 : SIZE;
  const stage = (
    <div
      role="img"
      aria-label={`${TILES.map((t) => t.label).join(", ")}: the tools the ad pipeline runs on, over a screenshot of the studio`}
      style={{
        position: "relative",
        width: "100%",
        ...(cover ? { height: "100%" } : { aspectRatio: "16 / 7", borderRadius: 14, border: "1px solid var(--line)" }),
        overflow: "hidden",
        background: "#0F1C2E",
      }}
    >
      <img src={studio} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
      {/* A wash over the screenshot so the tiles read as the foreground. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(15,28,46,0.42) 0%, rgba(15,28,46,0.62) 100%)" }} />
      {TILES.map((tile, i) => (
        // Outer holds the position and the drift; inner holds the tilt, so the
        // drift keyframes cannot overwrite the rotation. The negative delay
        // starts each tile at a different point so neighbours never move in step.
        <div
          key={tile.label}
          className={`agent-tile ${tile.drift}`}
          style={{
            position: "absolute",
            left: `${tile.x}%`,
            top: `${tile.y}%`,
            width: `${size}%`,
            aspectRatio: "1 / 1",
            marginLeft: `-${size / 2}%`,
            marginTop: `-${size / 2}%`,
            animationDelay: `-${i * 1.3}s`,
          }}
        >
          <div
            title={tile.label}
            style={{
              width: "100%",
              height: "100%",
              transform: `rotate(${tile.tilt}deg)`,
              borderRadius: "24%",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#fff",
              boxShadow: "0 14px 30px rgba(0,0,0,0.38), 0 3px 8px rgba(0,0,0,0.22)",
              boxSizing: "border-box",
            }}
          >
            <img
              src={tile.src}
              alt=""
              style={{ width: tile.fill ? "100%" : "58%", height: tile.fill ? "100%" : "58%", objectFit: tile.fill ? "cover" : "contain", display: "block", flex: "none" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
  if (cover) return stage;
  return (
    <div>
      <h3 style={{ ...MONO_LABEL, margin: "0 0 12px" }}>Built with</h3>
      {stage}
    </div>
  );
}
