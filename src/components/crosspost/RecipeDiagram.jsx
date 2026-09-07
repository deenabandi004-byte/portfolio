import { Fragment } from "react";
import { FONTS } from "../../styles/tokens.js";

const NODES = [
  { title: "Server", lines: ["Holds each marketplace's recipe as JSON", "10 to 19 steps per site", "One fix updates every user at once"] },
  { title: "User's browser", lines: ["Chrome extension pulls a job", "Types into their signed-in session", "Passwords never leave the device"] },
  { title: "Marketplace form", lines: ["Facebook, Depop, Poshmark and six more", "No public API on nine of eleven", "Filled in like a person would"] },
];

export default function RecipeDiagram({ color }) {
  return (
    <div style={{ marginTop: 24 }}>
      <div className="recipe-diagram" style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr", gap: 8, alignItems: "stretch" }}>
        {NODES.map((n, i) => (
          <Fragment key={n.title}>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderTop: `2px solid ${color}${i === 0 ? "" : "60"}`, borderRadius: 14, padding: "18px 18px 16px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: color, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
                {String(i + 1).padStart(2, "0")} · {n.title}
              </div>
              {n.lines.map((l, j) => (
                <div key={j} style={{ fontFamily: FONTS.sora, fontSize: 13, color: j === 0 ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.45)", lineHeight: 1.5, marginTop: j === 0 ? 0 : 4 }}>{l}</div>
              ))}
            </div>
            {i < NODES.length - 1 && (
              <div className="recipe-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: `${color}90`, fontFamily: FONTS.mono, fontSize: 18, padding: "0 4px" }}>→</div>
            )}
          </Fragment>
        ))}
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 12, lineHeight: 1.5 }}>
        The exception is eBay, which has a real API and posts server-side with no browser at all.
      </div>
    </div>
  );
}
