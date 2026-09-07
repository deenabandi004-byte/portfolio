import MetricCard from "./MetricCard.jsx";
import { BODY_TEXT } from "../styles/tokens.js";

export default function Outcomes({ outcomes, color }) {
  const metrics = outcomes?.metrics || [];
  if (!metrics.length && !outcomes?.summary) return null;
  return (
    <div>
      {metrics.length > 0 && (
        <div className="project-metrics-grid-4" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(metrics.length, 4)}, 1fr)`, gap: 14, marginBottom: outcomes.summary ? 24 : 0 }}>
          {metrics.map((m, i) => (
            <MetricCard key={i} {...m} color={color} size="m" />
          ))}
        </div>
      )}
      {outcomes.summary && <p style={{ ...BODY_TEXT, maxWidth: 720 }}>{outcomes.summary}</p>}
    </div>
  );
}
