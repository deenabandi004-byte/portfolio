import { useState } from "react";
import { FONTS } from "../styles/tokens.js";

const BASE = { borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)", objectFit: "cover", cursor: "pointer", transition: "transform 0.2s ease, box-shadow 0.2s ease" };

export default function ScreenshotCard({ item, projectColor, onClick, style = {} }) {
  const [hover, setHover] = useState(false);
  const caption = item.caption || item.alt;
  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      {item.step && (
        <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 8, letterSpacing: "0.05em" }}>{item.step}</div>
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
          objectPosition: "top",
          background: "#fff",
          padding: item.fit === "contain" ? 12 : 0,
          boxSizing: "border-box",
          transform: hover ? "scale(1.02)" : "scale(1)",
          boxShadow: hover ? `0 12px 32px ${projectColor}25` : "0 4px 24px rgba(0,0,0,0.3)",
          ...style,
        }}
      />
      {caption && (
        <p style={{ fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 10, marginBottom: 0, lineHeight: 1.4 }}>{caption}</p>
      )}
    </div>
  );
}
