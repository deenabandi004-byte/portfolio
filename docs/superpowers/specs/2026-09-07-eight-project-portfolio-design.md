# Eight-project portfolio: design

Date: 7 Sept 2026. Approved in conversation.

## Goal

Turn the single-page portfolio into a small site: a home page with Nick's bio and eight projects in three groups, an About page, and one page per project that a visitor can tap into to see everything about it. Add scroll-driven background animation and a large black-and-white headshot.

## Pages

| Route | Page |
|---|---|
| `/` | Home: nav, hero (bio + headshot), numbers strip, eight project cards in three groups, footer |
| `/about` | About: longer story, timeline, degrees, resume download, headshot |
| `/:projectId` | Project page, one per project, same five parts every time |

Nav on every page: NW mark (home), Projects (home, scrolls to the index), About, Resume (`/resume.pdf`), then GitHub, LinkedIn, email icons. Footer repeats the three links.

Routing: `react-router-dom` with `BrowserRouter`. SPA fallback files for the two likely hosts (`vercel.json` rewrite, `public/_redirects` for Netlify). Unknown routes render a small "not found" page with a link home.

## The eight projects

Groups and order are fixed. Ids are the URL slugs.

**Products** (built for other people to use)
1. `offerloop` Offerloop. Parts: MCP, Chrome extension, Website, App.
2. `crosspost` Crosspost. Parts: Web app, Chrome extension, iPhone app, Backend and recipes.
3. `revler` Revler. No parts.

**Growth tools** (built to market and run the business)
4. `addstudio` AddStudio. Parts: Shortcut, Website, Internal tool.
5. `marketing-tracker` Marketing Tracker. No parts.

**Customer systems** (make the product serve customers better)
6. `memory-vault` Memory Vault. Placeholder.
7. `mirror` Mirror. Placeholder.
8. `support-agent` Agentic Customer Support System. Placeholder.

The 16-agent Marketing System is not a card. Its outcome numbers appear on the Marketing Tracker page as context.

**Placeholders.** Memory Vault, Mirror and Support have a visible "Draft" tag on the card and page header, one line of copy from Nick's description (Mirror and Support: "Description coming"), no outcomes numbers, empty gallery with a dashed "media coming" tile. Every text field that is invented rather than sourced is marked `TODO` in the data file so it is easy to find.

## Project data model

One file per project in `src/data/projects/<id>.js`, exported through `src/data/projects/index.js` in display order. Shape:

```js
{
  id, title, group,            // group: "products" | "growth" | "customer"
  oneLiner,                    // one sentence, card and page header
  status,                      // short label, e.g. "Live · 840 users", "In development", "Sunset after pilot", "Internal", "Draft"
  draft: false,                // true renders the Draft tag and placeholder blocks
  color, logo,                 // accent hex, imported image
  role, period,
  links: { live: "", repo: "", store: "" },   // blank hides the button
  parts: [ { id, label, lead, points: [], more, media: [] } ],  // optional; fewer than 2 parts renders no tabs
  outcomes: { metrics: [ { label, value } ], summary },          // metrics optional
  details: { problem, how, decisions: [], stack: [] },
  gallery: [ { type: "image" | "video", src, poster, caption } ],
}
```

Media rules: images imported from `src/assets/projects/<id>/`; videos served from `public/media/<id>/` (mp4 or webm, with a poster image) so large files stay out of the bundle. Gallery items open in the existing lightbox; videos play inline with controls.

## Project page

Five parts, always in this order, each with a mono uppercase label:

1. **Header.** Group label, role and period, status pill, logo and title, one-liner, buttons: Visit (links.live), Repo (links.repo), App Store or Web Store (links.store). Blank links hide their button.
2. **Parts.** Tabs, one per part: lead sentence, three points, optional "More" toggle, media grid. Reuses the existing TabbedProject behaviour. Hidden when fewer than two parts.
3. **Outcomes.** Metric cards (two to four) and a two or three sentence summary.
4. **Details.** Collapsed by default behind a "More about how it works" toggle. Problem, How it works, Key decisions (numbered), Stack pills.
5. **Gallery.** Grid of images and videos with captions. Empty state for drafts.

Bottom: previous and next project (in display order, wrapping) and a back-to-projects link.

## Home page

- **Hero.** Left: eyebrow, headline "I build products, then get them into people's hands.", bio paragraph, buttons (Get in touch, Resume, GitHub, LinkedIn). Right: headshot at about twice its current size (target 520px square on desktop, full column width on mobile), `filter: grayscale(1)`, colour fades in on hover, slight parallax and scale tied to scroll.
- **Numbers strip.** Four figures that count up on first view: 840 active users, $4.5K MRR, 11 marketplaces, 8 projects.
- **Index.** Three group headers (numbered, title, one-line blurb) each followed by its cards. Card: logo, title, one-liner, status pill, arrow. Cursor spotlight and a small tilt. Whole card is a link to the project page.
- **Footer.**

## About page

Headshot (black and white), a short essay in three paragraphs (who, what I keep building, what I'm studying), a vertical timeline (Education Bear 2021, Wittig Restoration 2023, People Data Labs 2025, Offerloop 2025, Crosspost 2026, USC 2027), a Resume button. Copy drawn from the resume; nothing new invented.

## Animation

Library: `motion` (framer-motion). Every effect is disabled when `prefers-reduced-motion` is set.

- **Colour-shifting background.** The fixed mesh background keeps its current layers and adds one large radial glow whose colour interpolates to the accent of the section currently in view (each group and each card reports its colour when it crosses the middle of the viewport). On project pages it is the project's colour.
- **Reveal.** Sections and cards enter with opacity 0, `translateY(24px)`, `blur(8px)` to sharp, staggered by 60ms. Replaces the current StaggerWrap.
- **Headshot parallax.** Scroll-linked `y` and `scale` on the hero image.
- **Count-up.** Numbers strip counts from 0 on first intersection.
- **Spotlight cards.** Radial highlight follows the cursor over each card; 2 to 3 degree tilt.
- **Page transitions.** Fade and 12px slide between routes; scroll resets to top on navigation.

The existing grain, particles and parallax blobs stay.

## Code layout

```
src/
  main.jsx                 router + providers
  App.jsx                  routes, page transition wrapper, ScrollToTop
  data/
    site.js                links, bio copy, numbers strip, groups
    projects/              one file per project + index.js
  pages/
    Home.jsx  About.jsx  Project.jsx  NotFound.jsx
  components/
    Nav.jsx  Footer.jsx  Background.jsx  Reveal.jsx  Headshot.jsx
    ProjectCard.jsx  GroupHeader.jsx  Tabs.jsx  Outcomes.jsx  Details.jsx  Gallery.jsx  Lightbox.jsx
    MetricCard.jsx  StatusPill.jsx  TechPill.jsx  IconLink.jsx  CountUp.jsx  Spotlight.jsx
  styles/tokens.js         colours, fonts, shared inline style objects
  index.css                resets, keyframes, media queries
```

`src/porfolio.jsx` is deleted once its content has moved. Crosspost's diagram and marketplace row become `components/crosspost/` used only by that project's parts.

## Content sources

- Offerloop, Crosspost, Revler: existing portfolio copy and the Crosspost brief.
- Offerloop MCP tab: the Offerloop MCP server's own description (find_contacts, get_company_intel, draft_outreach; drafts land in Gmail with resume attached when signed in).
- AddStudio internal tool: `~/Desktop/offerloop-ad-studio/CLAUDE.md` (Remotion + Higgsfield + Figma ad pipeline, storyboard tool, Slidev decks). Shortcut and Website parts are placeholders marked TODO.
- Marketing Tracker: `~/offerloop-marketing-dashboard/README.md` (nine views, connectors in mock/live mode, DataStore interface, command palette).
- Resume stays as built today.

## Verification

- `npx eslint` clean apart from nothing new; `vite build` passes.
- Puppeteer script (already in scratchpad) extended to visit `/`, `/about`, and all eight project pages at 1440 and 400 wide, screenshots reviewed.
- Reduced-motion checked once by emulating the media feature.
- Every link on the home page resolves to a route; no console errors.

## Out of scope

GitHub repo transfers and visibility (Nick and Deena handle these). Exporting Screen Studio recordings. Any change to the resume.
