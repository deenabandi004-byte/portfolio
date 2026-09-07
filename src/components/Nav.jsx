import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import IconLink from "./IconLink.jsx";
import { LINKS } from "../data/site.js";
import { FONTS } from "../styles/tokens.js";

const linkStyle = (active) => ({
  fontFamily: FONTS.sora, fontSize: 16, fontWeight: 500, textDecoration: "none",
  color: active ? "#fff" : "rgba(255,255,255,0.55)", transition: "color 0.2s ease", letterSpacing: "-0.01em",
});

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="site-nav"
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "20px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16,
        background: scrolled ? "rgba(10,10,11,0.75)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <Link to="/" style={{ fontFamily: FONTS.sora, fontSize: 20, fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", textDecoration: "none" }}>NW</Link>

      <div className="nav-center" style={{ display: "flex", gap: 30, alignItems: "center" }}>
        <Link to="/#projects" style={linkStyle(false)}>Projects</Link>
        <NavLink to="/about" style={({ isActive }) => linkStyle(isActive)}>About</NavLink>
        <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" style={linkStyle(false)}>Resume</a>
      </div>

      <div className="nav-links" style={{ display: "flex", gap: 24, alignItems: "center" }}>
        <IconLink href={LINKS.github} icon="github" label="GitHub" size="m" />
        <IconLink href={LINKS.linkedin} icon="linkedin" label="LinkedIn" size="m" />
        <IconLink href={LINKS.email} icon="mail" label={LINKS.emailText} external={false} size="m" />
      </div>
    </nav>
  );
}
