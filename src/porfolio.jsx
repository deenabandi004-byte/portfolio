import { useState, useEffect, useRef } from "react";

// Asset imports — add any new images here; missing paths will log a warning when used
import headshotImg from "./assets/headshot.png";
import offerloopLogo from "./assets/offerlooplogo.png";
import chromeextensionImg from "./assets/chromeextension.png";
import findpeoplepromptImg from "./assets/findpeopleprompt.png";
import spreadsheetoloopImg from "./assets/spreadsheetoloop.png";
import emailscreenshotImg from "./assets/emailscreenshot.png";
import revlerLogoImg from "./assets/Revler Logo.jpg";
import revlerimageImg from "./assets/revlerimage.png";
import revlerinterfaceImg from "./assets/revlerinterface.jpg";
import revleratconcertImg from "./assets/revleratconcert.png";
import watershedImg from "./assets/watershed.jpeg";
import claudecodeImg from "./assets/claudecode.png";
import maindashboardImg from "./assets/maindashboard.png";
import systemmapImg from "./assets/Systemmap.png";
import telegramagentgroupchatImg from "./assets/telegramagentgroupchat.png";
import offerloopTikTokImg from "./assets/OfferloopTikTok.png";

const PROJECTS = [
  {
    id: "offerloop",
    title: "Offerloop",
    tagline: "AI-powered networking platform for college students that automates contact discovery, personalized email outreach, and career preparation",
    role: "Co-Founder & CEO",
    period: "Aug 2025 – Present",
    color: "#4F8EF7",
    logoImage: offerloopLogo,
    metrics: [
      { label: "Active Users", value: "840" },
      { label: "Paying Users", value: "213" },
      { label: "MRR", value: "$4,500" },
      { label: "Free → Paid", value: "20%" },
    ],
    problem:
      "College students waste hours manually searching for industry contacts, writing cold emails from scratch, and tracking who they've reached out to. The networking process is fragmented across LinkedIn, spreadsheets, and email — with no unified workflow.",
    solution:
      "Built an AI-powered platform that automates the entire outreach loop: find contacts → AI-generated personalized emails → Gmail draft integration → track outreach. Users go from search to sent in under 2 minutes.",
    process: [
      "Identified the core pain point through 50+ customer discovery interviews during the UC Berkeley LAUNCH Accelerator",
      "Shipped 100+ product iterations in Agile sprints, using user feedback and analytics to prioritize features",
      "Designed agentic AI workflows orchestrating multi-source data retrieval across 100B+ data fields",
      "Built the Chrome extension from scratch and published to the Chrome Web Store after navigating multiple Manifest V3 compliance reviews",
      "Developed tiered pricing & packaging strategy (Free / Pro / Elite) that drove 20% free-to-paid conversion",
    ],
    tech: ["React", "TypeScript", "Python Flask", "Firebase", "People Data Labs API", "OpenAI", "Stripe", "Chrome Extension (Chrome Web Store)"],
    screenshots: [
      { src: chromeextensionImg, alt: "Chrome Extension — LinkedIn overlay for instant contact discovery", caption: "Chrome Extension — LinkedIn overlay for instant contact discovery", step: "01" },
      { src: findpeoplepromptImg, alt: "Natural language search", caption: "Natural language search — find contacts by role, company, and school", step: "02" },
      { src: spreadsheetoloopImg, alt: "Contact results", caption: "Contact results — exported and ready for outreach", step: "03" },
      { src: emailscreenshotImg, alt: "AI-generated emails in Gmail", caption: "AI-generated personalized emails drafted directly in Gmail", step: "04" },
    ],
  },
  {
    id: "multiagent",
    title: "Marketing System",
    tagline: "16-agent AI marketing system built to automate growth across every channel",
    role: "Architect & Builder",
    period: "2025 – Present",
    color: "#10B981",
    logoImage: claudecodeImg,
    metrics: [
      { label: "WEBSITE VIEWS", value: "10K+" },
      { label: "SIGN-UPS", value: "3,000+" },
      { label: "ACTIVE USERS", value: "840" },
      { label: "AUTONOMOUS AGENTS", value: "16" },
    ],
    problem:
      "As a 3-person founding team, we couldn't afford to hire a marketing team. Scaling required consistent, multi-channel content creation and distribution — across Reddit, Quora, SEO, Email, Instagram, LinkedIn, TikTok, X/Twitter, and more.",
    solution:
      "Built a 16-agent AI marketing system where an Orchestrator agent coordinates 15 specialized sub-agents — each with its own skill files defining strategy, tone, and channel-specific playbooks. The system doesn't just plan content — it executes. In total it drove over 10,000 website views, converting to 3,000+ sign-ups and 840 active users. The Reddit agent wrote and posted over 3,200 threads for organic reach. Agent-generated TikTok content drove 72.5K+ views. Deployed an AI agent (Alfredo) on Telegram for real-time marketing coordination with co-founders. This isn't a dashboard — it's an operational system the founding team uses daily.",
    process: [
      "Mapped the full marketing workflow and identified every manual, repeatable task",
      "Built 16 specialized agents — each with skill files defining strategy, tone, and channel playbooks",
      "Designed handoff protocols between agents for reliable output at scale",
      "Built Next.js 14 dashboard with Anthropic Claude API, Firebase Firestore, and Telegram bot integration",
      "Reduced ~40 hours/week of manual marketing work to near-zero human intervention",
    ],
    tech: ["Next.js 14", "Anthropic Claude API", "Firebase Firestore", "Telegram Bot"],
    screenshots: [
      { src: systemmapImg, alt: "16-agent architecture", caption: "Architecture — 16 agents organized by tier and channel", step: "01" },
      { src: maindashboardImg, alt: "Live dashboard", caption: "Live dashboard — agent status, metrics, and activity feed", step: "02" },
      { src: telegramagentgroupchatImg, alt: "Telegram Alfredo", caption: "Telegram bot (Alfredo) — real-time agent coordination with co-founders", step: "03" },
      { src: offerloopTikTokImg, alt: "TikTok analytics", caption: "TikTok analytics — 72.5K views from agent-generated content", step: "04", accent: true },
    ],
  },
  {
    id: "revler",
    title: "Revler",
    tagline: "Tinder for live events",
    role: "Builder",
    period: "2025",
    color: "#F43F5E",
    logoImage: revlerLogoImg,
    heroImage: revlerimageImg,
    metrics: [
      { label: "Downloads (festival season)", value: "1,000+" },
      { label: "Connections at events", value: "74" },
      { label: "Partner", value: "Watershed" },
      { label: "LIFECYCLE", value: "Full Lifecycle", subtitle: "Ship → Validate → Sunset" },
    ],
    problem:
      "At large concerts and festivals, you're surrounded by thousands of people with shared interests — but there's no good way to connect with someone nearby in the moment. Existing social and dating apps aren't designed for live, ephemeral, high-energy environments where you have a few hours, not days.",
    solution:
      "Revler was a social discovery app purpose-built for live music events. Users could find and connect with other festival-goers nearby using geolocation-based matching — swipe, match, and meet, all optimized for the fast-paced festival context.",
    traction:
      "Published Revler to the Apple App Store and partnered with Watershed Music Festival for a real-world pilot. Over the course of festival season, the app was downloaded by over 1,000 users and facilitated 74 filtered connections between attendees at live events. After validating the concept and gathering learnings from the pilot, the app was sunset post-season — a deliberate decision after completing the full product lifecycle from idea to App Store to real-world partnership and traction.",
    process: [
      "Identified the insight: concerts create uniquely high-intent social environments that existing apps ignore",
      "Built geolocation-based matching that surfaces only users within a defined radius",
      "Designed the UX for speed and simplicity — swipe, match, meet — optimized for a festival context",
      "Published to the App Store and partnered with Watershed to test with real users in a live environment",
      "Gathered 1,000+ downloads and 74 filtered connections at live events before sunsetting the app",
    ],
    tech: ["React Native", "Geolocation API", "Firebase"],
    screenshots: [
      { src: revlerinterfaceImg, alt: "App interface", caption: "Revler app — swipe by vicinity at live events" },
      { src: revlerLogoImg, alt: "Revler logo" },
      { src: revleratconcertImg, alt: "Revler at concert", caption: "Watershed Music Festival activation" },
      { src: watershedImg, alt: "Watershed Festival" },
    ],
    bannerImage: revleratconcertImg,
  },
];

// Layout variants: order matches PROJECTS [Offerloop, Marketing, Revler]
const LAYOUTS = ["split", "timeline", "visual"];
const MOCKUP_TYPES = ["laptop", "terminal", "phone"];

function NavDot({ active, onClick, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: active ? 32 : 10,
        height: 10,
        borderRadius: 5,
        border: "none",
        background: active ? color : "rgba(255,255,255,0.2)",
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        padding: 0,
      }}
    />
  );
}

function MetricCard({ label, value, color, size = "m", style = {}, subtitle }) {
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
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${color}44, transparent)`,
        }}
      />
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: isBig ? 36 : isSmall ? 20 : 28,
          fontWeight: 700,
          color: color,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "'Sora', sans-serif",
          fontSize: isSmall ? 10 : 11,
          color: "rgba(255,255,255,0.4)",
          marginTop: isSmall ? 4 : 8,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        {label}
      </div>
      {subtitle && (
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 6, letterSpacing: "0.02em" }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}

function TechPill({ name }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 12px",
        borderRadius: 100,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        color: "rgba(255,255,255,0.5)",
        marginRight: 6,
        marginBottom: 6,
      }}
    >
      {name}
    </span>
  );
}

function Lightbox({ src, alt, onClose }) {
  useEffect(() => {
    const handle = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handle);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handle); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <img
        src={src}
        alt={alt || ""}
        onClick={(e) => e.stopPropagation()}
        onError={() => console.warn("Image failed to load:", src)}
        style={{ maxWidth: "100%", maxHeight: "90vh", objectFit: "contain", borderRadius: 12, boxShadow: "0 24px 48px rgba(0,0,0,0.5)" }}
      />
    </div>
  );
}

const SCREENSHOT_STYLE = {
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
  objectFit: "cover",
  cursor: "pointer",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
};

function ScreenshotCard({ item, projectColor, onClick, style = {} }) {
  const [hover, setHover] = useState(false);
  const caption = item.caption || item.alt;
  const step = item.step;
  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      {step && (
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 8, letterSpacing: "0.05em" }}>
          {step}
        </div>
      )}
      <img
        src={item.src}
        alt={item.alt}
        onError={() => console.warn("Image not found:", item.src)}
        onClick={() => onClick(item)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          ...SCREENSHOT_STYLE,
          width: "100%",
          transform: hover ? "scale(1.02)" : "scale(1)",
          boxShadow: hover ? `0 12px 32px ${projectColor}25` : "0 4px 24px rgba(0,0,0,0.3)",
          ...style,
        }}
      />
      {caption && (
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 10, marginBottom: 0, lineHeight: 1.4 }}>
          {caption}
        </p>
      )}
    </div>
  );
}

function ScreenshotGallery({ screenshots, projectColor, layout = "default" }) {
  const [lightbox, setLightbox] = useState(null);
  if (!screenshots || screenshots.length === 0) return null;
  const [primary, ...rest] = screenshots;

  if (layout === "flow" && screenshots.length >= 4) {
    return (
      <div className="screenshot-gallery-flow" style={{ width: "100%" }}>
        <div style={{ display: "flex", gap: 24, overflowX: "auto", paddingBottom: 16, scrollSnapType: "x mandatory", scrollbarWidth: "thin" }}>
          {screenshots.map((item, i) => (
            <div key={i} style={{ flex: "0 0 min(280px, 85vw)", scrollSnapAlign: "start" }}>
              <ScreenshotCard item={item} projectColor={projectColor} onClick={setLightbox} style={{ aspectRatio: "16/10" }} />
            </div>
          ))}
        </div>
        {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
      </div>
    );
  }

  if (layout === "dashboard" && screenshots.length >= 2) {
    const renderCard = (item, i, style = {}) => (
      <ScreenshotCard key={i} item={item} projectColor={projectColor} onClick={setLightbox} style={{ aspectRatio: "16/10", minHeight: 140, ...style }} />
    );
    const hasFour = screenshots.length >= 4;
    const isTelegram = (item) => item && (item.caption || "").toLowerCase().includes("telegram");
    const thirdItem = rest[1];
    const fourthItem = rest[2];
    const isFourthAccent = fourthItem && fourthItem.accent;

    return (
      <div className="screenshot-gallery-dashboard" style={{ width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20, marginBottom: 20 }}>
          <div>
            <ScreenshotCard item={primary} projectColor={projectColor} onClick={setLightbox} style={{ aspectRatio: "16/10" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {rest[0] && renderCard(rest[0], 0)}
            {!hasFour && rest[1] && (isTelegram(rest[1]) ? (
              <div style={{ minHeight: 200 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 8 }}>{rest[1].step || "03"}</div>
                <DeviceMockup type="phone" color={projectColor}>
                  <img src={rest[1].src} alt={rest[1].alt} onClick={() => setLightbox(rest[1])} onError={() => console.warn("Image not found:", rest[1].src)} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8, cursor: "pointer", transition: "transform 0.2s ease", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }} />
                </DeviceMockup>
                {rest[1].caption && <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 10, marginBottom: 0, lineHeight: 1.4 }}>{rest[1].caption}</p>}
              </div>
            ) : renderCard(rest[1], 1))}
          </div>
        </div>
        {hasFour && thirdItem && fourthItem && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 8 }}>{thirdItem.step || "03"}</div>
              {isTelegram(thirdItem) ? (
                <DeviceMockup type="phone" color={projectColor}>
                  <img src={thirdItem.src} alt={thirdItem.alt} onClick={() => setLightbox(thirdItem)} onError={() => console.warn("Image not found:", thirdItem.src)} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8, cursor: "pointer", transition: "transform 0.2s ease", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }} />
                </DeviceMockup>
              ) : (
                <ScreenshotCard item={thirdItem} projectColor={projectColor} onClick={setLightbox} style={{ aspectRatio: "16/10", minHeight: 200 }} />
              )}
              {thirdItem.caption && <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 10, marginBottom: 0, lineHeight: 1.4 }}>{thirdItem.caption}</p>}
            </div>
            <div>
              <ScreenshotCard item={fourthItem} projectColor={projectColor} onClick={setLightbox} style={{ aspectRatio: "16/10", minHeight: 200, border: isFourthAccent ? `2px solid ${projectColor}60` : undefined, boxShadow: isFourthAccent ? `0 8px 32px ${projectColor}25` : undefined }} />
            </div>
          </div>
        )}
        {rest.length > 2 && !hasFour && (
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {rest.slice(2).map((item, i) => (
              <ScreenshotCard key={i + 2} item={item} projectColor={projectColor} onClick={setLightbox} style={{ flex: "1 1 200px", minWidth: 160, aspectRatio: "16/10" }} />
            ))}
          </div>
        )}
        {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
      </div>
    );
  }

  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: rest.length >= 2 ? "1.2fr 1fr" : "1fr", gap: 20, marginBottom: rest.length > 0 ? 20 : 0 }}>
        <div>
          <ScreenshotCard item={primary} projectColor={projectColor} onClick={setLightbox} style={{ width: "100%", aspectRatio: "16/10", gridRow: rest.length >= 2 ? "span 2" : undefined }} />
        </div>
        {rest.length >= 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {rest.slice(0, 2).map((item, i) => (
              <ScreenshotCard key={i} item={item} projectColor={projectColor} onClick={setLightbox} style={{ width: "100%", flex: 1, minHeight: 120, aspectRatio: "16/10" }} />
            ))}
          </div>
        )}
      </div>
      {rest.length > 2 && (
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {rest.slice(2).map((item, i) => (
            <ScreenshotCard key={i} item={item} projectColor={projectColor} onClick={setLightbox} style={{ flex: "1 1 200px", minWidth: 160, aspectRatio: "16/10" }} />
          ))}
        </div>
      )}
      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
    </div>
  );
}

function StaggerWrap({ children, delay = 0, className }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function HighlightedNarrative({ text, highlightRegex }) {
  const defaultRegex = /\b(?:AI|data|users|platform|automated|built|designed)\b/gi;
  const re = highlightRegex || defaultRegex;
  const parts = text.split(re);
  const tokens = text.match(re) || [];
  const nodes = [];
  parts.forEach((part, idx) => {
    if (part) nodes.push(<span key={`p-${idx}`}>{part}</span>);
    if (tokens[idx]) {
      nodes.push(<strong key={`h-${idx}`} style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>{tokens[idx]}</strong>);
    }
  });
  return <>{nodes}</>;
}

function HighlightPhrases({ text, phrases }) {
  if (!phrases || phrases.length === 0) return <>{text}</>;
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(?:${escaped.join("|")})`, "gi");
  const parts = text.split(re);
  const tokens = text.match(re) || [];
  const nodes = [];
  parts.forEach((part, idx) => {
    if (part) nodes.push(<span key={`p-${idx}`}>{part}</span>);
    if (tokens[idx]) {
      nodes.push(<strong key={`h-${idx}`} style={{ color: "rgba(255,255,255,0.95)", fontWeight: 600 }}>{tokens[idx]}</strong>);
    }
  });
  return <>{nodes}</>;
}

function DeviceMockup({ type, children, color }) {
  const borderColor = "rgba(255,255,255,0.12)";
  const glow = `0 0 0 1px ${borderColor}`;
  if (type === "laptop") {
    return (
      <div style={{ margin: "0 auto", maxWidth: 720 }}>
        <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: "12px 12px 0 0", border: `1px solid ${borderColor}`, borderBottom: "none", boxShadow: glow, overflow: "hidden" }}>
          <div style={{ height: 24, background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", paddingLeft: 12, gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
          </div>
          <div style={{ aspectRatio: "16/10", background: "rgba(255,255,255,0.02)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 200 }}>
            {children}
          </div>
        </div>
        <div style={{ height: 20, background: "rgba(255,255,255,0.03)", borderRadius: "0 0 12px 12px", border: `1px solid ${borderColor}`, borderTop: "none", marginTop: -1 }} />
      </div>
    );
  }
  if (type === "terminal") {
    return (
      <div style={{ margin: "0 auto", maxWidth: 560, background: "rgba(0,0,0,0.5)", borderRadius: 12, border: `1px solid ${borderColor}`, boxShadow: glow, overflow: "hidden" }}>
        <div style={{ height: 36, background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", paddingLeft: 12, gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(244,63,94,0.5)" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(251,191,36,0.5)" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(16,185,129,0.5)" }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", marginLeft: 12 }}>terminal</span>
        </div>
        <div style={{ padding: 24, minHeight: 220, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
          {children}
        </div>
      </div>
    );
  }
  if (type === "phone") {
    return (
      <div style={{ margin: "0 auto", maxWidth: 280, background: "rgba(0,0,0,0.5)", borderRadius: 28, border: `2px solid ${borderColor}`, boxShadow: glow, overflow: "hidden", position: "relative" }}>
        <div style={{ height: 28, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 60, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.2)" }} />
        </div>
        <div style={{ aspectRatio: "9/19", minHeight: 320, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          {children}
        </div>
      </div>
    );
  }
  return <div>{children}</div>;
}

function SectionDivider({ icon = "—", color = "rgba(255,255,255,0.08)" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "48px 24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${color})` }} />
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.2)", letterSpacing: "0.2em" }}>{icon}</span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </div>
  );
}

function ProjectSection({ project, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const layout = LAYOUTS[index % LAYOUTS.length];
  const mockupType = MOCKUP_TYPES[index % MOCKUP_TYPES.length];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const sectionStyle = {
    padding: index === 0 ? "140px 0 120px" : "120px 0 120px",
    borderTop: index > 0 ? "none" : "none",
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(32px)",
    transition: "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
  };

  const maxW = 960;
  const pad = "0 32px";

  // Bento metric sizes per project (varied)
  const bentoSizes = [
    ["l", "m", "m", "s"],
    ["m", "l", "s", "m"],
    ["s", "s", "l", "m"],
  ];
  const sizes = bentoSizes[index % 3];

  return (
    <section ref={ref} id={project.id} style={sectionStyle}>
      {index > 0 && <SectionDivider />}

      <div style={{ maxWidth: maxW, margin: "0 auto", padding: pad }}>
        {/* Header — staggered */}
        <div style={{ marginBottom: 64, position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: -40,
              left: index % 2 === 0 ? -60 : "auto",
              right: index % 2 === 1 ? -60 : "auto",
              width: 240,
              height: 240,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${project.color}12 0%, transparent 70%)`,
              filter: "blur(50px)",
              pointerEvents: "none",
            }}
          />
          <StaggerWrap delay={0}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: project.color, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 12 }}>
              {project.role} · {project.period}
            </div>
          </StaggerWrap>
          <StaggerWrap delay={80}>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 52, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.05, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
              {project.logoImage && (
                <img
                  src={project.logoImage}
                  alt=""
                  onError={() => console.warn("Project logo image not found for", project.id)}
                  style={{ height: 48, width: "auto", objectFit: "contain" }}
                />
              )}
              {project.title}
            </h2>
          </StaggerWrap>
          <StaggerWrap delay={160}>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, color: "rgba(255,255,255,0.4)", margin: "12px 0 0", fontWeight: 400 }}>
              {project.tagline}
            </p>
          </StaggerWrap>
        </div>

        {/* Layout-specific content */}
        {layout === "split" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "start", marginBottom: 72 }}>
              <StaggerWrap delay={200}>
                <div className="project-metrics-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, gridAutoRows: "minmax(90px, auto)" }}>
                  {project.metrics.map((m, i) => (
                    <MetricCard key={i} {...m} color={project.color} size={sizes[i]} style={{ gridColumn: sizes[i] === "l" ? "span 2" : undefined }} />
                  ))}
                </div>
              </StaggerWrap>
              <StaggerWrap delay={280}>
                <div>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, margin: "0 0 24px" }}>
                    <HighlightedNarrative text={project.problem} />
                  </p>
                  {/* Breakout pull quote */}
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 600, color: "rgba(255,255,255,0.5)", lineHeight: 1.4, margin: "0 0 24px", paddingLeft: 20, borderLeft: `3px solid ${project.color}` }}>
                    Users go from search to sent in under 2 minutes.
                  </p>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, margin: 0 }}>
                    <HighlightedNarrative text={project.solution} />
                  </p>
                  {project.id === "offerloop" && (
                    <div style={{ marginTop: 20 }}>
                      <span style={{ display: "inline-block", padding: "6px 14px", borderRadius: 100, background: `${project.color}18`, border: `1px solid ${project.color}40`, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: project.color, letterSpacing: "0.04em" }}>
                        Currently in the UC LAUNCH Accelerator (Spring 2026)
                      </span>
                    </div>
                  )}
                </div>
              </StaggerWrap>
            </div>
            <StaggerWrap delay={360}>
              <div style={{ marginTop: 48 }}>
                {project.screenshots && project.screenshots.length > 0 ? (
                  <ScreenshotGallery screenshots={project.screenshots} projectColor={project.color} layout={project.id === "offerloop" ? "flow" : project.id === "multiagent" ? "dashboard" : "default"} />
                ) : (
                <DeviceMockup type={mockupType} color={project.color}>
                  <div style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 12, padding: 32, textAlign: "center", width: "100%", boxSizing: "border-box" }}>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>📸</div>
                    <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.25)", margin: 0 }}>Add screenshots to showcase the product</p>
                  </div>
                </DeviceMockup>
              )}
              </div>
            </StaggerWrap>
          </>
        )}

        {layout === "timeline" && (
          <>
            <StaggerWrap delay={200}>
              <div className="project-metrics-grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 32 }}>
                {project.metrics.map((m, i) => (
                  <MetricCard key={i} {...m} color={project.color} size={sizes[i]} />
                ))}
              </div>
            </StaggerWrap>
            {project.id === "multiagent" && (
              <StaggerWrap delay={240}>
                <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "clamp(1.15rem, 1.5vw, 1.5rem)", fontWeight: 600, color: project.color, lineHeight: 1.4, margin: "0 0 48px", paddingLeft: 20, borderLeft: `4px solid ${project.color}` }}>
                  10K+ website views, 3,000+ sign-ups, and 840 active users — from autonomous AI agents
                </p>
              </StaggerWrap>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 64 }}>
              <StaggerWrap delay={280}>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Problem</div>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, margin: 0 }}>
                    <HighlightedNarrative text={project.problem} />
                  </p>
                </div>
              </StaggerWrap>
              <StaggerWrap delay={320}>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Solution</div>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, margin: 0 }}>
                    <HighlightedNarrative text={project.solution} />
                  </p>
                </div>
              </StaggerWrap>
            </div>
            <StaggerWrap delay={400}>
              <div style={{ marginTop: 48 }}>
                {project.screenshots && project.screenshots.length > 0 ? (
                  <ScreenshotGallery screenshots={project.screenshots} projectColor={project.color} layout="dashboard" />
                ) : (
                  <DeviceMockup type={mockupType} color={project.color}>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>
                      <div>$ agent status</div>
                      <div style={{ marginTop: 8 }}>→ 16 agents running</div>
                      <div>→ content → distribution → monitor</div>
                    </div>
                  </DeviceMockup>
                )}
              </div>
            </StaggerWrap>
            <div style={{ marginTop: 56 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Process & Key Decisions</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {project.process.map((step, i) => (
                  <StaggerWrap key={i} delay={400 + i * 60}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 20, padding: "18px 0", borderBottom: i < project.process.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: project.color, opacity: 0.7, minWidth: 24, paddingTop: 2 }}>{String(i + 1).padStart(2, "0")}</div>
                      <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, margin: 0 }}>{step}</p>
                    </div>
                  </StaggerWrap>
                ))}
              </div>
            </div>
          </>
        )}

        {layout === "visual" && (
          <>
            <StaggerWrap delay={200}>
              {project.id === "revler" && project.heroImage ? (
                <div className="revler-hero-image" style={{ width: "100%", marginBottom: 48, borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
                  <img src={project.heroImage} alt="Revler" style={{ width: "100%", height: "auto", display: "block", objectFit: "cover", maxHeight: 480 }} />
                </div>
              ) : project.screenshots && project.screenshots.length > 0 ? (
                  <ScreenshotGallery screenshots={project.screenshots} projectColor={project.color} />
                ) : (
                <DeviceMockup type={mockupType} color={project.color}>
                  <div style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 12, padding: 24, textAlign: "center", width: "100%", boxSizing: "border-box" }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>📸</div>
                    <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.25)", margin: 0 }}>Add screenshots</p>
                  </div>
                </DeviceMockup>
              )}
            </StaggerWrap>
            {project.bannerImage ? (
              <StaggerWrap delay={280}>
                <div style={{ width: "100vw", position: "relative", left: "50%", right: "50%", marginLeft: "-50vw", marginBottom: 48, minHeight: 320, backgroundImage: `url(${project.bannerImage})`, backgroundSize: "cover", backgroundPosition: "center", borderRadius: 16, overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.88) 100%)" }} />
                  <div style={{ position: "relative", zIndex: 1, padding: "48px 24px", maxWidth: maxW, margin: "0 auto" }}>
                    <div className="revler-banner-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
                      <div className="project-metrics-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        {project.metrics.map((m, i) => (
                          <MetricCard key={i} {...m} color={project.color} size={sizes[i]} />
                        ))}
                      </div>
                      <div className="revler-banner-copy">
                        {project.id === "revler" && project.problem && project.solution && project.traction ? (
                          <>
                            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.9)", lineHeight: 1.75, margin: "0 0 16px" }}>
                              {project.problem}
                            </p>
                            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.9)", lineHeight: 1.75, margin: "0 0 16px" }}>
                              {project.solution}
                            </p>
                            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.9)", lineHeight: 1.75, margin: 0 }}>
                              <HighlightPhrases
                                text={project.traction}
                                phrases={["Published Revler to the Apple App Store", "partnered with Watershed Music Festival", "over 1,000 users", "74 filtered connections between attendees at live events"]}
                              />
                            </p>
                          </>
                        ) : (
                          <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.85)", lineHeight: 1.75, margin: 0 }}>
                            <HighlightedNarrative text={project.solution} />
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerWrap>
            ) : (
              <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
                <StaggerWrap delay={320}>
                  <div className="project-metrics-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {project.metrics.map((m, i) => (
                      <MetricCard key={i} {...m} color={project.color} size={sizes[i]} />
                    ))}
                  </div>
                </StaggerWrap>
                <StaggerWrap delay={400}>
                  <div>
                    <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, margin: "0 0 20px" }}>
                      <HighlightedNarrative text={project.problem} />
                    </p>
                    <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, margin: 0 }}>
                      <HighlightedNarrative text={project.solution} />
                    </p>
                  </div>
                </StaggerWrap>
              </div>
            )}
            <div style={{ marginTop: 56 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Process & Key Decisions</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {project.process.map((step, i) => (
                  <StaggerWrap key={i} delay={480 + i * 50}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "14px 0", borderBottom: i < project.process.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: project.color, opacity: 0.6, minWidth: 20, paddingTop: 2 }}>{String(i + 1).padStart(2, "0")}</div>
                      <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, margin: 0 }}>{step}</p>
                    </div>
                  </StaggerWrap>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Tech stack — all layouts */}
        <StaggerWrap delay={layout === "timeline" ? 800 : 520}>
          <div style={{ marginTop: 56, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Tech Stack</div>
            <div>{project.tech.map((t, i) => (<TechPill key={i} name={t} />))}</div>
          </div>
        </StaggerWrap>
      </div>
    </section>
  );
}

// Animated mesh gradient background
function MeshBackground() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-50%",
          background: `
            radial-gradient(ellipse 80% 50% at 20% 20%, rgba(15, 23, 42, 0.95) 0%, transparent 50%),
            radial-gradient(ellipse 60% 80% at 80% 80%, rgba(30, 27, 44, 0.9) 0%, transparent 50%),
            radial-gradient(ellipse 70% 60% at 50% 50%, rgba(10, 10, 11, 1) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 70% 20%, rgba(79, 142, 247, 0.08) 0%, transparent 45%),
            radial-gradient(ellipse 40% 40% at 20% 70%, rgba(244, 63, 94, 0.06) 0%, transparent 45%),
            radial-gradient(ellipse 35% 35% at 85% 60%, rgba(16, 185, 129, 0.05) 0%, transparent 45%)
          `,
          animation: "meshShift 25s ease-in-out infinite",
        }}
      />
    </div>
  );
}

// Parallax layers
function ParallaxBackground({ scrollY }) {
  const s = scrollY;
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: -20 + s * 0.08,
          left: "-10%",
          width: "40%",
          height: "60%",
          background: "radial-gradient(circle, rgba(79,142,247,0.06) 0%, transparent 60%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: -20 - s * 0.05,
          right: "-10%",
          width: "45%",
          height: "50%",
          background: "radial-gradient(circle, rgba(244,63,94,0.05) 0%, transparent 55%)",
          filter: "blur(70px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "30%",
          right: "5%",
          width: "30%",
          height: "40%",
          transform: `translateY(${s * 0.03}px)`,
          background: "radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 60%)",
          filter: "blur(50px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
    </>
  );
}

// Floating geometric shapes that react to mouse
const FLOATS = [
  { left: "8%", top: "15%", size: 12, delay: 0 },
  { left: "88%", top: "25%", size: 8, delay: 2 },
  { left: "15%", top: "70%", size: 10, delay: 1 },
  { left: "82%", top: "75%", size: 6, delay: 3 },
  { left: "50%", top: "40%", size: 4, delay: 0.5 },
  { left: "25%", top: "45%", size: 7, delay: 1.5 },
  { left: "70%", top: "55%", size: 5, delay: 2.5 },
];
function ParticleField({ mouseX, mouseY }) {
  const centerX = typeof window !== "undefined" ? window.innerWidth / 2 : 960;
  const centerY = typeof window !== "undefined" ? window.innerHeight / 2 : 540;
  const dx = mouseX != null ? (mouseX - centerX) / 80 : 0;
  const dy = mouseY != null ? (mouseY - centerY) / 80 : 0;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      {FLOATS.map((f, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: f.left,
            top: f.top,
            width: f.size,
            height: f.size,
            animation: "float 20s ease-in-out infinite",
            animationDelay: `${f.delay}s`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: i % 3 === 0 ? "50%" : "4px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.04)",
              transform: `translate(${dx}px, ${dy}px)`,
              transition: "transform 0.4s ease-out",
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: null, y: null });

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setScrolled(window.scrollY > 60);
      const sections = PROJECTS.map((p) => document.getElementById(p.id));
      const scrollPos = window.scrollY + window.innerHeight / 3;
      sections.forEach((section, i) => {
        if (section && scrollPos >= section.offsetTop) setActiveProject(i);
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let raf = null;
    const handleMove = (e) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setMouse({ x: e.clientX, y: e.clientY }));
    };
    const handleLeave = () => setMouse({ x: null, y: null });
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0B", color: "#fff", fontFamily: "'Sora', sans-serif" }}>
      <MeshBackground />
      <ParallaxBackground scrollY={scrollY} />
      <ParticleField mouseX={mouse.x} mouseY={mouse.y} />

      {/* Grain */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Nav */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: scrolled ? "rgba(10,10,11,0.75)" : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em", cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          NW
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {PROJECTS.map((p, i) => (
            <NavDot key={i} active={activeProject === i} color={p.color} onClick={() => scrollTo(p.id)} />
          ))}
        </div>
        <a
          href="mailto:nwittig@usc.edu"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", textDecoration: "none", letterSpacing: "0.04em" }}
        >
          nwittig@usc.edu
        </a>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "clamp(24px, 4vw, 40px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            width: "100%",
            position: "relative",
            zIndex: 10,
            display: "grid",
            gridTemplateColumns: "55% minmax(0, 1fr)",
            gap: "clamp(40px, 5vw, 72px)",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          <div style={{ minWidth: 0 }}>
            <StaggerWrap delay={0}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 28 }}>
                Nicholas Wittig · USC 2027
              </div>
            </StaggerWrap>
            <StaggerWrap delay={100}>
              <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: "clamp(48px, 6vw, 76px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, margin: 0, maxWidth: 720 }}>
                Building at the intersection
                <br />
                <span style={{ color: "rgba(255,255,255,0.25)" }}>of AI, data & product.</span>
              </h1>
            </StaggerWrap>
            <StaggerWrap delay={200}>
              <p style={{ fontSize: 18, color: "rgba(255,255,255,0.42)", lineHeight: 1.75, maxWidth: 520, margin: "32px 0 48px", fontWeight: 300 }}>
                Co-founder & CEO at Offerloop. Pursuing a B.B.A. and M.S. in Applied Data Science at USC Marshall. I like building things at the intersection of AI, data, and user experience.
              </p>
            </StaggerWrap>
            <StaggerWrap delay={260}>
              <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                <a
                  href="mailto:nwittig@usc.edu"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "14px 30px",
                    borderRadius: 10,
                    background: "#fff",
                    color: "#0A0A0B",
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: "none",
                    letterSpacing: "-0.01em",
                    transition: "all 0.25s ease",
                    boxShadow: "0 0 24px rgba(255,255,255,0.08)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 32px rgba(255,255,255,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 0 24px rgba(255,255,255,0.08)";
                  }}
                >
                  Get in touch →
                </a>
                <a
                  href="#"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "14px 30px",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.65)",
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    textDecoration: "none",
                    letterSpacing: "-0.01em",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.9)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.65)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >
                  Resume ↓
                </a>
              </div>
            </StaggerWrap>
          </div>
          <StaggerWrap delay={180}>
            <div
              className="hero-headshot-wrap"
              style={{
                width: "clamp(250px, 320px, 350px)",
                height: "clamp(250px, 320px, 350px)",
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                flexShrink: 0,
              }}
            >
              <img
                src={headshotImg}
                alt="Nicholas Wittig"
                onError={() => console.warn("Headshot image not found: headshot.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </StaggerWrap>
          <div style={{ position: "absolute", bottom: 80, left: 0, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, gridColumn: "1 / -1" }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: "0.15em" }}>Scroll</div>
            <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)" }} />
          </div>
        </div>
      </section>

      <div style={{ position: "relative", zIndex: 10 }}>
        {PROJECTS.map((project, i) => (
          <ProjectSection key={project.id} project={project} index={i} />
        ))}
      </div>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "64px 40px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.28)" }}>
          Nicholas Wittig · nwittig@usc.edu ·{" "}
          <a href="https://linkedin.com/in/nicholas-wittig" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
