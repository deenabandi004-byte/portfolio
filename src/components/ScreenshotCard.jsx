import { useState } from "react";
import { FONTS } from "../styles/tokens.js";

const BASE = { borderRadius: 10, border: "1px solid var(--line)", objectFit: "cover", cursor: "zoom-in" };

export default function ScreenshotCard({ item, onClick, style = {} }) {
  const [hover, setHover] = useState(false);
  const caption = item.caption || item.alt;
  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      {item.step && (
        <div style={{ fontFamily: FONTS.sans, fontSize: 12, fontWeight: 600, color: "var(--faint)", marginBottom: 8 }}>{item.step}</div>
      )}
      <img
        src={item.src}
        alt={item.alt || item.caption || ""}
        onError={() => console.warn("Image not found:", item.src)}
        onClick={() => onClick && onClick(item)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          ...BASE,
          width: "100%",
          aspectRatio: "16/10",
          objectFit: item.fit || "cover",
          objectPosition: item.fit === "contain" ? "center" : "top",
          background: "#fff",
          padding: item.fit === "contain" ? 12 : 0,
          boxSizing: "border-box",
          borderColor: hover ? "var(--line-strong)" : "var(--line)",
          ...style,
        }}
      />
      {caption && (
        <p style={{ fontFamily: FONTS.sans, fontSize: 13, color: "var(--muted)", marginTop: 10, marginBottom: 0, lineHeight: 1.4 }}>{caption}</p>
      )}
    </div>
  );
}
