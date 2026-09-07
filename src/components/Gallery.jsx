import { useState } from "react";
import ScreenshotCard from "./ScreenshotCard.jsx";
import Lightbox from "./Lightbox.jsx";
import { FONTS } from "../styles/tokens.js";

function VideoTile({ item }) {
  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)", aspectRatio: "16/10", background: "rgba(255,255,255,0.02)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <video controls playsInline muted loop autoPlay poster={item.poster} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}>
          {item.src && <source src={item.src} type={item.src.endsWith(".webm") ? 'video/webm; codecs="vp9"' : "video/mp4"} />}
          {item.mp4 && <source src={item.mp4} type='video/mp4; codecs="hvc1"' />}
        </video>
      </div>
      {item.caption && <p style={{ fontFamily: FONTS.mono, fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 10, marginBottom: 0, lineHeight: 1.4 }}>{item.caption}</p>}
    </div>
  );
}

export default function Gallery({ items, color }) {
  const [lightbox, setLightbox] = useState(null);
  if (!items || items.length === 0) {
    return (
      <div style={{ border: "1px dashed rgba(255,255,255,0.12)", borderRadius: 14, padding: "40px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 22, marginBottom: 8 }}>📷</div>
        <p style={{ fontFamily: FONTS.sora, fontSize: 13, color: "rgba(255,255,255,0.35)", margin: 0 }}>Photos and video coming</p>
      </div>
    );
  }
  return (
    <div>
      <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        {items.map((item, i) =>
          item.type === "video" ? (
            <VideoTile key={i} item={item} />
          ) : (
            <ScreenshotCard key={i} item={item} projectColor={color} onClick={setLightbox} />
          )
        )}
      </div>
      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt || lightbox.caption} onClose={() => setLightbox(null)} />}
    </div>
  );
}
