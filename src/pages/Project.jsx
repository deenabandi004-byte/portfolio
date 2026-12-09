import { motion, useReducedMotion } from "motion/react";
import AwardText from "../components/AwardText.jsx";
import { statsOf } from "../data/projects/index.js";
import BrandMark from "../components/BrandMark.jsx";
import { PlatformTiles } from "../components/Platforms.jsx";
import Tabs from "../components/Tabs.jsx";
import Gallery from "../components/Gallery.jsx";
import TechPill from "../components/TechPill.jsx";
import Arrow from "../components/Arrow.jsx";

const MotionDiv = motion.div;
const OUT = [0.22, 1, 0.36, 1];

// Rises in as it scrolls into view.
function Rise({ children, delay = 0, className }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <MotionDiv className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.7, delay, ease: OUT }}>
      {children}
    </MotionDiv>
  );
}

// A section's name, in the project's colour.
const Heading = ({ children }) => <h3 className="body-heading">{children}</h3>;

// The numbers, large and in the project's colour, each over its label.
function Stats({ stats }) {
  const reduce = useReducedMotion();
  return (
    <dl className={`body-stats${stats.length === 4 ? " four" : ""}`}>
      {stats.map((stat, i) => (
        <MotionDiv key={stat.label} initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + 0.12 * i, duration: 0.7 }}>
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </MotionDiv>
      ))}
    </dl>
  );
}

/**
 * Everything about a project below its hero (arc/Sheet.jsx): the headline and
 * what it is, what it ships as, the numbers, then the sections, and the links
 * at the end.
 */
export default function ProjectBody({ project }) {
  const HeaderExtra = project.HeaderExtra;
  const Story = project.Story;
  const stats = statsOf(project);
  const details = project.details;
  const hasParts = project.parts && project.parts.length >= 2;
  const links = [
    project.links.live && { href: project.links.live, label: "Visit the site" },
    project.links.appStore && { href: project.links.appStore, label: "View on the App Store", mark: "apple" },
    project.links.chromeStore && { href: project.links.chromeStore, label: "Chrome Web Store", mark: "chrome" },
    project.links.repo && { href: project.links.repo, label: "Source on GitHub", mark: "github" },
  ].filter(Boolean);

  return (
    <article className="body">
      <Rise delay={0.3}>
        <h2 className="body-headline">{project.headline}</h2>
        <p className="body-intro">{project.oneLiner}</p>
      </Rise>

      <p className="body-status">
        Status: {project.status} · {project.role}{project.started && <>, since {project.started}</>}
        {project.award && <> · <AwardText text={project.award} /></>}
      </p>

      <PlatformTiles keys={project.platforms} />

      {stats.length > 0 && <Stats stats={stats} />}
      {project.outcomes?.summary && <Rise><p className="body-summary">{project.outcomes.summary}</p></Rise>}

      {HeaderExtra && <Rise className="body-extra"><HeaderExtra color={project.color} /></Rise>}

      {Story && (
        <>
          <Heading>{project.storyLabel || "What it does"}</Heading>
          <div className="body-block"><Story /></div>
        </>
      )}

      {hasParts && (
        <>
          <Heading>{project.partsLabel || "Parts"}</Heading>
          <div className="body-block"><Tabs parts={project.parts} color={project.color} metrics={stats} /></div>
        </>
      )}

      {details && (
        <>
          <div className="body-pairs">
            <Rise>
              <div className="body-pair">
                <h3>The problem</h3>
                <p>{details.problem}</p>
              </div>
            </Rise>
            <Rise delay={0.08}>
              <div className="body-pair">
                <h3>How it works</h3>
                <p>{details.how}</p>
              </div>
            </Rise>
          </div>

          {details.decisions?.length > 0 && (
            <>
              <Heading>Key decisions</Heading>
              <ol className="body-steps">
                {details.decisions.map((decision, i) => (
                  <li key={i}>
                    <Rise delay={0.06 * i}>
                      <span>{i + 1}</span>
                      <p>{decision}</p>
                    </Rise>
                  </li>
                ))}
              </ol>
            </>
          )}

          {details.stack?.length > 0 && (
            <>
              <Heading>Built with</Heading>
              <div className="body-block">{details.stack.map((name) => <TechPill key={name} name={name} />)}</div>
            </>
          )}
        </>
      )}

      {project.gallery?.length > 0 && (
        <>
          <Heading>Gallery</Heading>
          <div className="body-block"><Gallery items={project.gallery} /></div>
        </>
      )}

      {(links.length > 0 || project.links.repoPrivate) && (
        <div className="body-links">
          {links.map((link, i) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "pill-solid" : "pill-line"}>
              {link.mark ? <BrandMark name={link.mark} size={16} /> : null}
              {link.label} <Arrow dir="upRight" size={14} stroke={2.25} />
            </a>
          ))}
          {!project.links.repo && project.links.repoPrivate && (
            <span className="body-private"><BrandMark name="github" size={16} /> GitHub · private repo</span>
          )}
        </div>
      )}

      {project.draft && <p className="body-note">This page is a placeholder. Outcomes, details and media are still to come.</p>}
    </article>
  );
}
