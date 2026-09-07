import { useState } from "react";
import { FONTS } from "../styles/tokens.js";

export default function MetricCard({ label, value, color, size = "m", style = {}, subtitle, children }) {
  const [hover, setHover] = useState(false);
  const isBig = size === "l";
  const isSmall = size === "s";
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hover ? `${color}40` : "rgba(255,255,255,0.06)"}`,
        borderRadius: isBig ? 20 : 14,
        padding: isBig ? "28px 24px" : isSmall ? "14px 12px" : "22px 18px",
        textAlign: "center",
        backdropFilter: "blur(12px)",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        transform: hover ? "scale(1.02)" : "scale(1)",
        boxShadow: hover ? `0 0 40px ${color}15` : "none",
        ...style,
      }}
    >
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: 1, background: `linear-gradient(90deg, transparent, ${color}44, transparent)` }} />
      <div style={{ fontFamily: FONTS.mono, fontSize: isBig ? 36 : isSmall ? 20 : 28, fontWeight: 700, color: color, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
        {children ?? value}
      </div>
      <div style={{ fontFamily: FONTS.sora, fontSize: isSmall ? 10 : 11, color: "rgba(255,255,255,0.4)", marginTop: isSmall ? 4 : 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>
        {label}
      </div>
      {subtitle && (
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 6, letterSpacing: "0.02em" }}>{subtitle}</div>
      )}
    </div>
  );
}
