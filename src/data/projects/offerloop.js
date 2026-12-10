import logo from "../../assets/projects/offerloop/mark.png";
import ext from "../../assets/chromeextension.png";
import gmail from "../../assets/emailscreenshot.png";
import site from "../../assets/projects/offerloop/site.jpg";
import pricing from "../../assets/projects/offerloop/pricing.jpg";
import find from "../../assets/projects/offerloop/find.jpg";
import contacts from "../../assets/projects/offerloop/contacts.jpg";
import mcpShot from "../../assets/projects/offerloop/mcp.jpg";
import newbrand from "../../assets/projects/offerloop/newbrand.jpg";
import logoAnimation from "../../assets/projects/offerloop/logo-animation.mp4";
import logoAnimationPoster from "../../assets/projects/offerloop/logo-animation-poster.jpg";
import swipeToEmail from "../../assets/projects/offerloop/swipe-to-email.mp4";
import extensionDemo from "../../assets/projects/offerloop/extension-demo.mp4";
import testimonials from "../../assets/projects/offerloop/testimonials.mp4";
import AppStoreShots from "../../components/offerloop/AppStoreShots.jsx";
import Story from "../../components/offerloop/Story.jsx";
import connector from "../../assets/projects/offerloop/claude-connector.mp4";
import connectorPoster from "../../assets/projects/offerloop/claude-connector-poster.jpg";
import extensionDemoPoster from "../../assets/projects/offerloop/extension-demo-poster.jpg";
import testimonialsPoster from "../../assets/projects/offerloop/testimonials-poster.jpg";
import launchCheque from "../../assets/projects/offerloop/linkedin/launch-1.jpg";
import launchCohort from "../../assets/projects/offerloop/linkedin/launch-3.jpg";
import pitchNight from "../../assets/projects/offerloop/linkedin/semester-2.jpg";
import team from "../../assets/projects/offerloop/linkedin/semester-3.jpg";

export default {
  id: "offerloop",
  title: "Offerloop",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "Professional networks for college students",
  page: "#0b1f5c",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "A professional network, built from the clubs you're already in.",
  aside: "one swipe drafts the email",
  group: "products",
  color: "#4F8EF7",
  logo,
  oneLiner: "Offerloop builds a college student's professional network out of what they already belong to. It matches them with alumni from their own clubs, teams and chapters, and drafts the email that opens with what they share.",
  status: "Live · 4,100+ users",
  started: "Aug 2025",
  platforms: ["web", "ios", "extension", "mcp", "site"],
  role: "Co-Founder & CEO",
  award: "1st of 255 · New Venture Seed Competition",
  period: "Aug 2025 to Present",
  links: { live: "https://www.offerloop.ai/", repo: "https://github.com/nwittig42/Final_offerloop", appStore: "https://apps.apple.com/us/app/offerloop/id6789441106", chromeStore: "https://chromewebstore.google.com/detail/offerloop/aabnjgecmobcnnhkilbeocggbmgilpcl" },
  Story,
  storyLabel: "What it does",
  partsLabel: "The product",
  parts: [
    {
      id: "app",
      label: "App",
      lead: "A feed of alumni you actually share something with. Swipe right on one, and a personal email to them is drafted in your Gmail.",
      points: [
        "Join the alumni networks of the clubs, chapters and programs you belong to",
        "A matching feed ranks the people best placed to help, with the reason each one surfaced",
        "One swipe finds their contact details and drafts the email, leading with what you share",
        "Every conversation tracked from sent to reply. On the web and on iOS",
      ],
      more: "You can also search in plain English by role, company and school. Verified emails come from a shared warehouse first and outside lookups second, and each draft is written against the contact's actual background. Scout, the in-app assistant, walks a new user through their first email.",
      Extra: AppStoreShots,
      media: [
        { src: find, alt: "The Find page", caption: "Recommended people, each tagged with why they match", step: "01", fit: "contain" },
        { src: gmail, alt: "Drafts in Gmail", caption: "Drafts land in the student's own Gmail", step: "02" },
        { src: contacts, alt: "The Contacts pipeline", caption: "Every contact tracked from saved to offer", step: "03", fit: "contain" },
      ],
    },
    {
      id: "extension",
      label: "Chrome extension",
      lead: "A side panel on LinkedIn and the job boards that pulls up the right people and the open roles without leaving the page.",
      points: ["Works on LinkedIn, Greenhouse, Lever, Workday, Indeed and Handshake", "A Job tab reads the posting you have open and lists the company's other roles", "Built from scratch on Manifest V3 and live on the Chrome Web Store"],
      media: [
        { type: "video", src: extensionDemo, poster: extensionDemoPoster, autoPlay: true, ratio: "1200 / 680", alt: "The Offerloop extension finding people on a company's LinkedIn page", caption: "Finding people from a company's LinkedIn page" },
        { src: ext, alt: "Extension overlay on a LinkedIn profile", caption: "On a profile: find the email and draft in one click" },
      ],
    },
    {
      id: "mcp",
      label: "MCP",
      lead: "Offerloop is a connector inside Claude, so an agent can do the networking on the student's behalf.",
      points: [
        "find_contacts: who to reach at a target company",
        "get_company_intel: firm overview and alumni density at your school",
        "draft_outreach: a personalised email, written into Gmail with the resume attached",
      ],
      more: "Sign in with OAuth and connect Gmail, and drafts land in your own account ready to send. The app has setup pages for Claude and ChatGPT.",
      media: [
        { type: "video", src: connector, poster: connectorPoster, ratio: "16 / 9", alt: "Launch video for the Offerloop connector in Claude", caption: "The launch video for the Claude connector" },
        { src: mcpShot, alt: "The MCP setup page", caption: "Setup pages for Claude and ChatGPT", fit: "contain" },
      ],
    },
    {
      id: "website",
      label: "Website",
      lead: "offerloop.ai carries the pitch, pricing and sign-up.",
      points: ["Free, Pro and Elite tiers", "Stripe checkout", "App Store download"],
      cta: { href: "https://offerloop.ai", label: "Visit offerloop.ai ↗" },
      media: [
        { src: newbrand, alt: "The new Offerloop landing page", caption: "The rebrand in progress: new landing page, not live yet", fit: "contain" },
        { src: site, alt: "offerloop.ai homepage", caption: "offerloop.ai, November 2026", fit: "contain" },
        { src: pricing, alt: "Pricing page", caption: "Free, Pro and Elite, with half off for a .edu email", fit: "contain" },
      ],
    },
  ],
  outcomes: {
    metrics: [
      { label: "Users", value: "4,100+", headline: true },
      { label: "Raised", value: "$65,000", headline: true },
      { label: "MRR", value: "$7,000", headline: true },
    ],
    summary: "4,100+ users and $65,000 raised. First of 255 startups at the New Venture Seed Competition. UC Berkeley LAUNCH Accelerator, Spring 2026. We then pivoted distribution from signing up students one at a time to partnering with organizations, and 52 signed with us in the first month. Three-person founding team; I run product, pricing and go-to-market.",
  },
  details: {
    problem: "A student's cold messages go to strangers who have no reason to care. The people who would reply are the ones who share something with them, a chapter, a team, a program, and nothing lets a student find those people. LinkedIn doesn't know what fraternity you were in.",
    how: "Partner orgs bring their alumni networks in, and students join the ones they belong to. A matching algorithm ranks alumni by what they share with the student and where the student wants to go. One swipe finds the contact details and drafts a personal email into the student's own Gmail, and every conversation is tracked from sent to reply. The same backend serves the web app, the iOS app, the Chrome extension and the MCP server.",
    decisions: [
      "Pivoted distribution from reaching students one at a time to partnering with organizations: 52 signed in the first month",
      "50+ customer discovery interviews during LAUNCH set the roadmap; 100+ iterations since",
      "Chrome extension built from scratch on MV3 and published after multiple compliance reviews",
      "Free / Pro / Elite pricing and packaging",
      "An MCP server so agents can use Offerloop without the UI",
      "A shared verified-email warehouse checked before any paid lookup, so a found email is paid for once",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Python Flask", "Firebase", "Redis", "OpenAI", "Anthropic", "FullEnrich", "Gmail API", "Browserbase", "Stripe", "RevenueCat", "React Native / Expo", "Chrome Extension (MV3)", "MCP", "PostHog"],
  },
  // After the logo animation, the card cover plays these in order, then loops.
  coverReel: [
    { src: swipeToEmail, fit: "contain" },
    { src: extensionDemo, fit: "cover" },
    { src: testimonials, fit: "cover" },
  ],
  gallery: [
    { type: "video", src: logoAnimation, poster: logoAnimationPoster, animateCover: true, caption: "Logo animation" },
    { type: "image", src: launchCheque, alt: "The three co-founders holding a prize cheque at UC Berkeley LAUNCH", caption: "Third prize at UC Berkeley LAUNCH" },
    { type: "image", src: launchCohort, alt: "The LAUNCH Accelerator cohort on stage", caption: "The LAUNCH cohort on demo day" },
    { type: "image", src: team, alt: "The three co-founders at their desks", caption: "The three of us, first semester of building" },
    { type: "image", src: pitchNight, alt: "Pitching Offerloop at an evening event", caption: "Pitching it early on" },
    { type: "video", src: testimonials, poster: testimonialsPoster, caption: "What students said" },
  ],
};
