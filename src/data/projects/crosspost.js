import logo from "../../assets/crosspost/icon_logo.png";
import scroll from "../../assets/projects/crosspost/scroll.mp4";
import scrollPoster from "../../assets/projects/crosspost/scroll-poster.jpg";
import hubPoster from "../../assets/crosspost/hub-alpha.png";
import hubWebm from "../../assets/crosspost/hub-alpha.webm";
import hubMp4 from "../../assets/crosspost/hub-alpha.mp4";
import shotForm from "../../assets/crosspost/shots/form.jpg";
import shotPicker from "../../assets/crosspost/shots/picker.jpg";
import shotAiDraft from "../../assets/crosspost/shots/ai-draft.jpg";
import shotAiPrice from "../../assets/crosspost/shots/ai-price.jpg";
import shotListings from "../../assets/crosspost/shots/listings.jpg";
import shotConvo from "../../assets/crosspost/shots/convo.jpg";
import shotTodo from "../../assets/crosspost/shots/todo.jpg";
import shotItem from "../../assets/crosspost/shots/item.jpg";
import RecipeDiagram from "../../components/crosspost/RecipeDiagram.jsx";
import MarketplaceRow from "../../components/crosspost/MarketplaceRow.jsx";

import mk_ebay from "../../assets/crosspost/platforms/ebay.png";
import mk_facebook_marketplace from "../../assets/crosspost/platforms/facebook_marketplace.png";
import mk_craigslist from "../../assets/crosspost/platforms/craigslist.png";
import mk_poshmark from "../../assets/crosspost/platforms/poshmark.png";
import mk_depop from "../../assets/crosspost/platforms/depop.png";
import mk_mercari from "../../assets/crosspost/platforms/mercari.png";
import mk_offerup from "../../assets/crosspost/platforms/offerup.png";

export default {
  id: "crosspost",
  title: "Crosspost",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "One photo. Agents list it, negotiate and sell it for you.",
  page: "#1c0507",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Take one photo. We list it and sell it for you.",
  aside: "eleven marketplaces at once",
  group: "products",
  color: "#EE0313",
  logo,
  oneLiner: "You take one photo of what you want to sell. Crosspost drafts the post from it, writing the listing and generating the other photos, and its agents go out and list it on eleven marketplaces. When a buyer shows interest, the agents negotiate and close the sale on your behalf.",
  status: "In development",
  award: "Hackathon project · won $1,000",
  // Logos shown on its card: some of the marketplaces it posts to.
  marks: [{ src: mk_ebay, alt: "eBay" }, { src: mk_facebook_marketplace, alt: "Facebook Marketplace" }, { src: mk_craigslist, alt: "Craigslist" }, { src: mk_poshmark, alt: "Poshmark" }, { src: mk_depop, alt: "Depop" }, { src: mk_mercari, alt: "Mercari" }, { src: mk_offerup, alt: "OfferUp" }],
  marksMore: "+4",
  started: "Jul 2026",
  platforms: ["web", "extension", "ios", "api"],
  role: "Builder",
  period: "2026",
  links: { live: "https://getcrosspost.app/", repo: "", repoPrivate: true, appStore: "", chromeStore: "" },
  HeaderExtra: MarketplaceRow,
  parts: [
    {
      id: "web",
      label: "Web app",
      lead: "Photograph it, review the AI draft, pick the marketplaces, post.",
      points: [
        "AI reads the photos and writes title, description, condition, brand, size, and picks one of 83 categories",
        "A second pass researches the price from completed sales, adjusted for condition",
        "Every buyer message in one inbox, with an AI that negotiates down to a floor price you set",
      ],
      more: "Marketplaces that cannot take the item are greyed out: Reverb only sells music gear, Chairish only furniture and decor. Mark it sold once and it comes down everywhere else.",
      media: [
        { src: shotAiDraft, alt: "AI writing the listing", caption: "AI writes the listing from the photos", step: "01" },
        { src: shotAiPrice, alt: "AI price research", caption: "Price research from comparable sales", step: "02", fit: "contain" },
        { src: shotPicker, alt: "Marketplace picker", caption: "Pick marketplaces. Ones that cannot take the item are greyed out", step: "03" },
      ],
    },
    {
      id: "extension",
      label: "Chrome extension",
      lead: "Does the typing inside the user's own signed-in browser.",
      points: [
        "Pulls a job from the server and walks 7 to 19 steps per site",
        "Passwords never leave the device and never touch the server",
        "Vanilla JS, Manifest V3, zero hardcoded selectors",
      ],
      more: "Facebook's form has no stable element IDs, only obfuscated class names that change weekly. The recipe anchors off the visible label text beside each field, which is what makes it survive their churn.",
      media: [{ src: shotListings, alt: "Inventory with per-marketplace status", caption: "Inventory with live status on every marketplace" }],
    },
    {
      id: "phone",
      label: "iPhone app",
      lead: "Same account, same listings, on a phone.",
      points: [
        "React Native, Expo SDK 57, TypeScript, NativeWind",
        "146 TypeScript files, about 300 tests",
        "Posts from the phone to Craigslist and Mercari so far: the 254-line step walker runs inside a hidden browser window",
      ],
      more: "Built screen by screen. A listing made on the phone appears on the web. The other nine marketplaces still post from the desktop extension.",
    },
    {
      id: "backend",
      label: "Backend and recipes",
      lead: "One Flask backend serves the web app, the extension and the phone.",
      points: [
        "Each marketplace's posting steps are pure JSON on the server: fix once, every user is fixed instantly",
        "10 posting recipes, 83 item categories, 637 tests",
        "eBay is the exception and is wired to its real API server-side. Claude Opus drafts, prices and negotiates",
      ],
      Extra: RecipeDiagram,
      media: [{ src: shotConvo, alt: "Unified buyer inbox", caption: "Every buyer message from every marketplace in one inbox" }],
    },
  ],
  outcomes: {
    metrics: [
      { label: "Marketplaces", value: "11" },
      { label: "Item categories", value: "83" },
      { label: "Backend tests", value: "637" },
      { label: "Posting recipes", value: "10" },
    ],
    summary: "A hackathon project that won $1,000. Not launched. Posting was tested live on four marketplaces in August 2026: Depop, Facebook Marketplace, Craigslist and Poshmark. The extension runs unpacked and is not on the Chrome Web Store yet. The phone app posts to two marketplaces so far.",
  },
  details: {
    problem: "Someone selling a couch types the same listing into five different sites, each with its own form, category tree and photo rules. Then it sells on one and they have to remember to pull it from the other four, or keep apologising to buyers about something already gone.",
    how: "Ten of the eleven marketplaces have no public API for posting. The obvious approach, headless browsers on a server, means storing users' passwords and gets fingerprinted anyway. So the work is split: the server holds each marketplace's instructions as data, and a Chrome extension does the typing inside the user's own signed-in session.",
    decisions: [
      "Recipes as JSON on the server, so a marketplace changing its form is a fix for every user at once, with no extension release",
      "Anchor Facebook's fields off visible label text, since its class names change weekly",
      "eBay through its real API, the one marketplace that needs no browser",
      "Keep the step walker free of anything Chrome-specific so the same code can run in a hidden browser window on a phone",
    ],
    stack: ["Python / Flask", "Firestore", "Google Cloud Storage", "Render", "Claude (Opus)", "React 19", "React Router", "TypeScript", "Vite", "Chrome MV3 Extension", "React Native / Expo", "NativeWind", "Stripe", "RevenueCat"],
  },
  gallery: [
    { type: "video", src: scroll, poster: scrollPoster, animateCover: true, caption: "Scrolling through getcrosspost.app" },
    { type: "video", src: hubWebm, mp4: hubMp4, poster: hubPoster, caption: "One listing fanning out to eleven marketplaces" },
    { type: "image", src: shotAiDraft, caption: "AI writes the listing from the photos" },
    { type: "image", src: shotAiPrice, caption: "Price research", fit: "contain" },
    { type: "image", src: shotForm, caption: "The listing form" },
    { type: "image", src: shotPicker, caption: "Choosing marketplaces" },
    { type: "image", src: shotListings, caption: "Inventory with per-marketplace status" },
    { type: "image", src: shotConvo, caption: "The unified buyer inbox" },
    { type: "image", src: shotItem, caption: "One item, with its status on each marketplace" },
    { type: "image", src: shotTodo, caption: "To do: what is waiting on the seller" },
  ],
};
