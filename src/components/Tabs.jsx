import { useState } from "react";
import MetricCard from "./MetricCard.jsx";
import ScreenshotCard from "./ScreenshotCard.jsx";
import Lightbox from "./Lightbox.jsx";
import Arrow from "./Arrow.jsx";
import { FONTS } from "../styles/tokens.js";

// Tabbed parts of a project: short copy per tab, "More" for the longer version.
export default function Tabs({ parts, color, metrics }) {
  const [activeId, setActiveId] = useState(parts[0]?.id);
  const [open, setOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  if (!parts || parts.length < 2) return null;
  const tab = parts.find((t) => t.id === activeId) || parts[0];
  const shots = tab.media || [];
  const select = (id) => { setActiveId(id); setOpen(false); };
  const Extra = tab.Extra;

  return (
    <div>
      <div role="tablist" style={{ display: "flex", gap: 6, flexWrap: "wrap", paddingBottom: 14, marginBottom: 36, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        {parts.map((t) => {
          const on = t.id === tab.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => select(t.id)}
              style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 100, fontFamily: FONTS.sora, fontSize: 13, fontWeight: on ? 600 : 500, color: on ? "#fff" : "rgba(255,255,255,0.5)", background: on ? `${color}22` : "transparent", border: `1px solid ${on ? `${color}55` : "transparent"}`, transition: "all 0.2s ease" }}
            >
              {t.label}
              {t.draft && <span style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 100, padding: "1px 6px" }}>Draft</span>}
            </button>
          );
        })}
      </div>

      <div key={tab.id} className="tab-grid" style={{ display: "grid", gridTemplateColumns: shots.length ? "1fr 1.35fr" : "1fr", gap: 56, alignItems: "start", animation: "fadeUp 0.45s cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <div style={{ maxWidth: shots.length ? undefined : 680 }}>
          <p style={{ fontFamily: FONTS.sora, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.9)", lineHeight: 1.45, letterSpacing: "-0.01em", margin: "0 0 22px" }}>{tab.lead}</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: 10 }}>
            {tab.points.map((pt, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontFamily: FONTS.sora, fontSize: 14.5, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, marginTop: 8, flexShrink: 0 }} />
                {pt}
              </li>
            ))}
          </ul>
          {tab.showMetrics && metrics && (
            <div className="project-metrics-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
              {metrics.map((m, i) => (
                <MetricCard key={i} {...m} color={color} size="s" />
              ))}
            </div>
          )}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            {tab.cta && (
              <a href={tab.cta.href} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 18px", borderRadius: 10, background: "#fff", color: "#0A0A0B", fontFamily: FONTS.sora, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                {tab.cta.label} <Arrow dir="upRight" size={14} />
              </a>
            )}
            {tab.more && (
              <button onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{ all: "unset", cursor: "pointer", fontFamily: FONTS.mono, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: color, padding: "10px 0" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>{open ? "Less" : "More"} <Arrow dir={open ? "up" : "down"} size={13} /></span>
              </button>
            )}
          </div>
          {tab.more && open && (
            <p style={{ fontFamily: FONTS.sora, fontSize: 14.5, color: "rgba(255,255,255,0.6)", lineHeight: 1.75, margin: "18px 0 0", paddingLeft: 16, borderLeft: `2px solid ${color}55`, animation: "fadeUp 0.35s ease" }}>{tab.more}</p>
          )}
        </div>

        {shots.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: shots.length > 1 ? "1fr 1fr" : "1fr", gap: 16 }}>
            {shots.map((item, i) => (
              <div key={i} style={{ gridColumn: shots.length > 1 && i === 0 ? "span 2" : undefined }}>
                <ScreenshotCard item={item} projectColor={color} onClick={setLightbox} />
              </div>
            ))}
          </div>
        )}
      </div>
      {Extra && <Extra color={color} />}
      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
    </div>
  );
}
