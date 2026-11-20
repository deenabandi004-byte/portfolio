import { useState } from "react";
import Lightbox from "../Lightbox.jsx";
import { FONTS, MONO_LABEL } from "../../styles/tokens.js";
import people from "../../assets/projects/offerloop/app/01-people.jpg";
import apply from "../../assets/projects/offerloop/app/02-swipe-apply.jpg";
import inbox from "../../assets/projects/offerloop/app/03-gmail.jpg";
import scout from "../../assets/projects/offerloop/app/05-voice.jpg";
import prepare from "../../assets/projects/offerloop/app/06-prepare.jpg";
import track from "../../assets/projects/offerloop/app/07-track.jpg";
import swipe from "../../assets/projects/offerloop/swipe-to-email.mp4";
import swipePoster from "../../assets/projects/offerloop/swipe-to-email-poster.jpg";

// The six screenshots from the App Store listing, at their real phone shape.
const SHOTS = [
  { label: "People", src: people, alt: "Swipe right on a person. It emails them." },
  { label: "Apply", src: apply, alt: "Flip to Apply. Swipe right. It applies." },
  { label: "Inbox", src: inbox, alt: "Every reply, one inbox." },
  { label: "Scout", src: scout, alt: "Meet Scout, your job search agent." },
  { label: "Prepare", src: prepare, alt: "Walk in already prepped." },
  { label: "Track", src: track, alt: "Everything, tracked in one place." },
];

export default function AppStoreShots() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <div style={{ marginTop: 44 }}>
      <h3 style={{ ...MONO_LABEL, margin: "0 0 14px" }}>One swipe to a drafted email</h3>
      {/* A screen recording of the iOS app; the phone frame is part of the clip. */}
      <figure style={{ margin: "0 0 44px", maxWidth: 260 }}>
        <video
          src={swipe}
          poster={swipePoster}
          autoPlay
          loop
          muted
          playsInline
          controls
          aria-label="Swiping right on a contact in the Offerloop iOS app, then opening the drafted email in Gmail"
          style={{ width: "100%", aspectRatio: "366 / 756", display: "block" }}
        />
        <figcaption style={{ fontFamily: FONTS.sans, fontSize: 12, color: "var(--muted)", marginTop: 8, textAlign: "center" }}>Swipe right, and the email is waiting in Gmail</figcaption>
      </figure>
      <h3 style={{ ...MONO_LABEL, margin: "0 0 14px" }}>On the App Store</h3>
      <div className="appstore-strip" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14 }}>
        {SHOTS.map((shot) => (
          <figure key={shot.label} style={{ margin: 0, minWidth: 0 }}>
            <img
              src={shot.src}
              alt={shot.alt}
              title={shot.alt}
              loading="lazy"
              onClick={() => setLightbox(shot)}
              style={{ width: "100%", aspectRatio: "640 / 1385", objectFit: "cover", display: "block", borderRadius: 10, border: "1px solid var(--line)", background: "var(--surface)", cursor: "zoom-in" }}
            />
            <figcaption style={{ fontFamily: FONTS.sans, fontSize: 12, color: "var(--muted)", marginTop: 8, textAlign: "center" }}>{shot.label}</figcaption>
          </figure>
        ))}
      </div>
      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
    </div>
  );
}
