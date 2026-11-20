import AwardText from "./AwardText.jsx";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Logo from "./Logo.jsx";
import Arrow from "./Arrow.jsx";
import BrandMark from "./BrandMark.jsx";
import Platforms from "./Platforms.jsx";
import CoverMedia from "./CoverMedia.jsx";
import { coverItemOf } from "../data/projects/index.js";
import { FONTS } from "../styles/tokens.js";

// Screenshot on top, then title, role, one line. Whole card is a link.
const MotionImg = motion.img;

export default function ProjectCard({ project }) {
  const cover = coverItemOf(project);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const contain = cover?.fit === "contain";
  return (
    // The card is one big link, so the GitHub link sits after it, not inside it.
    <div>
    <Link to={`/${project.id}`} className="project-card" ref={ref}>
      {cover && (
      <div className="project-card-cover" style={{ aspectRatio: "16 / 10", borderRadius: 10, overflow: "hidden", border: "1px solid var(--line)", background: contain ? "#fff" : "var(--surface)", padding: contain ? 10 : 0, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
        {cover?.Component || cover?.video ? (
          <CoverMedia cover={cover} />
        ) : cover ? (
          <MotionImg src={cover.src} alt="" loading="lazy" style={{ width: "100%", height: contain ? "100%" : "112%", objectFit: cover.fit, objectPosition: contain ? "center" : "top", display: "block", y: reduce || contain ? 0 : y }} />
        ) : null}
      </div>
      )}
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
        <h3 className="project-card-title" style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 700, letterSpacing: "-0.01em", margin: 0, color: "var(--ink)" }}>{project.title}</h3>
        <span style={{ fontFamily: FONTS.sans, fontSize: 13, color: "var(--faint)", whiteSpace: "nowrap" }}>{project.status}</span>
      </div>
      <p style={{ fontFamily: FONTS.sans, fontSize: 14, color: "var(--muted)", margin: "4px 0 0" }}>{project.role}</p>
      {project.award && (
        <p style={{ fontFamily: FONTS.sans, fontSize: 13, fontWeight: 600, color: "var(--cardinal)", margin: "8px 0 0" }}><AwardText text={project.award} /></p>
      )}
      <p style={{ fontFamily: FONTS.sans, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55, margin: "10px 0 14px" }}>{project.oneLiner}</p>
      <Platforms keys={project.platforms} />
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 14, fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--cardinal)" }}>Open project <Arrow dir="right" size={14} /></span>
    </Link>
    {project.links.repo && (
      <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="text-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, marginTop: 10, fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--ink-2)" }}>
        <BrandMark name="github" size={15} /> GitHub <Arrow dir="upRight" size={13} />
      </a>
    )}
    {/* A private repo would be a "not found" page for a visitor, so it is a label, not a link. */}
    {!project.links.repo && project.links.repoPrivate && (
      <span style={{ ...{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: FONTS.sans, fontSize: 14, fontWeight: 500, color: "var(--muted)" }, marginTop: 10 }}>
        <BrandMark name="github" size={15} /> GitHub · private repo
      </span>
    )}
    </div>
  );
}
