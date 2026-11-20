import Reveal from "../components/Reveal.jsx";
import GroupHeader from "../components/GroupHeader.jsx";
import ProjectFeature from "../components/ProjectFeature.jsx";
import { GROUPS } from "../data/site.js";
import { PROJECTS } from "../data/projects/index.js";
import { FONTS, CONTAINER } from "../styles/tokens.js";

// Each group with its projects and its offset in the overall order, so the
// left/right alternation continues across group boundaries.
const GROUPED = GROUPS.reduce((acc, g) => {
  const items = PROJECTS.filter((p) => p.group === g.id);
  const start = acc.length ? acc[acc.length - 1].start + acc[acc.length - 1].items.length : 0;
  acc.push({ ...g, items, start });
  return acc;
}, []);

// The long view: every project with its pitch, numbers and a screenshot.
export default function Projects() {
  const groups = GROUPED;
  return (
    <div style={{ ...CONTAINER, padding: "72px 32px 80px" }}>
      <h1 style={{ fontFamily: FONTS.sans, fontSize: "clamp(40px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, margin: "0 0 16px" }}>Projects</h1>
      <p style={{ fontFamily: FONTS.sans, fontSize: 18, color: "var(--muted)", lineHeight: 1.6, maxWidth: "58ch", margin: "0 0 56px" }}>
        The products people use, the tools that market them, and the systems that serve customers. Open any one for the parts, the numbers, the decisions and the screens.
      </p>
      {groups.map((g) => (
        <section key={g.id} style={{ marginBottom: 48 }}>
          <Reveal><GroupHeader title={g.title} blurb={g.blurb} /></Reveal>
          {g.items.map((p, i) => (
            <Reveal key={p.id}>
              <div style={{ borderTop: i === 0 ? "none" : "1px solid var(--line)" }}>
                <ProjectFeature project={p} flip={(g.start + i) % 2 === 1} />
              </div>
            </Reveal>
          ))}
        </section>
      ))}
    </div>
  );
}
