# Design references (7 Sept 2026)

Notes from a scrape of portfolio sites, gathered while redesigning this one. Nick's
verdicts in bold.

## Round one: well-known developer portfolios

| Site | What it is | Verdict |
|---|---|---|
| brittanychiang.com | Dark navy, name and nav pinned left, projects scroll on the right as rows with thumbnail, blurb, tech tags. | **Sucks.** |
| joshwcomeau.com | Light sky blue, illustrated clouds, pink section labels, blog-first. | **Sucks.** |
| leerob.com | White, serif type, big painted illustration on the right, plain lists of notes and posts. | **Sucks.** |
| ryo.lu | Huge black type on white, monospace lists, brutalist, almost no content. | **Sucks.** |
| adhamdannaway.com | White, black nav bar, split headshot hero (half photo, half painted), text below. | **Not bad. Liked the photo-led hero. Too artsy.** |

Also loaded but not shown: rauno.me (blank), paco.me (one paragraph), emilkowal.ski (text list),
brianlovin.com (avatar plus writing list), delba.dev (serif two column), jhey.dev (serif hero,
red links), dennissnellenberg.com and cassie.codes (loading screens / closed), linusrogge.com (mono text).

## Round two: product manager and software engineer portfolios

| Site | What it is | Verdict |
|---|---|---|
| kanesherwell.com (PM) | Pale sage page, big name left, cutout headshot on dark green shapes, two stat callouts hanging off the photo, one green button. Work section is a logo wall. | Shown as option 1. |
| adrianhiotis.com (PM) | Black nav bar with wordmark, full-width black and white photo hero with the name overlaid, white About section, outlined resume button, black footer. | **Liked it. Wants it with some colour.** |
| taewoongseo.com (PM, founder) | White, memoji, two-column grid of product screenshot cards with title, role, one line. Then a logo row of experience. | Best project grid of the set. |
| tomweightman.com (SWE, Figma) | White, centred name, black and white photo beside a short bio, big brand tiles per company. | Clean but plain. |
| scotthanford.com (growth PM) | Cream page, giant bold headline "I build products and grow them.", one orange accent, About column plus Now / Previously lists, dark "Let's talk" footer. | **Wants the headline.** |

Also loaded: samdickie.me (cartoon avatar on gradient), samfrons.com (cutout photo, serif),
christineluc.com (serif intro, product screenshot on peach band), julianozen.com (serif, grey button),
arshin.me (black, huge sans), christinemunar.com (black, marquee name), tamalsen.dev (3D hero),
nicolasbackal.com (round headshot, serif intro, lazy loads).

## What Nick said about ours

- The dark version with per-project colour washes: "so unbelievably ugly", "looks very AI generated".
- Wants more colour than the original near-black site, but not the tinted-card version.
- Keep some of what we have; kill the AI-generated feel.

## Direction agreed

Adrian Hiotis structure with colour, Scott Hanford's headline, Taewoong Seo's project grid.

## What was built (7 Sept 2026, evening)

Adrian Hiotis structure, Scott Hanford headline, Taewoong Seo project grid, with the
anthropics `frontend-design`, `design-taste-frontend`, and `impeccable` skills applied.

- Palette from the headshot: navy `#0F1C2E` (suit) for the nav, hero and footer, cardinal
  `#A6192E` (tie, and USC) as the one accent, white page, cool greys. No cream, no purple.
- One typeface, Archivo, 900 for the headline, 400 to 700 elsewhere. No monospace.
- Removed: the mesh background, particles, grain, per-card tilt and spotlight, glows,
  gradient text, numbered section labels, uppercase mono eyebrows, the scroll cue, the
  numbers strip, per-route page transitions, per-section reveal animations. The hero has
  the only entrance animation on the site.
- Home: split hero (headline left, colour photo right), About and Now columns, project
  cards as screenshot plus title, role, one line. Projects page: wide alternating rows.
  Project pages and About restyled to match. Footer: "Let's talk." on navy.
- Hero: layered navy gradient with a cardinal glow that drifts slowly; the photo dissolves into it. Platform tags restored on home cards.
- Scroll: a fixed colour field of three navy, cardinal and slate washes that drift with scroll progress; a cardinal progress line under the nav; a slight parallax on each project cover. All driven by Motion useScroll, all off under reduced motion.
- Background, round two: washes doubled in strength, two outlined rings (one dashed cardinal) that turn and travel with scroll, an outlined watermark of each group name behind its cards, and cards and headings that rise in on first view. Horizontal overflow clipped on main.
