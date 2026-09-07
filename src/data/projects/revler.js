import logo from "../../assets/Revler Logo.jpg";
import hero from "../../assets/revlerimage.png";
import ui from "../../assets/revlerinterface.jpg";
import concert from "../../assets/revleratconcert.png";
import watershed from "../../assets/watershed.jpeg";

export default {
  id: "revler",
  title: "Revler",
  group: "products",
  color: "#F43F5E",
  logo,
  logoFit: "contain",
  logoBg: "#000",
  oneLiner: "Meet people nearby at concerts and festivals. Launched on the App Store with Watershed Music Festival. 1,300 downloads in two days.",
  status: "Done",
  started: "Jul 2025",
  platforms: ["ios"],
  role: "Builder",
  period: "2025",
  links: { live: "", repo: "", store: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Downloads in two days", value: "1,300" },
      { label: "Connections at events", value: "74" },
      { label: "Festival partner", value: "Watershed" },
    ],
    summary: "Published to the Apple App Store and launched through a partnership with Watershed Music Festival, which drove 1,300 downloads in the first two days. After the season the app was wound down, a deliberate call after taking it from idea to store to real users at a live event.",
  },
  details: {
    problem: "At a festival you're surrounded by thousands of people with shared interests and no good way to meet the one standing near you. Dating and social apps are built for days, not the few hours you actually have.",
    how: "Geolocation matching that only surfaces people within a set radius, and a swipe, match, meet flow tuned for speed in a loud, crowded environment.",
    decisions: [
      "Concerts create high-intent social moments that existing apps ignore",
      "Radius-limited matching so every match is someone you can actually walk to",
      "Ship to the App Store and test with a real festival partner rather than a campus beta",
      "Wound it down after the season once the pilot had answered the question",
    ],
    stack: ["React Native", "Geolocation API", "Firebase"],
  },
  gallery: [
    { type: "image", src: hero, caption: "Revler" },
    { type: "image", src: ui, caption: "Swipe by vicinity at live events" },
    { type: "image", src: concert, caption: "Watershed Music Festival activation" },
    { type: "image", src: watershed, caption: "Watershed Music Festival" },
  ],
};
