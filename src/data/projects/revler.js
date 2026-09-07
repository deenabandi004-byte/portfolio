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
  oneLiner: "Meet people nearby at concerts and festivals. Shipped to the App Store, piloted at Watershed, sunset after the season.",
  status: "Sunset after pilot",
  role: "Builder",
  period: "2025",
  links: { live: "", repo: "", store: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Downloads, festival season", value: "1,000+" },
      { label: "Connections at events", value: "74" },
      { label: "Festival partner", value: "Watershed" },
    ],
    summary: "Published to the Apple App Store and piloted with Watershed Music Festival. After validating the idea and gathering what the pilot taught, the app was sunset post-season, a deliberate decision after taking it through the full lifecycle from idea to store to real users.",
  },
  details: {
    problem: "At a festival you're surrounded by thousands of people with shared interests and no good way to meet the one standing near you. Dating and social apps are built for days, not the few hours you actually have.",
    how: "Geolocation matching that only surfaces people within a set radius, and a swipe, match, meet flow tuned for speed in a loud, crowded environment.",
    decisions: [
      "Concerts create high-intent social moments that existing apps ignore",
      "Radius-limited matching so every match is someone you can actually walk to",
      "Ship to the App Store and test with a real festival partner rather than a campus beta",
      "Sunset after the season once the pilot had answered the question",
    ],
    stack: ["React Native", "Geolocation API", "Firebase"],
  },
  gallery: [
    { type: "image", src: hero, caption: "Revler" },
    { type: "image", src: ui, caption: "Swipe by vicinity at live events" },
    { type: "image", src: concert, caption: "Watershed Music Festival activation" },
    { type: "image", src: watershed, caption: "Watershed" },
  ],
};
