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
      <div role="tablist" style={{ display: "flex", gap: 6, flexWrap: "wrap", paddingBottom: 14, marginBottom: 36, borderBottom: "1px solid var(--line)" }}>
        {parts.map((t) => {
          const on = t.id === tab.id;
          return (
            <button
              key={t.id}
              role="tab"
              className="tab-chip"
              aria-selected={on}
              onClick={() => select(t.id)}
              style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 8, fontFamily: FONTS.sans, fontSize: 13.5, fontWeight: 500, color: on ? "#fff" : "var(--ink-2)", background: on ? "var(--ink)" : "var(--surface)", border: "1px solid transparent", transition: "all 0.2s ease" }}
            >
              {t.label}
              {t.draft && <span style={{ fontFamily: FONTS.sans, fontSize: 11, color: "var(--faint)" }}>(draft)</span>}
            </button>
          );
        })}
      </div>

      <div key={tab.id} className="tab-grid" style={{ display: "grid", gridTemplateColumns: shots.length ? "1fr 1.35fr" : "1fr", gap: 56, alignItems: "start", animation: "fadeUp 0.45s cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <div style={{ maxWidth: shots.length ? undefined : 680 }}>
          <p style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 600, color: "var(--ink)", lineHeight: 1.45, letterSpacing: "-0.01em", margin: "0 0 22px" }}>{tab.lead}</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: 10 }}>
            {tab.points.map((pt, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontFamily: FONTS.sans, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.6 }}>
                <span aria-hidden="true" style={{ width: 14, height: 1, background: "var(--line-strong)", marginTop: 12, flexShrink: 0 }} />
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
              <a href={tab.cta.href} target="_blank" rel="noopener noreferrer" className="tab-cta" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 18px", borderRadius: 10, background: "var(--cardinal)", color: "#fff", fontFamily: FONTS.sans, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                {tab.cta.label} <Arrow dir="upRight" size={14} />
              </a>
            )}
            {tab.more && (
              <button onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{ all: "unset", cursor: "pointer", fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--cardinal)", padding: "10px 0" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>{open ? "Less" : "More"} <Arrow dir={open ? "up" : "down"} size={13} /></span>
              </button>
            )}
          </div>
          {tab.more && open && (
            <p style={{ fontFamily: FONTS.sans, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.75, margin: "18px 0 0", paddingLeft: 16, borderLeft: "1px solid var(--line-strong)", animation: "fadeUp 0.35s ease" }}>{tab.more}</p>
          )}
        </div>

        {shots.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: shots.length > 1 ? "1fr 1fr" : "1fr", gap: 16 }}>
            {shots.map((item, i) => (
              <div key={i} style={{ gridColumn: (shots.length > 1 && i === 0) || shots.length === 2 ? "span 2" : undefined }}>
                {item.type === "video" ? (
                  <figure style={{ margin: 0 }}>
                    <video src={item.src} poster={item.poster} controls playsInline preload="none" autoPlay={item.autoPlay} muted={item.autoPlay} loop={item.autoPlay} aria-label={item.alt} style={{ width: "100%", aspectRatio: item.ratio || "16 / 9", display: "block", borderRadius: 10, border: "1px solid var(--line)", background: "#000", boxSizing: "border-box" }} />
                    {item.caption && <figcaption style={{ fontFamily: FONTS.sans, fontSize: 13, color: "var(--muted)", marginTop: 10, lineHeight: 1.4 }}>{item.caption}</figcaption>}
                  </figure>
                ) : (
                  <ScreenshotCard item={item} projectColor={color} onClick={setLightbox} />
                )}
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
