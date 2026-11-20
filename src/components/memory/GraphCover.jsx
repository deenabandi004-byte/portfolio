import { FONTS } from "../../styles/tokens.js";

// A drawing of the idea, not a screenshot of the real system. On the left, the
// vault: each kind of customer signal is a hub with its items around it, and
// the bright links join items from different hubs that are about the same
// problem. On the right, what that buys you: a question, answered from those
// linked items. The question and answer are an example.
const HUBS = [
  { label: "Recordings", x: 27, y: 22, colour: "#A78BFA" },
  { label: "Complaints", x: 73, y: 20, colour: "#FB7185" },
  { label: "Emails", x: 50, y: 50, colour: "#38BDF8" },
  { label: "Transcripts", x: 25, y: 77, colour: "#FBBF24" },
  { label: "Ratings", x: 76, y: 78, colour: "#34D399" },
];
const LEAVES_PER_HUB = 6;
// Leaves sit on an arc round their hub, alternating near and far so it does not
// read as a perfect circle. The arc leaves the space under the hub free for
// its label.
const leaf = (hub, i) => {
  const angle = (165 + (i * 210) / (LEAVES_PER_HUB - 1)) * (Math.PI / 180);
  const dist = i % 2 ? 13.5 : 10;
  return { x: hub.x + Math.cos(angle) * dist, y: hub.y + Math.sin(angle) * dist };
};
// [hub, leaf] to [hub, leaf]: the same problem, seen in two kinds of signal.
const LINKS = [
  [[0, 0], [2, 3]],
  [[1, 2], [2, 5]],
  [[2, 1], [4, 3]],
  [[3, 5], [2, 2]],
  [[0, 1], [1, 3]],
];
const linked = new Set(LINKS.flat().map(([h, l]) => `${h}-${l}`));
const SOURCES = [HUBS[0], HUBS[1], HUBS[2]];

// Sizes are in cqw (a hundredth of the stage's width), so the drawing stays in
// proportion on a small card and on the project page.
const small = { fontFamily: FONTS.sans, fontSize: "1.9cqw", lineHeight: 1.35 };
const body = { fontFamily: FONTS.sans, fontSize: "2.2cqw", lineHeight: 1.4 };

// With `cover` it fills a card's cover frame; without, it is the same drawing
// as a panel at the top of the project page.
export default function GraphCover({ cover = false }) {
  return (
    <div
      role="img"
      aria-label="An illustration: recordings, complaints, emails, transcripts and ratings stored as a linked graph, and a question answered from the linked items"
      style={{
        containerType: "inline-size",
        width: "100%",
        ...(cover ? { height: "100%" } : { maxWidth: 720, aspectRatio: "16 / 10", borderRadius: 14 }),
        overflow: "hidden",
        background: "radial-gradient(90% 110% at 22% 30%, rgba(167,139,250,0.30) 0%, rgba(167,139,250,0.06) 50%, transparent 75%), linear-gradient(160deg, #0F1C2E 0%, #17283F 100%)",
      }}
    >
      <div style={{ height: "100%", boxSizing: "border-box", padding: "4.5cqw", display: "grid", gridTemplateColumns: "56fr 44fr", gap: "3.5cqw", alignItems: "center", textAlign: "left" }}>
        {/* The vault */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "1 / 1" }}>
          <svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
            {HUBS.map((hub, h) =>
              Array.from({ length: LEAVES_PER_HUB }, (_, i) => {
                const p = leaf(hub, i);
                return <line key={`${h}-${i}`} x1={hub.x} y1={hub.y} x2={p.x} y2={p.y} stroke={hub.colour} strokeOpacity="0.45" strokeWidth="0.4" />;
              })
            )}
            {LINKS.map(([[h1, l1], [h2, l2]], i) => {
              const a = leaf(HUBS[h1], l1);
              const b = leaf(HUBS[h2], l2);
              return <line key={i} className="dash-flow" x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff" strokeOpacity="0.85" strokeWidth="0.5" strokeDasharray="1.2 1.8" strokeLinecap="round" style={{ animationDelay: `-${i * 0.3}s` }} />;
            })}
            {HUBS.map((hub, h) =>
              Array.from({ length: LEAVES_PER_HUB }, (_, i) => {
                const p = leaf(hub, i);
                const lit = linked.has(`${h}-${i}`);
                return <circle key={`${h}-${i}`} className={lit ? "graph-pulse" : undefined} cx={p.x} cy={p.y} r={lit ? 2 : 1.4} fill={lit ? "#fff" : hub.colour} fillOpacity={lit ? 1 : 0.75} style={{ animationDelay: `-${(h + i) * 0.4}s` }} />;
              })
            )}
            {HUBS.map((hub) => (
              <g key={hub.label}>
                <circle cx={hub.x} cy={hub.y} r="6" fill={hub.colour} fillOpacity="0.22" />
                <circle cx={hub.x} cy={hub.y} r="3.8" fill={hub.colour} />
              </g>
            ))}
          </svg>
          {HUBS.map((hub) => (
            <span key={hub.label} style={{ ...small, position: "absolute", left: `${hub.x}%`, top: `${hub.y + 6.5}%`, transform: "translateX(-50%)", color: "#fff", fontWeight: 600, whiteSpace: "nowrap", textShadow: "0 0 1cqw #0F1C2E, 0 0 1cqw #0F1C2E" }}>{hub.label}</span>
          ))}
        </div>

        {/* What it is for */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2cqw", minWidth: 0 }}>
          <div style={{ ...small, color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>Ask the vault</div>
          <div style={{ ...body, color: "#fff", background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: "2cqw", padding: "2cqw 2.2cqw" }}>
            Why do people drop off at sign-up?
          </div>
          <div style={{ background: "#fff", borderRadius: "2cqw", padding: "2.2cqw", boxShadow: "0 1.2cqw 3cqw rgba(0,0,0,0.3)" }}>
            <div style={{ ...body, color: "#0F1C2E", fontWeight: 700 }}>Most get stuck verifying their email.</div>
            <div style={{ ...small, color: "#5B6472", margin: "1.4cqw 0 0.8cqw" }}>Answered from</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9cqw" }}>
              {SOURCES.map((s) => (
                <span key={s.label} style={{ ...small, display: "inline-flex", alignItems: "center", gap: "0.8cqw", padding: "0.5cqw 1.3cqw", borderRadius: "1cqw", background: "#F2F4F7", color: "#0F1C2E", fontWeight: 600 }}>
                  <i style={{ width: "1.3cqw", height: "1.3cqw", borderRadius: "50%", background: s.colour }} />
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
