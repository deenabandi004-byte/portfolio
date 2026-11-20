// The resume, as data: the /resume page renders from here, so an edit happens once.
import offerloopLogo from "../assets/projects/offerloop/mark.png";
import pearsonLogo from "../assets/companies/pearson.png";
import pdlLogo from "../assets/companies/people-data-labs.jpg";
import oddsjamLogo from "../assets/companies/oddsjam.png";

export const RESUME_PDF = "/NicholasWittig_Resume.pdf";

export const EDUCATION = {
  school: "University of Southern California, Marshall School of Business",
  dates: "Expected Dec 2026",
  degree: "B.S. Business Administration; Minors in Artificial Intelligence and Product Management",
  place: "Los Angeles, CA",
  gpa: "3.58",
  meta: [
    { label: "Awards", value: "Komula Endowed Scholarship, Dean Scholar" },
    { label: "Involvements", value: "USC Men's Club Soccer, Impact Investing Group, Global Investing Society, CMAA, Data SC" },
  ],
};

export const EXPERIENCE = [
  {
    company: "Offerloop.ai",
    logo: offerloopLogo,
    role: "Co-Founder and CEO",
    place: "Los Angeles, CA",
    dates: "August 2025 – Present",
    to: "/offerloop",
    bullets: [
      "Grew an AI-powered career networking platform to $7,000 MRR and 1,400+ monthly active users; raised $65,000 in non-dilutive funding, including UC Berkeley LAUNCH.",
      "Landed an 800-participant paid pilot with a university career center, then expanded to partnerships with 52 organizations.",
      "Led product and architecture for a web app, App Store iOS app, Chrome extension, and MCP server, directing a 4-person team.",
      "Engineered a contact-data pipeline that cut cost per verified contact 96% ($0.22 to $0.008) by caching vendor results, waterfalling across providers, and building an in-house ATS scraper.",
    ],
  },
  {
    // No logo file yet: the page falls back to a lettermark until one is added.
    company: "Gigshot",
    role: "AI Engineer (Contract)",
    place: "Remote",
    dates: "August 2026 – Present",
    bullets: [
      "Built agentic workflows that run account management for 550+ customers and surface new sales opportunities, increasing outreach volume 320% and generating $46,000 in new revenue in the first month.",
      "Evaluated an AI fraud-detection system against 25M minutes of use ahead of Gigshot's acquisition of its team, reporting findings to executives on how it would detect and block fraudulent calls.",
      "Developed Gigshot's iOS messaging and calling app, integrating it with the company's telephony backend APIs to power in-app voice calls and chat.",
    ],
  },
  {
    company: "Pearson",
    logo: pearsonLogo,
    logoFit: "contain",
    role: "OCTO Strategy Intern",
    place: "Remote",
    dates: "May 2026 – July 2026",
    bullets: [
      "Prototyped a knowledge graph for Credly customer-problem discovery, unifying call transcripts, support emails, complaints, product ratings, and session recordings into one clustered model of where customers were unhappy.",
      "Designed AI agents that traverse the graph to produce a ranked priority list of product issues; presented the prototype to Pearson's Head of Technology Strategy and delivered the codebase for roadmap and triage planning.",
    ],
  },
  {
    company: "People Data Labs",
    logo: pdlLogo,
    logoFit: "contain",
    role: "Client Solutions Intern",
    place: "Los Angeles, CA",
    dates: "May 2025 – August 2025",
    bullets: [
      "Supported 20+ enterprise clients in turning business requirements into SQL queries and wrote 10+ self-serve documentation guides.",
    ],
  },
  {
    // Not on the one-page PDF, which had no room for it. Bullets are drafted placeholders to confirm.
    company: "OddsJam",
    logo: oddsjamLogo,
    role: "Brand Ambassador",
    place: "Remote",
    dates: "November 2024 – April 2025",
    bullets: [
      "Promoted OddsJam's positive expected value and arbitrage betting tools to college sports bettors through social content and word of mouth, bringing in new sign-ups through a personal referral link.",
      "Taught new users how line shopping, expected value, and closing line value work, turning the product's math into short walkthroughs they could follow on their first bets.",
      "Passed user feedback on onboarding and pricing back to the ambassador program team.",
    ],
  },
  {
    // No logo file: renders a lettermark.
    company: "Wittig Restoration",
    role: "Founder and Owner",
    place: "Lake Oswego, OR",
    dates: "May 2023 – July 2024",
    bullets: [
      "Ran a home renovation business that completed 22 kitchen, bath, and exterior projects for $132,000 in revenue.",
      "Launched a pay-per-conversion referral program that distributed 10,000+ flyers over two summers, alongside Facebook ads, Nextdoor outreach, and personally going door to door.",
      "Subcontracted specialized trades for each project, negotiated vendor discounts, and managed finances in QuickBooks.",
    ],
  },
];

// One bullet each: the project pages carry the real copy.
export const RESUME_PROJECTS = [
  {
    name: "Crosspost", kind: "Web App, Chrome Extension, iOS App", dates: "July 2026 – Present", to: "/crosspost",
    bullets: ["Building a reselling tool that turns one photo of an item into listings on eleven marketplaces with every buyer in one inbox; posting tested live on Depop, Facebook Marketplace, Craigslist, and Poshmark."],
  },
  {
    name: "Mirror", kind: "Web App", dates: "July 2026 – Present", to: "/mirror",
    bullets: ["Built an AI-visibility monitor that scans weekly how often ChatGPT, Claude, Gemini, Perplexity, and Grok recommend a small business and flags what they get wrong; in beta testing."],
  },
  {
    name: "Edge Finder", kind: "Trading Engine", dates: "December 2025 – Present", to: "/edge-finder",
    bullets: ["Run an always-on Python engine that finds arbitrage and positive-EV sports prices on Kalshi and Polymarket US against sharp sportsbook lines, averaging a +8% return month over month."],
  },
  {
    name: "AddStudio", kind: "Internal Tool", dates: "July 2026 – Present", to: "/addstudio",
    bullets: ["Built a prompt-driven ad studio on Remotion that renders 23 videos and 20 stills for Offerloop from one codebase, combining real screen recordings, generated b-roll, and typed scene plans."],
  },
  {
    name: "Marketing Tracker", kind: "Internal Dashboard", dates: "June 2026 – Present", to: "/marketing-tracker",
    bullets: ["Built the dashboard Offerloop's three co-founders use daily to watch every marketing channel, spend, the email list, and a sixteen-agent content system that wrote 3,200+ Reddit threads and drove 72.5K TikTok views."],
  },
  {
    name: "Agentic Customer Support", kind: "Internal Tool", dates: "2026", to: "/support-agent",
    bullets: ["Training Hermes agents in dedicated Slack channels to answer Offerloop's support email, using the PostHog session recording behind each complaint as context."],
  },
  {
    name: "Memory Vault", kind: "Internal Tool", dates: "2026", to: "/memory-vault",
    bullets: ["Structuring PostHog session recordings and customer complaints into a knowledge graph so Claude answers support questions with real context."],
  },
];

export const SKILLS = [
  { label: "Languages", items: ["Python", "SQL", "Spanish"] },
  { label: "AI & ML", items: ["PyTorch", "LLM APIs", "RAG", "Firestore vector search", "MCP"] },
  { label: "Cloud & Data", items: ["AWS", "Google Cloud", "Vercel", "Docker", "GitHub Actions", "PostgreSQL", "Supabase", "Firebase", "Stripe"] },
  { label: "Interests", items: ["Classical piano", "soccer (Manchester United)", "skiing", "water sports", "Catan"] },
];
