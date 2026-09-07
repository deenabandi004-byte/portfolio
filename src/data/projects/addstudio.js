
export default {
  id: "addstudio",
  title: "AddStudio",
  group: "growth",
  color: "#F59E0B",
  logo: null, // TODO real mark; a lettermark renders until then
  oneLiner: "Prompt-driven ad videos for Offerloop: real screen recordings, generated hooks and voiceover, rendered with Remotion.",
  status: "Internal · in use",
  started: "Jul 2026",
  platforms: ["shortcut", "site", "internal"],
  role: "Builder",
  period: "2026",
  links: { live: "", repo: "", store: "" },
  parts: [
    {
      id: "shortcut",
      label: "Shortcut",
      draft: true,
      lead: "Description coming.",
      points: ["TODO what the shortcut does", "TODO where it runs", "TODO what it produces"],
    },
    {
      id: "website",
      label: "Website",
      draft: true,
      lead: "Description coming.",
      points: ["TODO what the site is for", "TODO who uses it", "TODO status"],
    },
    {
      id: "tool",
      label: "Internal tool",
      lead: "Prompt Claude in plain English. It orchestrates brand assets from Figma, generated video and audio from Higgsfield, local screen recordings, and Remotion for composition and rendering.",
      points: [
        "Three outputs: a 60 to 90 second YouTube ad, a 2 to 5 minute explainer, and vertical cutdowns for Reels and Shorts",
        "Typed scene plans. The asset validator fails a render if anything referenced is missing",
        "A storyboard tool and Slidev deck export built alongside",
      ],
      more: "Renders are local and free, so iteration happens in Remotion and credits are spent only on new source material. Five craft skills distilled from Google launch films guide story, pacing, lighting, type and sound.",
    },
  ],
  outcomes: {
    metrics: [
      { label: "Output formats", value: "3" },
      { label: "Craft skills", value: "5" },
    ],
    summary: "TODO outcome numbers once the first ads have run.",
  },
  details: {
    problem: "Every ad needed a designer, an editor and a week. The team had none of the three.",
    how: "A pipeline instead of a person. Claude reads a script, pulls brand tokens from Figma, generates b-roll and voiceover, drops screen recordings into typed scene plans, and Remotion renders every aspect ratio from one plan.",
    decisions: [
      "Remotion for the final render so re-renders are free and on-brand",
      "A manifest entry for every asset so edit planning works without rewatching footage",
      "Mock UI scenes in code when Figma export was rate-limited",
    ],
    stack: ["Remotion", "TypeScript", "Higgsfield", "Figma MCP", "Slidev", "ffmpeg"],
  },
  gallery: [],
};
