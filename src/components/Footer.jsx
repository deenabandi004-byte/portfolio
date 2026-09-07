import IconLink from "./IconLink.jsx";
import { LINKS } from "../data/site.js";
import { FONTS } from "../styles/tokens.js";

export default function Footer() {
  return (
    <footer style={{ position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,255,255,0.05)", padding: "56px 40px", textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 28, marginBottom: 18 }}>
        <IconLink href={LINKS.github} icon="github" label="GitHub" />
        <IconLink href={LINKS.linkedin} icon="linkedin" label="LinkedIn" />
        <IconLink href={LINKS.email} icon="mail" label="Email" external={false} />
      </div>
      <div style={{ fontFamily: FONTS.sora, fontSize: 14, color: "rgba(255,255,255,0.28)" }}>
        Nicholas Wittig · {LINKS.emailText}
      </div>
    </footer>
  );
}
