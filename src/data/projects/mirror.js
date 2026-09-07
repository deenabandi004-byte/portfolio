import logo from "../../assets/projects/mirror/icon.svg";

export default {
  id: "mirror",
  title: "Mirror",
  group: "products",
  color: "#22D3EE",
  logo,
  oneLiner: "AI-visibility monitoring for aesthetic medical practices. See what ChatGPT, Claude, Gemini and Perplexity tell your patients.",
  status: "Beta testing",
  started: "Jul 2026",
  platforms: ["web", "site"],
  role: "Builder",
  period: "2026",
  links: { live: "", repo: "", store: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "AI engines scanned", value: "4" },
      { label: "Scan cadence", value: "Weekly" },
    ],
    summary: "In beta with practices now. TODO add practice count and findings once the beta has run.",
  },
  details: {
    problem: "A patient asks ChatGPT about a med spa and gets an answer nobody at the practice has ever seen. Some of it is wrong, and the practice has no way to know.",
    how: "Weekly citation scans across ChatGPT, Claude, Gemini and Perplexity, hallucination detection against the practice's own fact sheet, and an AI Visibility Score on a client dashboard. Two crons on purpose: Thursday's scan emails the operator about any new critical finding, Friday's Pulse goes to the client, so there is a day to fix things before the client hears about them.",
    decisions: [
      "Judge answers against a fact sheet the practice controls, so a hallucination is a measurable diff and not an opinion",
      "Operator hears first, client hears second: the 25-hour gap between the two crons is a product decision, with a test that fails if someone folds them together",
      "A public book-an-audit flow feeds new practices in without a sales call",
    ],
    stack: ["Next.js", "TypeScript", "Drizzle", "Neon Postgres", "NextAuth", "Resend", "Recharts", "Vercel crons", "OpenAI, Anthropic, Gemini and Perplexity APIs"],
  },
  gallery: [],
};
