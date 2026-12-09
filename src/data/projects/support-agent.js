
export default {
  id: "support-agent",
  title: "Agentic Customer Support",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "Agents that answer the support inbox",
  navName: "Support Agent",
  page: "#1a080c",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Agents trained in their own Slack channels.",
  aside: "it watches the session first",
  group: "customer",
  color: "#FB7185",
  logo: null, // TODO real mark; a lettermark renders until then
  draft: true,
  oneLiner: "Hermes agents trained in their own Slack channels, watching PostHog session recordings, answering Offerloop's support email.",
  status: "Draft",
  started: "2026",
  platforms: ["internal"],
  role: "Builder",
  period: "2026",
  links: { live: "", repo: "", appStore: "", chromeStore: "" },
  parts: [],
  outcomes: { metrics: [], summary: "" },
  details: {
    problem:
      "I am building several products at once, so I cannot get to every customer inquiry myself. The questions keep arriving whether or not I have the afternoon for them, and a support email that sits unanswered for a week is the same as no answer at all.",
    how: "PostHog records the session behind the complaint, so an agent can see what the user actually did before they wrote in, not just what they remembered to mention. The Hermes agents are trained in their own Slack channels, and from there they handle the support email.",
    decisions: [
      "Session recordings as the context: the agent watches what happened rather than guessing from the message",
      "Train the agents in specific Slack channels, so each one learns a narrow area and its answers can be read in place",
      "Let the agents handle support email directly, because the alternative is inquiries going unanswered while I am heads-down on another product",
    ],
    stack: ["PostHog", "Hermes agents", "Slack", "Gmail"],
  },
  gallery: [
  ],
};
