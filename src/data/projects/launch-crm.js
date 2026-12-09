import logo from "../../assets/projects/launch-crm/logo.png";
import scroll from "../../assets/projects/launch-crm/scroll.mp4";
import scrollPoster from "../../assets/projects/launch-crm/scroll-poster.jpg";

// Facts here come from the repo (github.com/nwittig42/uc-launch-crm-project),
// where the app is branded Outbound. The prize is Nick's own figure.
export default {
  id: "launch-crm",
  title: "UC LAUNCH CRM",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "An outbound CRM for trades businesses",
  navName: "Launch CRM",
  page: "#110a22",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "It finds the leads, writes the first email and follows up.",
  aside: "every deal on one board",
  group: "products",
  color: "#7C3AED",
  logo,
  oneLiner: "Outbound, a CRM for trades businesses like roofers and landscapers. It finds leads, writes the first email, follows up, and tracks every deal on one board.",
  status: "Prototype",
  award: "Hackathon project · won $500",
  started: "Apr 2026",
  platforms: ["web", "api"],
  role: "Builder",
  period: "2026",
  links: { live: "", repo: "https://github.com/nwittig42/uc-launch-crm-project", appStore: "", chromeStore: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Hackathon prize", value: "$500", headline: true },
    ],
    summary: "A hackathon project that won $500. It is a prototype, not a launched product: the landing page, the app screens and the backend are all in the repo, and nothing here has customers.",
  },
  details: {
    problem: "A roofer or landscaper sends an estimate and then gets busy. Nobody follows up, so the job goes to whoever did. Their leads sit in a spreadsheet, their emails in Gmail, and their pipeline in their head.",
    how: "One app for the whole loop. Describe the business and Claude suggests the companies worth contacting, a web search finds more, and contact lookups fill in who to email. Each email is written against the contact and the business, sent from the owner's own Gmail, and followed up on a sequence. Replies are sorted into interested, not interested, needs info, auto-reply or neutral, and the deal moves on the board to match.",
    decisions: [
      "Send from the owner's own Gmail account, so replies land where they already work",
      "Let the reply sorter move the deal's stage, so the board stays current without anyone dragging cards",
      "Quotes and invoices generated as PDFs in the same app, since the estimate is where these jobs are won or lost",
      "Onboarding built around trades, with the landing page speaking to roofers, landscapers, HVAC and plumbers by name",
    ],
    stack: ["React 19", "TypeScript", "Tailwind", "Python Flask", "Firebase", "Claude API", "Gmail API", "Hunter", "People Data Labs API", "SerpAPI", "ReportLab"],
  },
  gallery: [
    { type: "video", src: scroll, poster: scrollPoster, animateCover: true, caption: "Scrolling through the landing page, recorded from the repo running locally" },
  ],
};
