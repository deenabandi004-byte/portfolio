import { FONTS } from "../../styles/tokens.js";

// One support email, start to finish: the message that came in, the four steps
// the agent takes with the tool each one runs on, and the reply that went out.
// The email and reply are an example, not a real thread.
// Slack is drawn from its own geometry: one circle and one pill, rotated four times.
const SLACK_COLOURS = [
  ["#36C5F0", 0],
  ["#2EB67D", 90],
  ["#ECB22E", 180],
  ["#E01E5A", 270],
];

// Sized in CSS, not by attribute: an SVG sized only by attributes falls back to
// its 300x150 intrinsic box inside a flex parent. Percentages here resolve
// against the tile, unlike padding, which resolves against the stage.
const glyph = (pct) => ({ width: `${pct}%`, height: `${pct}%`, display: "block", minWidth: 0, flex: "none" });

const MARKS = {
  posthog: (
    <svg viewBox="0 0 24 24" style={glyph(58)} fill="#F54E00" aria-hidden="true">
      <path d="M9.854 14.5 5 9.647.854 5.5A.5.5 0 0 0 0 5.854V8.44a.5.5 0 0 0 .146.353L5 13.647l.147.146L9.854 18.5l.146.147v-.049c.065.03.134.049.207.049h2.586a.5.5 0 0 0 .353-.854L9.854 14.5zm0-5-4-4a.487.487 0 0 0-.409-.144.515.515 0 0 0-.356.21.493.493 0 0 0-.089.288V8.44a.5.5 0 0 0 .147.353l9 9a.5.5 0 0 0 .853-.354v-2.585a.5.5 0 0 0-.146-.354l-5-5zm1-4a.5.5 0 0 0-.854.354V8.44a.5.5 0 0 0 .147.353l4 4a.5.5 0 0 0 .853-.354V9.854a.5.5 0 0 0-.146-.354l-4-4zm12.647 11.515a3.863 3.863 0 0 1-2.232-1.1l-4.708-4.707a.5.5 0 0 0-.854.354v6.585a.5.5 0 0 0 .5.5H23.5a.5.5 0 0 0 .5-.5v-.6c0-.276-.225-.497-.499-.532zm-5.394.032a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6zM.854 15.5a.5.5 0 0 0-.854.354v2.293a.5.5 0 0 0 .5.5h2.293c.222 0 .39-.135.462-.309a.493.493 0 0 0-.109-.545L.854 15.501zM5 14.647.854 10.5a.5.5 0 0 0-.854.353v2.586a.5.5 0 0 0 .146.353L4.854 18.5l.146.147h2.793a.5.5 0 0 0 .353-.854L5 14.647z" />
    </svg>
  ),
  slack: (
    <svg viewBox="0 0 122.8 122.8" style={glyph(56)} aria-hidden="true">
      {SLACK_COLOURS.map(([fill, deg]) => (
        <g key={deg} fill={fill} transform={`rotate(${deg} 61.4 61.4)`}>
          <circle cx="12.9" cy="77.6" r="12.9" />
          <rect x="32.3" y="64.7" width="25.8" height="58.1" rx="12.9" />
        </g>
      ))}
    </svg>
  ),
  // Hermes has no public mark I could use, so it takes the site's lettermark
  // treatment from Logo.jsx: a drawn H on navy.
  hermes: (
    <svg viewBox="0 0 100 100" style={glyph(46)} fill="#fff" aria-hidden="true">
      <rect x="24" y="20" width="15" height="60" />
      <rect x="61" y="20" width="15" height="60" />
      <rect x="24" y="42.5" width="52" height="15" />
    </svg>
  ),
  gmail: (
    <svg viewBox="0 0 24 24" style={glyph(56)} fill="#EA4335" aria-hidden="true">
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  ),
};

const STEPS = [
  { mark: "posthog", title: "Watches the session", sub: "Sees what the user actually did" },
  { mark: "slack", title: "Checks its channel", sub: "Trained there on how we answer" },
  { mark: "hermes", title: "Writes the reply", sub: "With the recording as context" },
  { mark: "gmail", title: "Sends it", sub: "From the support address" },
];

// Every size is in cqw (a hundredth of the stage's width), so the same drawing
// stays in proportion on a small card and on the project page.
const tile = (mark, size) => ({
  width: `${size}cqw`,
  height: `${size}cqw`,
  borderRadius: "24%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  background: mark === "hermes" ? "var(--navy)" : "#fff",
  border: `1px solid ${mark === "hermes" ? "var(--navy)" : "rgba(15,28,46,0.08)"}`,
  boxShadow: "0 0.8cqw 2cqw rgba(15,28,46,0.12)",
  boxSizing: "border-box",
});
const small = { fontFamily: FONTS.sans, fontSize: "1.9cqw", lineHeight: 1.35 };
const body = { fontFamily: FONTS.sans, fontSize: "2.2cqw", lineHeight: 1.4 };

// With `cover` it fills a card's cover frame; without, it is the same drawing
// as a panel at the top of the project page.
export default function AgentTiles({ cover = false }) {
  return (
    <div
      className="agent-stage"
      role="img"
      aria-label="An example: a support email arrives, the agent watches the PostHog session, checks its Slack channel, writes the reply as Hermes and sends it through Gmail"
      style={{
        containerType: "inline-size",
        width: "100%",
        ...(cover ? { height: "100%" } : { maxWidth: 720, aspectRatio: "16 / 10", borderRadius: 14, border: "1px solid var(--line)" }),
        overflow: "hidden",
        background:
          "radial-gradient(110% 120% at 80% 90%, rgba(251,113,133,0.20) 0%, rgba(251,113,133,0.05) 44%, transparent 72%), linear-gradient(160deg, #FCFCFD 0%, #F2F4F7 100%)",
      }}
    >
      <div style={{ height: "100%", boxSizing: "border-box", padding: "5cqw", display: "grid", gridTemplateColumns: "46fr 54fr", gap: "4.5cqw", alignItems: "center", textAlign: "left" }}>
        {/* The thread: what came in, what went out */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.2cqw", minWidth: 0 }}>
          <div style={{ background: "#fff", border: "1px solid rgba(15,28,46,0.09)", borderRadius: "2cqw", padding: "2.4cqw", boxShadow: "0 1cqw 2.6cqw rgba(15,28,46,0.08)" }}>
            <div style={{ ...small, color: "var(--muted)", fontWeight: 600, marginBottom: "1cqw" }}>Support inbox</div>
            <div style={{ ...body, fontWeight: 700, color: "var(--ink)" }}>My drafts never show up</div>
            <div style={{ ...small, color: "var(--ink-2)", marginTop: "0.6cqw" }}>I connected Gmail, but no emails appear in my drafts.</div>
          </div>
          <div style={{ background: "var(--navy)", borderRadius: "2cqw", padding: "2.4cqw", boxShadow: "0 1cqw 2.6cqw rgba(15,28,46,0.18)" }}>
            <div style={{ ...small, color: "rgba(255,255,255,0.62)", fontWeight: 600, marginBottom: "1cqw", display: "flex", alignItems: "center", gap: "1cqw" }}>
              Agent reply
              <span className="typing-dots" aria-hidden="true"><i /><i /><i /></span>
            </div>
            <div style={{ ...small, color: "#fff" }}>You connected a different Google account than the one you signed up with. Here is how to switch it.</div>
          </div>
        </div>

        {/* The steps, lit one after another */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "2.6cqw", minWidth: 0 }}>
          <div aria-hidden="true" style={{ position: "absolute", left: "3.5cqw", top: "3cqw", bottom: "3cqw", borderLeft: "0.3cqw dashed rgba(15,28,46,0.22)" }} />
          {STEPS.map((step, i) => (
            <div key={step.mark} className="step-glow" style={{ position: "relative", display: "flex", alignItems: "center", gap: "2.2cqw", animationDelay: `${i * 2}s` }}>
              <div style={tile(step.mark, 7)}>{MARKS[step.mark]}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ ...body, fontWeight: 700, color: "var(--ink)" }}>{step.title}</div>
                <div style={{ ...small, color: "var(--muted)" }}>{step.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
