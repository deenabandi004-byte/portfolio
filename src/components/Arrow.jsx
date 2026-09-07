// Thick stroke arrows for buttons and links. dir: "right" | "upRight" | "down" | "up" | "left"
const PATHS = {
  right: "M4 12h15M13 6l6 6-6 6",
  left: "M20 12H5M11 6l-6 6 6 6",
  upRight: "M7 17L17 7M9 7h8v8",
  down: "M12 4v15M6 13l6 6 6-6",
  up: "M12 20V5M6 11l6-6 6 6",
};

export default function Arrow({ dir = "right", size = 16, stroke = 2.75, style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, ...style }}>
      <path d={PATHS[dir] || PATHS.right} />
    </svg>
  );
}
