import studio from "../../assets/projects/addstudio/studio.jpg";
import storyboard from "../../assets/projects/addstudio/storyboard.jpg";
import carousel from "../../assets/projects/addstudio/carousel.jpg";
import frameTitle from "../../assets/projects/addstudio/frame-title.jpg";
import frameGlobe from "../../assets/projects/addstudio/frame-globe.jpg";
import productHunt from "../../assets/projects/addstudio/videos/product-hunt.mp4";
import productHuntPoster from "../../assets/projects/addstudio/videos/product-hunt-poster.jpg";
import trueview from "../../assets/projects/addstudio/videos/trueview.mp4";
import trueviewPoster from "../../assets/projects/addstudio/videos/trueview-poster.jpg";
import yetiScout from "../../assets/projects/addstudio/videos/yeti-scout.mp4";
import yetiScoutPoster from "../../assets/projects/addstudio/videos/yeti-scout-poster.jpg";
import deskTimelapse from "../../assets/projects/addstudio/videos/desk-timelapse.mp4";
import deskTimelapsePoster from "../../assets/projects/addstudio/videos/desk-timelapse-poster.jpg";
import globe from "../../assets/projects/addstudio/videos/globe.mp4";
import globePoster from "../../assets/projects/addstudio/videos/globe-poster.jpg";
import newsHook from "../../assets/projects/addstudio/videos/news-hook.mp4";
import newsHookPoster from "../../assets/projects/addstudio/videos/news-hook-poster.jpg";
import yetiDrum from "../../assets/projects/addstudio/videos/yeti-drum.mp4";
import yetiDrumPoster from "../../assets/projects/addstudio/videos/yeti-drum-poster.jpg";
import ToolTiles from "../../components/addstudio/ToolTiles.jsx";
import tool0 from "../../assets/projects/addstudio/tools/claude.png";
import tool1 from "../../assets/projects/addstudio/tools/remotion.png";
import tool2 from "../../assets/projects/addstudio/tools/react.svg";
import tool3 from "../../assets/projects/addstudio/tools/higgsfield.png";
import tool4 from "../../assets/projects/addstudio/tools/figma.svg";
import tool5 from "../../assets/projects/addstudio/tools/typescript.svg";
import tool6 from "../../assets/projects/addstudio/tools/slidev.png";
import tool7 from "../../assets/projects/addstudio/tools/playwright.svg";
import tool8 from "../../assets/projects/addstudio/tools/ffmpeg.svg";

export default {
  id: "addstudio",
  title: "AddStudio",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "Prompt-driven ad videos for Offerloop",
  page: "#17120a",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Ad videos for people who have never edited one.",
  aside: "prompt in, ad out",
  group: "growth",
  color: "#F59E0B",
  logo: null, // TODO real mark; a lettermark renders until then
  oneLiner: "Prompt-driven ad videos for Offerloop: real screen recordings, generated b-roll, and typed scene plans rendered with Remotion. It makes video editing and video generation easy for people who have never done either.",
  status: "Internal · in use",
  started: "Jul 2026",
  platforms: ["internal"],
  role: "Builder",
  period: "2026",
  links: { live: "", repo: "https://github.com/nwittig42/offerloop-ad-studio", appStore: "", chromeStore: "" },
  HeaderExtra: ToolTiles,
  // Its card: the whole studio window, and every tool the pipeline runs on.
  // Runway has no logo file in the project yet, so it shows as a name.
  cardWhole: true,
  marks: [{ src: tool0, alt: "Claude" }, { src: tool1, alt: "Remotion" }, { src: tool2, alt: "React" }, { src: tool3, alt: "Higgsfield" }, { src: tool4, alt: "Figma" }, { src: tool5, alt: "TypeScript" }, { src: tool6, alt: "Slidev" }, { src: tool7, alt: "Playwright" }, { src: tool8, alt: "ffmpeg" }, { alt: "Runway" }],
  cardStats: [
    { value: "23", label: "Videos rendered" },
    { value: "20", label: "Stills rendered" },
  ],
  Cover: ToolTiles,
  parts: [],
  outcomes: {
    metrics: [
      { label: "Compositions", value: "43" },
      { label: "Assets in the manifest", value: "300" },
      { label: "Craft skills", value: "5" },
    ],
    summary: "23 videos and 20 stills render from one codebase: 16:9 films for YouTube and Product Hunt, 9:16 shorts, a seven-card Instagram carousel, two sets of App Store screenshots and a one-page print brochure.",
  },
  details: {
    problem: "Every ad needed a designer, an editor and a week. The team had none of the three.",
    how: "A pipeline instead of a person. Each ad is a typed scene plan: video, image, title, mock UI and end-card scenes with overlays, played by one generic Remotion player. Claude writes the plan from a prompt, Higgsfield generates the b-roll, real screen recordings are dropped in, and Remotion renders it locally. A validator fails the render if a plan references an asset that is not there. A storyboard tool and a carousel preview sit alongside for planning before anything is rendered.",
    decisions: [
      "Remotion for the final render, so re-renders are local and free and credits are only spent on new source footage",
      "A manifest entry for every asset, with its prompt and model, so edit planning works without rewatching footage",
      "Mock UI scenes written in code when Figma export was rate-limited",
      "Five craft skills for story, pacing, lighting, type and sound, so the same standards apply to every plan",
    ],
    stack: ["Remotion", "React 19", "TypeScript", "Higgsfield", "Figma MCP", "Slidev", "Playwright", "ffmpeg"],
  },
  gallery: [
    { type: "image", src: studio, alt: "Remotion Studio with an ad open", caption: "An ad open in Remotion Studio, one sequence per scene", fit: "contain" },
    // Long ads with sound wait for a click; the short silent loops play on their own.
    { type: "video", src: productHunt, poster: productHuntPoster, autoPlay: false, loop: false, caption: "The Product Hunt launch film, 44 seconds" },
    { type: "video", src: trueview, poster: trueviewPoster, autoPlay: false, loop: false, caption: "The YouTube ad, 43 seconds" },
    { type: "video", src: yetiScout, poster: yetiScoutPoster, autoPlay: false, loop: false, caption: "The Scout ad with the yeti mascot, 53 seconds" },
    { type: "video", src: deskTimelapse, poster: deskTimelapsePoster, caption: "Generated b-roll: a day at the desk, cut to ten seconds" },
    { type: "video", src: globe, poster: globePoster, caption: "The globe card from the Instagram carousel" },
    { type: "video", src: newsHook, poster: newsHookPoster, caption: "A vertical hook: generated news anchors on rejected applications" },
    { type: "video", src: yetiDrum, poster: yetiDrumPoster, caption: "The yeti mascot on drums, for a short" },
    { type: "image", src: storyboard, alt: "The storyboard tool", caption: "The storyboard tool: thirteen scenes planned before rendering", fit: "contain" },
    { type: "image", src: carousel, alt: "The carousel preview", caption: "The carousel preview, all seven Instagram cards", fit: "contain" },
    { type: "image", src: frameTitle, alt: "A title frame from the Product Hunt film", caption: "A frame from the Product Hunt launch film", fit: "contain" },
    { type: "image", src: frameGlobe, alt: "A carousel card", caption: "A rendered carousel card", fit: "contain" },
  ],
};
