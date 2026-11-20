import { useState } from "react";
import ScreenshotCard from "./ScreenshotCard.jsx";
import Lightbox from "./Lightbox.jsx";
import { FONTS } from "../styles/tokens.js";

function VideoTile({ item }) {
  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid var(--line)", aspectRatio: "16/10", background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <video controls playsInline muted={item.autoPlay !== false} loop={item.loop !== false} autoPlay={item.autoPlay !== false} preload={item.autoPlay === false ? "none" : undefined} poster={item.poster} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}>
          {item.src && <source src={item.src} type={item.src.endsWith(".webm") ? 'video/webm; codecs="vp9"' : "video/mp4"} />}
          {item.mp4 && <source src={item.mp4} type='video/mp4; codecs="hvc1"' />}
        </video>
      </div>
      {item.caption && <p style={{ fontFamily: FONTS.sans, fontSize: 13, color: "var(--muted)", marginTop: 10, marginBottom: 0, lineHeight: 1.4 }}>{item.caption}</p>}
    </div>
  );
}

export default function Gallery({ items }) {
  const [lightbox, setLightbox] = useState(null);
  if (!items || items.length === 0) {
    return (
      <div style={{ border: "1px dashed var(--line-strong)", borderRadius: 14, padding: "40px 24px", textAlign: "center" }}>
        <p style={{ fontFamily: FONTS.sans, fontSize: 13, color: "var(--faint)", margin: 0 }}>Photos and video coming</p>
      </div>
    );
  }
  return (
    <div>
      <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        {items.map((item, i) =>
          item.type === "video" ? (
            // Keyed by file: a reused <video> keeps playing its old file when only its <source> changes.
            <VideoTile key={item.src} item={item} />
          ) : (
            <ScreenshotCard key={i} item={item} onClick={setLightbox} />
          )
        )}
      </div>
      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt || lightbox.caption} onClose={() => setLightbox(null)} />}
    </div>
  );
}
