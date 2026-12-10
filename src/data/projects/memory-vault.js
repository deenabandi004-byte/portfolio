import pearsonLogo from "../../assets/companies/pearson.png";


export default {
  id: "memory-vault",
  title: "Memory Vault",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "Every customer signal, linked in one graph",
  page: "#100c1f",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Five kinds of customer feedback, one ranked list of what to fix.",
  aside: "recordings + complaints, linked",
  group: "customer",
  color: "#A78BFA",
  logo: null, // TODO real mark; a lettermark renders until then
  oneLiner: "A knowledge graph I prototyped as a strategy intern at Pearson, for finding customer problems in Credly. It brings call transcripts, support emails, complaints, product ratings and session recordings into one model of where customers were unhappy.",
  status: "Prototype, delivered",
  started: "May 2026",
  platforms: ["internal"],
  role: "OCTO Strategy Intern, Pearson",
  award: "Summer internship project at Pearson",
  // Logos shown on its card: where it was built.
  marks: [{ src: pearsonLogo, alt: "Pearson" }],
  period: "May to July 2026",
  links: { live: "", repo: "", appStore: "", chromeStore: "" },
  parts: [],
  // Everything here comes from the Pearson entry on Nick's résumé.
  outcomes: {
    metrics: [
      { label: "Call transcripts, emails and reviews fed in", value: "97", headline: true },
      { label: "Kinds of customer signal in one graph", value: "5", headline: true },
    ],
    summary: "The prototype ran on 97 call transcripts, emails and reviews from enterprise customers. I presented it to Pearson's Head of Technology Strategy and delivered the codebase for roadmap and triage planning.",
  },
  details: {
    problem: "What customers said about Credly was spread across five places: call transcripts, support emails, complaints, product ratings and session recordings. Each one showed a piece of where customers were unhappy, and none of them showed the whole picture. Handling customer feedback myself at Offerloop is what made me want to build this.",
    how: "The prototype puts all five into one knowledge graph and clusters them, so related signals from different sources sit together as one customer problem. AI agents then traverse the graph and produce a ranked priority list of product issues.",
    decisions: [],
    stack: ["TypeScript", "JavaScript", "Python", "Claude Code"],
  },
  gallery: [
  ],
};
