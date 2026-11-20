import { Link } from "react-router-dom";
import { CONTAINER, FONTS } from "../styles/tokens.js";

export default function NotFound() {
  return (
    <section style={{ ...CONTAINER, padding: "120px 32px 120px", textAlign: "center" }}>
      <h1 style={{ fontFamily: FONTS.sans, fontSize: 40, fontWeight: 800, margin: "0 0 12px", letterSpacing: "-0.03em" }}>Nothing here.</h1>
      <Link to="/" className="text-link" style={{ fontFamily: FONTS.sans, fontSize: 15 }}>Back to projects</Link>
    </section>
  );
}
