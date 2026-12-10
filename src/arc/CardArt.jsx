import { useEffect, useState } from "react";

// Small moving pictures for the cards of projects that have no screenshot.

// Support Agents: an example support thread for Offerloop. The messages pop
// in one after another, the agent typing between them, and it ends by handing
// the customer to the founder.
const THREAD = [
  { from: "them", text: "My drafts never show up. I connected Gmail, but nothing appears in my drafts." },
  { from: "agent", text: "I looked at your account. You signed up with your school email but connected a personal Gmail, so the drafts are landing in that inbox." },
  { from: "them", text: "Oh, that explains it. How do I switch?" },
  { from: "agent", text: "Settings, then Connected accounts. Disconnect Gmail and reconnect with your school email. New drafts will show up there." },
  { from: "them", text: "Fixed, thank you! One more thing: can my whole club get on a plan together?" },
  { from: "agent", text: "That one is a question for a person. I am putting you in touch with our founder." },
  { from: "card" },
];
// How long each message waits before it appears, in milliseconds.
const PACE = { them: 900, agent: 1250, card: 900 };

function SupportArt({ on }) {
  const [shown, setShown] = useState(on ? 0 : 2);
  useEffect(() => {
    if (!on) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const all = window.setTimeout(() => setShown(THREAD.length), 0);
      return () => window.clearTimeout(all);
    }
    let timer = 0;
    function next(count) {
      const done = count >= THREAD.length;
      const wait = count === 0 ? 150 : done ? 5200 : PACE[THREAD[count].from];
      timer = window.setTimeout(() => {
        const to = done ? 0 : count + 1;
        setShown(to);
        next(to);
      }, wait);
    }
    next(0);
    return () => window.clearTimeout(timer);
  }, [on]);

  const typing = on && shown > 0 && shown < THREAD.length && THREAD[shown].from !== "them";
  return (
    <span className="art chat" aria-hidden="true">
      <span className="chat-head"><i /> Offerloop support · fully automated</span>
      <span className="chat-thread">
        {THREAD.slice(0, shown).map((message, i) => (message.from === "card" ? (
          <span key={i} className="chat-card">
            <span className="chat-face">N</span>
            <span>
              <b>Nick Wittig</b>
              <small>Founder, Offerloop</small>
            </span>
            <span className="chat-phone">503-616-1981</span>
          </span>
        ) : (
          <span key={i} className={`chat-bubble ${message.from}`}>{message.text}</span>
        )))}
        {typing && <span className="chat-bubble agent chat-typing"><i /><i /><i /></span>}
      </span>
    </span>
  );
}

// Memory Vault: kinds of customer signal as hubs, linked, with light running
// along the links between them.
const HUBS = [
  { label: "Recordings", x: 22, y: 24 },
  { label: "Complaints", x: 80, y: 20 },
  { label: "Emails", x: 50, y: 50 },
  { label: "Transcripts", x: 20, y: 80 },
  { label: "Ratings", x: 80, y: 80 },
];
const LINKS = [[0, 2], [1, 2], [2, 4], [3, 2], [0, 1], [3, 4]];
const LEAVES = [0, 60, 120, 180, 240, 300];
function VaultArt() {
  return (
    <span className="art art-vault" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        {LINKS.map(([a, b], i) => {
          const d = `M${HUBS[a].x} ${HUBS[a].y} L${HUBS[b].x} ${HUBS[b].y}`;
          return (
            <g key={d}>
              <path d={d} className="vault-link" />
              <circle r="1.1" className="vault-spark">
                <animateMotion dur={`${2.6 + (i % 3) * 0.7}s`} begin={`${i * 0.45}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}
        {HUBS.map((hub, i) => (
          <g key={hub.label} className="vault-hub" style={{ animationDelay: `${-i * 1.1}s` }}>
            {LEAVES.map((angle, leaf) => {
              const reach = leaf % 2 ? 10 : 7;
              const x = hub.x + Math.cos((angle + i * 25) * Math.PI / 180) * reach;
              const y = hub.y + Math.sin((angle + i * 25) * Math.PI / 180) * reach;
              return (
                <g key={angle}>
                  <line x1={hub.x} y1={hub.y} x2={x} y2={y} className="vault-twig" />
                  <circle cx={x} cy={y} r="0.9" className="vault-leaf" />
                </g>
              );
            })}
            <circle cx={hub.x} cy={hub.y} r="2.6" className="vault-node" />
            <text x={hub.x} y={hub.y + 15.5} textAnchor="middle">{hub.label}</text>
          </g>
        ))}
      </svg>
    </span>
  );
}

// Kill Call: a call in progress, then the flag that comes back on it.
function CallArt() {
  return (
    <span className="art art-support art-call" aria-hidden="true">
      <span className="art-mail">
        <small>Call in progress</small>
        <span className="art-bars">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${-i * 0.13}s` }} />)}</span>
      </span>
      <span className="art-typing"><i /><i /><i /></span>
      <span className="art-reply">
        <small>Flagged · high confidence</small>
        <span>Caller claims to be the bank&apos;s fraud team and asks for a card number.</span>
      </span>
    </span>
  );
}

/** The drawing for a project's card, if it has one. */
export default function CardArt({ id, on }) {
  if (id === "support-agent") return <SupportArt key={on ? "on" : "off"} on={on} />;
  if (id === "memory-vault") return <VaultArt />;
  if (id === "kill-call") return <CallArt />;
  return null;
}
