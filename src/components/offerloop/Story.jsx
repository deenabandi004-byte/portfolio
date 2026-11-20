import { FONTS, BODY_TEXT, MONO_LABEL } from "../../styles/tokens.js";
import graph from "../../assets/projects/offerloop/network-graph.mp4";
import graphPoster from "../../assets/projects/offerloop/network-graph-poster.jpg";
import orgs from "../../assets/projects/offerloop/partner-orgs.mp4";
import orgsPoster from "../../assets/projects/offerloop/partner-orgs-poster.jpg";

// Offerloop's own orange, used only to mark the shared thread.
const ORANGE = "#E8591C";

const STEPS = [
  {
    title: "He signs up",
    body: "Matthew is an accounting major at USC and he's in Phi Sig. Halfway through college he worked out that he wants to be a talent agent, and he didn't know a single person in entertainment. He heard about Offerloop in a classroom presentation, uploaded his resume and told us what he was after.",
  },
  {
    title: "His orgs become his network",
    body: "That week we partnered with Phi Sig and he was the first member to join. Then he got into BCA, USC's entertainment business program, which is a partner too. Now he had two alumni databases he couldn't reach before.",
  },
  {
    title: "The feed picks who to talk to",
    body: "Hundreds of alumni is too many to guess from. The matching algorithm surfaced six. All six work in entertainment, and each one was in Phi Sig, BCA, or both.",
  },
  {
    title: "One click drafts the email",
    body: "Offerloop finds their contact details and drafts an email to each one in his Gmail, written from his profile, the alum's background and what outreach data says gets replies. The thing they share comes first.",
  },
  {
    title: "He reviews it and hits send",
    body: "Nothing goes out on its own. Matthew reads each draft, edits what he wants and sends it from his own account.",
  },
];

function Clip({ src, poster, label, caption, ratio }) {
  return (
    <figure style={{ margin: 0, minWidth: 0 }}>
      <video
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        aria-label={label}
        style={{ width: "100%", aspectRatio: ratio, objectFit: "cover", display: "block", borderRadius: 12, background: "#1B1B1B" }}
      />
      {caption && <figcaption style={{ fontFamily: FONTS.sans, fontSize: 13, color: "var(--muted)", marginTop: 10, lineHeight: 1.4 }}>{caption}</figcaption>}
    </figure>
  );
}

function Opener({ label, children, strong = false }) {
  return (
    <div style={{ border: `1px solid ${strong ? "var(--line-strong)" : "var(--line)"}`, borderRadius: 12, padding: "18px 20px", background: strong ? "var(--paper)" : "var(--surface)", minWidth: 0 }}>
      <div style={{ ...MONO_LABEL, color: "var(--muted)", marginBottom: 10 }}>{label}</div>
      <p style={{ fontFamily: FONTS.sans, fontSize: 16.5, lineHeight: 1.55, color: strong ? "var(--ink)" : "var(--muted)", margin: 0 }}>{children}</p>
    </div>
  );
}

export default function Story() {
  return (
    <div>
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontFamily: FONTS.sans, fontSize: "clamp(24px, 2.8vw, 30px)", fontWeight: 700, color: "var(--ink)", lineHeight: 1.25, letterSpacing: "-0.02em", margin: "0 0 22px" }}>
            Everyone tells you your network is everything. Nobody tells you how to build one.
          </p>
          <p style={{ ...BODY_TEXT, marginBottom: 16 }}>
            As a student, your network is your roommate, your group chat and whoever you met at the last club meeting. So you open LinkedIn and message strangers with impressive titles, spend fifteen minutes on each one, and hear nothing back. The messages aren't the problem. The people reading them have no reason to care.
          </p>
          <p style={{ ...BODY_TEXT, marginBottom: 16 }}>
            That changes when you're not a stranger. Somewhere there is an alum who was in your fraternity and played on your club team, and that person will read your email, because they were you ten years ago. LinkedIn doesn't know what frat you were in. No search engine knows who played club soccer.
          </p>
          <p style={BODY_TEXT}>
            Offerloop does. It maps the parts of someone's life that never make it onto a resume (clubs, teams, Greek life, research labs, hometowns), matches you with the people you share them with, and writes the email so that shared thread comes first.
          </p>
        </div>
        <Clip
          src={graph}
          poster={graphPoster}
          ratio="900 / 646"
          label="A graph linking Matthew to an alum, Jordan Reyes, through Phi Sig, USC and BCA"
          caption="One match: an alum who shares three things with the student"
        />
      </div>

      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 40 }}>
        <Opener label="How a cold email opens">I'm interested in your company and would love to learn more.</Opener>
        <Opener label="How an Offerloop email opens" strong>
          <span style={{ boxShadow: `inset 0 -0.5em 0 ${ORANGE}33` }}>I'm in Sammy too, and I just finished my season with club soccer.</span>
        </Opener>
      </div>

      <h3 style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.01em", margin: "64px 0 6px" }}>How it works, with one student</h3>
      <p style={{ ...BODY_TEXT, fontSize: 15, color: "var(--muted)", marginBottom: 28 }}>Matthew went from knowing nobody in entertainment to six people worth emailing.</p>

      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 56, alignItems: "start" }}>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column" }}>
          {STEPS.map((s, i) => (
            <li key={s.title} style={{ display: "flex", gap: 18, padding: "16px 0", borderTop: i === 0 ? "none" : "1px solid var(--line)", paddingTop: i === 0 ? 0 : 16 }}>
              <span style={{ fontFamily: FONTS.sans, fontSize: 14, fontWeight: 700, color: ORANGE, fontVariantNumeric: "tabular-nums", minWidth: 20, paddingTop: 3 }}>{i + 1}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: FONTS.sans, fontSize: 16.5, fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>{s.title}</div>
                <p style={{ ...BODY_TEXT, fontSize: 15 }}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <Clip
          src={orgs}
          poster={orgsPoster}
          ratio="760 / 484"
          label="Logos of student organizations partnered with Offerloop"
          caption="Partner orgs. Each one brings its alumni network with it"
        />
      </div>

      <p style={{ ...BODY_TEXT, marginTop: 36, maxWidth: "62ch" }}>
        Jobs and internships come out of it, but that isn't the point. Offerloop builds the network the lucky kids were born with, one real connection at a time.
      </p>
    </div>
  );
}
