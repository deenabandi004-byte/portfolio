import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Arrow from "../components/Arrow.jsx";
import Logo from "../components/Logo.jsx";
import { EDUCATION, EXPERIENCE, RESUME_PROJECTS, SKILLS, RESUME_PDF } from "../data/resume.js";
import { LINKS } from "../data/site.js";
import { FONTS, CONTAINER, BUTTON_PRIMARY, BUTTON_GHOST } from "../styles/tokens.js";

// Same section shell as the project pages, so this page reads as part of the set.
function Section({ label, children }) {
  return (
    <div style={{ marginTop: 56, paddingTop: 28, borderTop: "1px solid var(--line)" }}>
      <h2 style={{ fontFamily: FONTS.sans, fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em", margin: "0 0 22px" }}>{label}</h2>
      {children}
    </div>
  );
}

// A pair on one line, stacking on narrow screens rather than squeezing.
function Line({ left, right, size, weight, colour }) {
  return (
    <div className="resume-line" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20 }}>
      <span style={{ fontFamily: FONTS.sans, fontSize: size, fontWeight: weight, color: colour, letterSpacing: weight >= 700 ? "-0.01em" : "0", minWidth: 0 }}>{left}</span>
      {right && (
        <span className="resume-right" style={{ fontFamily: FONTS.sans, fontSize: 14, color: "var(--muted)", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>{right}</span>
      )}
    </div>
  );
}

// Company and dates, then role and location, then bullets. The same shape every
// time; `anchor` gives Work Experience its extra weight.
function Entry({ title, dates, role, place, bullets = [], meta = [], to, mark, anchor = false, last = false }) {
  return (
    <article style={{ paddingBottom: last ? 0 : anchor ? 28 : 20, marginBottom: last ? 0 : anchor ? 28 : 20, borderBottom: last ? "none" : "1px solid var(--line)" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        {mark && <Logo project={mark} size={44} radius={10} />}
        <div style={{ flex: 1, minWidth: 0 }}>
          <Line left={title} right={dates} size={anchor ? 19 : 17} weight={700} colour="var(--ink)" />
          {(role || place) && (
            <div style={{ marginTop: 4 }}>
              <Line left={role} right={place} size={15.5} weight={400} colour="var(--ink-2)" />
            </div>
          )}
        </div>
      </div>
      {bullets.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "flex", flexDirection: "column", gap: 10 }}>
          {bullets.map((b, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontFamily: FONTS.sans, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.65 }}>
              <span aria-hidden="true" style={{ width: 14, height: 1, background: "var(--line-strong)", marginTop: 12, flexShrink: 0 }} />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {meta.length > 0 && (
        <dl className="resume-meta" style={{ margin: "16px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 14px" }}>
          {meta.map((m) => (
            <div key={m.label} style={{ display: "contents" }}>
              <dt style={{ fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{m.label}</dt>
              <dd style={{ fontFamily: FONTS.sans, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55, margin: 0 }}>{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {to && (
        <Link to={to} style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 14, fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--cardinal)", textDecoration: "none" }}>
          View project <Arrow dir="right" size={13} />
        </Link>
      )}
    </article>
  );
}

export default function Resume() {
  return (
    <section style={{ ...CONTAINER, padding: "72px 32px 80px" }}>
      <Reveal>
        <h1 style={{ fontFamily: FONTS.sans, fontSize: "clamp(36px, 4.5vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, margin: 0 }}>Resume</h1>
        <p style={{ fontFamily: FONTS.sans, fontSize: 16, color: "var(--muted)", margin: "12px 0 0" }}>
          Nicholas Wittig · Los Angeles, CA ·{" "}
          <a href={LINKS.email} style={{ color: "var(--muted)", textDecoration: "underline" }}>{LINKS.emailText}</a>
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
          {/* `download` keeps this a download rather than an inline preview */}
          <a href={RESUME_PDF} download className="btn-primary" style={BUTTON_PRIMARY}>Download PDF</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={BUTTON_GHOST}>
            LinkedIn <Arrow dir="upRight" size={14} />
          </a>
        </div>
      </Reveal>

      <Section label="Education">
        <Entry
          title={EDUCATION.school}
          dates={EDUCATION.dates}
          role={`${EDUCATION.degree} | GPA: ${EDUCATION.gpa}`}
          place={EDUCATION.place}
          meta={EDUCATION.meta}
          last
        />
      </Section>

      <Section label="Work Experience">
        {EXPERIENCE.map((job, i) => (
          <Entry
            key={job.company}
            title={job.company}
            dates={job.dates}
            role={job.role}
            place={job.place}
            bullets={job.bullets}
            to={job.to}
            mark={{ title: job.company, logo: job.logo, logoFit: job.logoFit, logoBg: job.logoBg }}
            anchor
            last={i === EXPERIENCE.length - 1}
          />
        ))}
      </Section>

      <Section label="Projects">
        {RESUME_PROJECTS.map((p, i) => (
          <Entry key={p.name} title={p.name} dates={p.dates} role={p.kind} bullets={p.bullets} to={p.to} last={i === RESUME_PROJECTS.length - 1} />
        ))}
      </Section>

      <Section label="Skills">
        {SKILLS.map((group) => (
          <div key={group.label} className="resume-line" style={{ display: "flex", gap: 20, alignItems: "baseline" }}>
            <span style={{ fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--ink)", width: 96, flexShrink: 0 }}>{group.label}</span>
            <p style={{ fontFamily: FONTS.sans, fontSize: 15.5, color: "var(--ink-2)", lineHeight: 1.7, margin: 0 }}>{group.items.join(", ")}</p>
          </div>
        ))}
      </Section>
    </section>
  );
}
