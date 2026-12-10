
export default {
  id: "support-agent",
  title: "Automated Support",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "A fully automated customer support system",
  navName: "Automated Support",
  page: "#1a080c",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Support email, answered without me in the loop.",
  aside: "it watches the session first",
  group: "customer",
  color: "#FB7185",
  logo: null, // TODO real mark; a lettermark renders until then
  oneLiner: "A fully automated customer support system for Offerloop. A single agent answers customer questions and reports, and everything it handles feeds a system that organizes it, which we then use when drafting pull requests for changes to the product.",
  status: "Live",
  started: "2026",
  platforms: ["internal"],
  role: "Builder",
  period: "2026",
  links: { live: "", repo: "", appStore: "", chromeStore: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Customer questions and reports answered", value: "138+", headline: true },
    ],
    summary: "It has answered over 138 customer questions and reports. What comes in is organized by the system behind the agent and is part of how we draft pull requests for changes.",
  },
  details: {
    problem:
      "I am building several products at once, so I cannot get to every customer inquiry myself. The questions keep arriving whether or not I have the afternoon for them, and a support email that sits unanswered for a week is the same as no answer at all.",
    how: "PostHog records the session behind the complaint, so an agent can see what the user actually did before they wrote in, not just what they remembered to mention. A single Hermes agent, trained in its own Slack channel, handles the support email. Each question or report it answers is passed to a system that organizes them, so the same issue from different customers ends up in one place, ready to become a change to the product.",
    decisions: [
      "Session recordings as the context: the agent watches what happened rather than guessing from the message",
      "Train the agent in its own Slack channel, so its answers can be read in place",
      "Feed every answered question into one organized system, so support is also where product changes start: it is used when drafting pull requests",
      "Let the agent handle support email directly, because the alternative is inquiries going unanswered while I am heads-down on another product",
      "Hand anything that needs a person to the founder, with a way to reach him",
    ],
    stack: ["PostHog", "Hermes agents", "Slack", "Gmail"],
  },
  gallery: [
  ],
};
