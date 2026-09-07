import logo from "../../assets/projects/offerloop/icon.png";
import ext from "../../assets/chromeextension.png";
import prompt from "../../assets/findpeopleprompt.png";
import results from "../../assets/spreadsheetoloop.png";
import gmail from "../../assets/emailscreenshot.png";
import site from "../../assets/offerloopwebsite.png";

export default {
  id: "offerloop",
  title: "Offerloop",
  group: "products",
  color: "#4F8EF7",
  logo,
  oneLiner: "An AI job-search assistant for college students. Finds the jobs, applies, emails the right people, preps for interviews.",
  status: "Live · 8,000+ users",
  started: "Aug 2025",
  platforms: ["web", "ios", "extension", "mcp", "site"],
  role: "Co-Founder & CEO",
  period: "Aug 2025 – Present",
  links: { live: "https://offerloop.ai", repo: "", store: "" },
  parts: [
    {
      id: "mcp",
      label: "MCP",
      lead: "An MCP server so Claude and other agents can network on the student's behalf.",
      points: [
        "find_contacts: who to reach at a target company",
        "get_company_intel: firm overview and alumni density at your school",
        "draft_outreach: a personalised cold email, written into Gmail with the resume attached",
      ],
      more: "Anonymous use is free with daily limits. Sign in with OAuth and connect Gmail, and drafts land in your own account ready to send.",
    },
    {
      id: "extension",
      label: "Chrome extension",
      lead: "Sits on LinkedIn and pulls up contact details without leaving the page.",
      points: ["Built from scratch on Manifest V3", "Live on the Chrome Web Store", "Passed multiple compliance reviews"],
      media: [{ src: ext, alt: "Extension overlay on LinkedIn", caption: "Overlay on LinkedIn profiles and search results" }],
    },
    {
      id: "website",
      label: "Website",
      lead: "offerloop.ai carries the pitch, pricing and sign-up.",
      points: ["Free, Pro and Elite tiers", "Stripe checkout", "App Store download"],
      cta: { href: "https://offerloop.ai", label: "Visit offerloop.ai ↗" },
      media: [{ src: site, alt: "offerloop.ai homepage", caption: "offerloop.ai, September 2026" }],
    },
    {
      id: "app",
      label: "App",
      lead: "Search in plain English, get real contacts, get a personal email for each one already drafted in Gmail.",
      points: ["Search by role, company and school", "Contacts drawn from 1.5B+ profiles", "Search to sent in under two minutes. Also on iOS"],
      more: "Agentic workflows pull from several data sources per query and write each email against the contact's actual background.",
      media: [
        { src: prompt, alt: "Natural language search", caption: "Search by role, company and school", step: "01" },
        { src: results, alt: "Contact results", caption: "Results, ready for outreach", step: "02" },
        { src: gmail, alt: "Drafts in Gmail", caption: "Drafts land in the user's own Gmail", step: "03" },
      ],
    },
  ],
  outcomes: {
    metrics: [
      { label: "Users", value: "8,000+" },
      { label: "Raised", value: "$55K" },
      { label: "MRR", value: "$4,500" },
      { label: "Free to paid", value: "20%" },
    ],
    summary: "8,000+ users and $55,000 raised. First of 255 startups at the New Venture Seed Competition. UC Berkeley LAUNCH Accelerator, Spring 2026. Three-person founding team; I run product, pricing and go-to-market.",
  },
  details: {
    problem: "Students were juggling LinkedIn, spreadsheets and Gmail with no single workflow: find a person, write a cold email from scratch, remember who you contacted.",
    how: "One loop. Search in plain English, get contacts from 1.5B+ profiles, get a personalised email drafted into your own Gmail, track it. The same backend serves the web app, the iOS app, the Chrome extension and the MCP server.",
    decisions: [
      "50+ customer discovery interviews during LAUNCH set the roadmap; 100+ iterations since",
      "Chrome extension built from scratch on MV3 and published after multiple compliance reviews",
      "Free / Pro / Elite pricing that converts 20% of free users",
      "An MCP server so agents can use Offerloop without the UI",
    ],
    stack: ["React", "TypeScript", "Python Flask", "Firebase", "People Data Labs API", "OpenAI", "Stripe", "Chrome Extension (MV3)", "MCP"],
  },
  gallery: [
    { type: "image", src: prompt, caption: "Natural language search" },
    { type: "image", src: results, caption: "Contact results" },
    { type: "image", src: gmail, caption: "AI-drafted emails in Gmail" },
    { type: "image", src: ext, caption: "Chrome extension on LinkedIn" },
    { type: "image", src: site, caption: "offerloop.ai" },
  ],
};
