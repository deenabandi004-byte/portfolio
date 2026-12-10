export default {
  id: "kill-call",
  title: "Kill Call",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "Catching scam calls while they are still happening",
  page: "#1a0b05",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Catch the fraud during the call, not after it.",
  aside: "hang up on the scammer",
  group: "products",
  color: "#F2622E",
  logo: null, // TODO real mark; a lettermark renders until then
  oneLiner: "GigShot is a wholesale voice carrier, so it routes huge volumes of business calls. Kill Call is its call-protection service, in development with Kidas, a company that uses AI to listen to calls and flag scams. I work on the detection logic and run evals and benchmarks on the models.",
  status: "In development",
  started: "Jul 2026",
  platforms: ["api"],
  role: "Detection logic and model evals, part time",
  award: "GigShot × Kidas",
  period: "2026",
  links: { live: "", repo: "", appStore: "", chromeStore: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Design target for placing a call into a situation", value: "10s", headline: true },
      { label: "Minutes of GigShot call traffic a week", value: "10M+", headline: true },
    ],
    summary: "The project was already under way when I was introduced to it in July 2026. I spent that first stretch learning the problem and have worked on it part time since. Still in development. Today the reports on a call arrive after it ends and blocking is mostly manual. Cutting the call while it is live is the goal, not what is running yet.",
  },
  details: {
    problem: "Scam calls get traced back to the carrier that carried them, and state attorneys general can act on those traces. A carrier has to take on traffic, which makes money, while keeping out criminals, who keep changing tactics. A carrier that can vouch for its calls can also sell that safety as a service, so security and opportunity are the same problem.",
    how: "Suspicious traffic is analyzed by Kidas's AI, which reports back with a confidence level and a short reason for each call. The aim is to turn those findings into block lists automatically, and then to act while the call is still in progress.",
    decisions: [
      "Judge every model on both sides of the tradeoff: scams caught, and legitimate calls wrongly flagged",
      "Treat a wrongly cut call as costly, because the caller on the other end is a paying business",
      "Criminals adapt and fixed rules go stale, so the models are tested with evals and benchmarks and then tested again",
      "Every flag carries a confidence level and a reason, so a person can check it before it becomes a block",
    ],
    stack: [],
  },
  gallery: [
  ],
};
