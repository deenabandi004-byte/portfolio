import dash from "../../assets/maindashboard.png";

export default {
  id: "marketing-tracker",
  title: "Marketing Tracker",
  group: "growth",
  color: "#10B981",
  logo: null, // TODO real mark; a lettermark renders until then
  oneLiner: "The internal dashboard the three co-founders use to watch every marketing channel, the email list, spend, and the content pipeline.",
  status: "Internal · daily use",
  started: "Jun 2026",
  platforms: ["internal", "web"],
  role: "Builder",
  period: "2025 – Present",
  links: { live: "", repo: "", store: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Views", value: "9" },
      { label: "Connectors", value: "9" },
      { label: "Site visits tracked", value: "10K+" },
      { label: "Sign-ups tracked", value: "3,000+" },
    ],
    summary: "Watches the output of a sixteen-agent marketing system that wrote 3,200+ Reddit threads and drove 72.5K TikTok views, plus the paid channels. Every number carries a freshness badge from its connector.",
  },
  details: {
    problem: "Three founders, a dozen channels, and no shared view of who was joining the email list, what content was due, or what each channel cost.",
    how: "Nine views grouped as Pulse, Content, Channels and System. Connectors for Stripe, Mercury, Search Console, the MCP, four social platforms and Reddit Ads run as backend sync jobs that upsert into the app's own database, so the dashboard never waits on a live API. Every connector runs in mock mode with zero credentials until a key is added server-side.",
    decisions: [
      "The UI talks only to a DataStore interface: local storage now, Firestore next, no rewrite",
      "Connectors are sync jobs, not live calls, so one broken platform never takes down the others",
      "Command palette and keyboard shortcuts, because founders live in it daily",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Firebase Functions", "Stripe API", "Mercury API"],
  },
  gallery: [{ type: "image", src: dash, caption: "TODO replace with a capture of the tracker itself" }],
};
