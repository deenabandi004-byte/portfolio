import { FONTS } from "../styles/tokens.js";

// What each project ships as. Keys map to a label and a small icon.
const ICON = {
  web: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />,
  site: <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 9h18M7 7h.01M10 7h.01" />,
  ios: <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 18h2" />,
  extension: <path d="M14 4a2 2 0 1 1 4 0v2h2v4h-2a2 2 0 1 0 0 4h2v4h-4a2 2 0 1 0-4 0H8v-4a2 2 0 1 0 0-4V6h6V4z" />,
  mcp: <path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v5" />,
  api: <path d="M4 6h16v5H4zM4 13h16v5H4zM7 8.5h.01M7 15.5h.01" />,
  internal: <path d="M14.7 6.3a4 4 0 0 0-5.3 5.3L3 18v3h3l6.4-6.4a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.1-2.1 2.6-2.6z" />,
  shortcut: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
};
const LABEL = { web: "Web app", site: "Website", ios: "iOS app", extension: "Chrome extension", mcp: "MCP server", api: "Backend API", internal: "Internal tool", shortcut: "Shortcut" };

/** The same list as white tiles with a name beside each, for a project's dark page. */
export function PlatformTiles({ keys = [] }) {
  if (!keys.length) return null;
  return (
    <ul className="tiles">
      {keys.map((k, i) => (
        <li key={k} style={{ animationDelay: `${0.3 + 0.07 * i}s` }}>
          <span className="tile">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[k]}</svg>
          </span>
          <span>{LABEL[k] || k}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Platforms({ keys = [], size = "s", color = "var(--ink-2)" }) {
  if (!keys.length) return null;
  const small = size === "s";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {keys.map((k) => (
        <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: small ? "4px 9px" : "6px 12px", borderRadius: 8, background: "var(--line)", border: "1px solid var(--line)", fontFamily: FONTS.sans, fontSize: small ? 11.5 : 12.5, fontWeight: 500, color }}>
          <svg width={small ? 13 : 15} height={small ? 13 : 15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[k]}</svg>
          {LABEL[k] || k}
        </span>
      ))}
    </div>
  );
}
