import logo from "../../assets/projects/mirror/icon.svg";
import site from "../../assets/projects/mirror/site.jpg";
import scroll from "../../assets/projects/mirror/scroll.mp4";
import scrollPoster from "../../assets/projects/mirror/scroll-poster.jpg";
import factcheck from "../../assets/projects/mirror/factcheck.jpg";
import pricing from "../../assets/projects/mirror/pricing.jpg";
import audit from "../../assets/projects/mirror/audit.jpg";
import answers from "../../assets/projects/mirror/answers.jpg";
import steps from "../../assets/projects/mirror/steps.jpg";

export default {
  id: "mirror",
  title: "Mirror",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "AI-visibility monitoring for small businesses",
  page: "#04161b",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "See what AI says about your business, and fix what it gets wrong.",
  aside: "what does ChatGPT say about you?",
  group: "products",
  color: "#22D3EE",
  logo,
  oneLiner: "A live AI-visibility monitoring product for small businesses, with 10 business users. See how often ChatGPT, Claude and the other AI assistants recommend you, and fix what they get wrong.",
  status: "Live",
  started: "Jul 2026",
  platforms: ["web", "site"],
  role: "Builder",
  award: "School project",
  period: "2026",
  links: { live: "https://mirror-nick-44d6.vercel.app", repo: "https://github.com/nwittig42/mirror", appStore: "", chromeStore: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Business users", value: "10", headline: true },
      { label: "AI engines supported", value: "6" },
      { label: "Asks per question, per engine", value: "3" },
      { label: "Scan cadence", value: "Weekly" },
    ],
    summary: "A real, live product. I grew it over the semester and acquired 10 business users. Deployed and scanning every week. It began as a tool for aesthetic medical practices and was rebuilt in October 2026 to work for any business.",
  },
  details: {
    problem: "A customer asks ChatGPT who to hire and gets an answer nobody at the business has ever seen. Sometimes the business is not named at all, and sometimes what is said about it is wrong. The business has no way to know either.",
    how: "Paste a website and a free audit starts: a quick look on ChatGPT and Claude comes back in about a minute, then the full scan. Each question is asked three times per engine across ChatGPT, Claude, Gemini, Perplexity, Grok and Google AI Mode, and every answer is checked against a fact sheet the business controls. The dashboard shows a score that is 70% how often AI recommends you and 30% how accurate it is, who gets recommended instead, the sources AI read, and an action plan with a guide for each step. Two crons on purpose: Thursday's scan emails the operator about any new critical finding, Friday's Pulse goes to the client, so there is a day to fix things before the client hears about them.",
    decisions: [
      "Judge answers against a fact sheet the business controls, so a wrong fact is a measurable diff and not an opinion",
      "Operator hears first, client hears second: the gap between the two crons is a product decision, with a test that fails if someone folds them together",
      "Ask every question three times per engine, because one answer from a model is a sample and not a result",
      "A free instant audit from just a website, so a new business sees its own results before talking to anyone",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Drizzle", "Neon Postgres", "NextAuth", "Resend", "Recharts", "Puppeteer", "Vitest", "Vercel crons", "OpenAI, Anthropic, Gemini, Perplexity, xAI and DataForSEO APIs"],
  },
  gallery: [
    { type: "video", src: scroll, poster: scrollPoster, animateCover: true, caption: "Scrolling through the Mirror homepage" },
    { type: "image", src: site, alt: "The Mirror homepage", caption: "The homepage: paste a website, get a free audit", fit: "contain" },
    { type: "image", src: factcheck, alt: "A sample answer with wrong facts flagged", caption: "A sample ChatGPT answer with two wrong facts flagged", fit: "contain" },
    { type: "image", src: audit, alt: "The audit in progress", caption: "The audit running, with onboarding alongside", fit: "contain" },
    { type: "image", src: answers, alt: "Score by AI tool", caption: "The dashboard on a fictional demo business: score by AI tool, question by question", fit: "contain" },
    { type: "image", src: steps, alt: "The action plan", caption: "The action plan, starting with one quick win (demo business)", fit: "contain" },
    { type: "image", src: pricing, alt: "Pricing", caption: "Pricing", fit: "contain" },
  ],
};
