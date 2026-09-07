import { Link } from "react-router-dom";
import { CONTAINER, FONTS } from "../styles/tokens.js";

export default function NotFound() {
  return (
    <section style={{ ...CONTAINER, padding: "180px 32px 120px", textAlign: "center" }}>
      <h1 style={{ fontFamily: FONTS.sora, fontSize: 40, fontWeight: 800, margin: "0 0 12px", letterSpacing: "-0.03em" }}>Nothing here.</h1>
      <Link to="/" style={{ color: "rgba(255,255,255,0.6)", fontFamily: FONTS.mono, fontSize: 12, letterSpacing: "0.06em" }}>Back to projects</Link>
    </section>
  );
}
