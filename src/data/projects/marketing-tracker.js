import home from "../../assets/projects/marketing-tracker/home.jpg";
import channels from "../../assets/projects/marketing-tracker/channels.jpg";
import calendar from "../../assets/projects/marketing-tracker/calendar.jpg";
import connectors from "../../assets/projects/marketing-tracker/connectors.jpg";
import palette from "../../assets/projects/marketing-tracker/palette.jpg";

export default {
  id: "marketing-tracker",
  title: "Marketing Tracker",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "Every marketing channel on one dashboard",
  page: "#06150f",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "The dashboard three co-founders check every day.",
  aside: "every channel, one screen",
  group: "growth",
  color: "#10B981",
  logo: null, // TODO real mark; a lettermark renders until then
  oneLiner: "The internal dashboard the three co-founders use to watch every marketing channel, the email list, spend, and the content calendar.",
  status: "Internal · daily use",
  started: "Jun 2026",
  platforms: ["internal", "web"],
  role: "Builder",
  period: "2026 to Present",
  links: { live: "", repo: "", repoPrivate: true, appStore: "", chromeStore: "" },
  parts: [],
  // What its card shows: the results of the marketing it tracks.
  cardStats: [
    { value: "3,200+", label: "Reddit threads tracked" },
    { value: "72.5K", label: "TikTok views tracked" },
    { value: "14", label: "Channels on one screen" },
  ],
  outcomes: {
    metrics: [
      { label: "Views", value: "10" },
      { label: "Channels tracked", value: "14" },
      { label: "Site visits tracked", value: "10K+" },
    ],
    summary: "Watches the output of a sixteen-agent marketing system that wrote 3,200+ Reddit threads and drove 72.5K TikTok views, plus the paid channels. Every number carries a badge saying where it came from.",
  },
  details: {
    problem: "Three founders, a dozen channels, and no shared view of who was joining the email list, what content was due, or what each channel cost.",
    how: "Ten views grouped as Pulse, Marketing and System: Home, Money, Product, Lifecycle, Email list, Channels, SEO, Calendar, Connectors and Settings. Five scheduled jobs sync Stripe, Mercury, PostHog, Search Console and the product's user count into Firestore every six hours, so the dashboard never waits on a live API. The social and ad platforms have connectors that run on sample data until a key is added server-side. Sign-in is Google, limited to the three founders.",
    decisions: [
      "The UI talks only to a DataStore interface: it started on local storage and moved to Firestore with no rewrite",
      "Connectors are sync jobs, not live calls, so one broken platform never takes down the others",
      "Command palette and keyboard shortcuts, because founders live in it daily",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Recharts", "Firebase Auth, Firestore and Functions", "Stripe API", "Mercury API", "PostHog API", "Search Console API"],
  },
  gallery: [
    { type: "image", src: home, alt: "The Home view", caption: "Home, shown here on sample data: the four numbers that matter and subscribers by source", fit: "contain" },
    { type: "image", src: channels, alt: "The Channels view", caption: "Channels: sign-ups and views for each of fourteen channels (sample data)", fit: "contain" },
    { type: "image", src: calendar, alt: "The content calendar", caption: "The content calendar", fit: "contain" },
    { type: "image", src: connectors, alt: "The Connectors view", caption: "Connectors, each badged with where its numbers come from", fit: "contain" },
    { type: "image", src: palette, alt: "The command palette", caption: "The command palette", fit: "contain" },
  ],
};
