import { Link, NavLink } from "react-router-dom";
import IconLink from "./IconLink.jsx";
import ScrollProgress from "./ScrollProgress.jsx";
import { LINKS } from "../data/site.js";
import { FONTS } from "../styles/tokens.js";

const link = { fontFamily: FONTS.sans, fontSize: 15, fontWeight: 500, textDecoration: "none" };

// Navy bar, always visible, in the Adrian Hiotis manner.
export default function Nav() {
  return (
    <nav className="site-nav" style={{ position: "sticky", top: 0, zIndex: 100, height: 64, padding: "0 40px", background: "var(--navy)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
      <Link to="/" style={{ fontFamily: FONTS.sans, fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", color: "#fff", textDecoration: "none" }}>Nicholas Wittig</Link>
      <div className="nav-center" style={{ display: "flex", gap: 28, alignItems: "center" }}>
        <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} style={link}>Home</NavLink>
        <NavLink to="/projects" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} style={link}>Projects</NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} style={link}>About</NavLink>
        <NavLink to={LINKS.resume} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} style={link}>Resume</NavLink>
      </div>
      <div className="nav-links" style={{ display: "flex", gap: 20, alignItems: "center" }}>
        <IconLink href={LINKS.github} icon="github" label="GitHub" size="m" onNavy />
        <IconLink href={LINKS.linkedin} icon="linkedin" label="LinkedIn" size="m" onNavy />
        <IconLink href={LINKS.email} icon="mail" label={LINKS.emailText} external={false} size="m" onNavy />
      </div>
      <ScrollProgress />
    </nav>
  );
}
