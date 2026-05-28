export default function ConfidenceBadge({ score, size = "md" }) {
  const pct = Math.round(score * 100);
  const color =
    pct >= 90
      ? { bg: "rgba(16,185,129,0.15)", text: "#10b981", dot: "#10b981" }
      : pct >= 75
      ? { bg: "rgba(59,130,246,0.15)", text: "#60a5fa", dot: "#60a5fa" }
      : { bg: "rgba(234,179,8,0.15)", text: "#eab308", dot: "#eab308" };

  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold ${textSize}`}
      style={{ background: color.bg, color: color.text }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full inline-block"
        style={{ background: color.dot }}
      />
      {pct}% confidence
    </span>
  );
}
