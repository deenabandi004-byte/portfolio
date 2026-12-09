// Validates the project data files. Run: node scripts/check-data.mjs
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { PROJECTS } = await server.ssrLoadModule("/src/data/projects/index.js");
const { GROUPS } = await server.ssrLoadModule("/src/data/site.js");

const errors = [];
const ids = new Set();
const groupIds = new Set(GROUPS.map((g) => g.id));

if (PROJECTS.length !== 10) errors.push(`expected 10 projects, got ${PROJECTS.length}`);
for (const p of PROJECTS) {
  if (ids.has(p.id)) errors.push(`duplicate id ${p.id}`);
  ids.add(p.id);
  if (!/^[a-z0-9-]+$/.test(p.id)) errors.push(`bad id ${p.id}`);
  if (!groupIds.has(p.group)) errors.push(`${p.id}: unknown group ${p.group}`);
  for (const k of ["title", "oneLiner", "status", "color"]) if (!p[k]) errors.push(`${p.id}: missing ${k}`);
  if (!("logo" in p)) errors.push(`${p.id}: logo must be set (an import or null)`);
  if (!p.started) errors.push(`${p.id}: missing started`);
  if (!Array.isArray(p.platforms) || !p.platforms.length) errors.push(`${p.id}: platforms must be a non-empty array`);
  if (!p.links || !["live", "repo", "store"].every((k) => typeof p.links[k] === "string")) errors.push(`${p.id}: links must have live/repo/store strings`);
  for (const part of p.parts || []) if (!part.id || !part.label || !part.lead || !Array.isArray(part.points)) errors.push(`${p.id}: part ${part.id} incomplete`);
  for (const g of p.gallery || []) if (!["image", "video"].includes(g.type) || !g.src) errors.push(`${p.id}: bad gallery item`);
  if (p.draft && p.outcomes?.metrics?.length) errors.push(`${p.id}: drafts must not have metrics`);
  const text = JSON.stringify(p, (k, v) => (typeof v === "function" ? undefined : v));
  if (text.includes("—")) errors.push(`${p.id}: em dash in copy`);
}
for (const g of GROUPS) if (!PROJECTS.some((p) => p.group === g.id)) errors.push(`group ${g.id} has no projects`);

await server.close();
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`ok: ${PROJECTS.length} projects, ${GROUPS.length} groups`);
