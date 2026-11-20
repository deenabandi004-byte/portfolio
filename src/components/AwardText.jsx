// An award line with its winnings in green: "Hackathon project · won $1,000".
export default function AwardText({ text }) {
  const parts = text.split(/(won \$[\d,]+)/i);
  return parts.map((part, i) =>
    i % 2 === 1 ? <span key={i} style={{ color: "var(--green)", fontWeight: 600 }}>{part}</span> : part
  );
}
