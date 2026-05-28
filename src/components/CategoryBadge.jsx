const categoryConfig = {
  "Employment Agreement": { color: "#3b82f6", bg: "rgba(59,130,246,0.12)", icon: "💼" },
  "Non-Disclosure Agreement": { color: "#8b5cf6", bg: "rgba(139,92,246,0.12)", icon: "🔒" },
  "Rental / Lease Agreement": { color: "#06b6d4", bg: "rgba(6,182,212,0.12)", icon: "🏠" },
  "Sale Deed": { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", icon: "🏛️" },
  "Loan Agreement": { color: "#10b981", bg: "rgba(16,185,129,0.12)", icon: "💰" },
  "Power of Attorney": { color: "#ec4899", bg: "rgba(236,72,153,0.12)", icon: "⚖️" },
  "Court Judgment": { color: "#ef4444", bg: "rgba(239,68,68,0.12)", icon: "🔨" },
  "Government Order / Notification": { color: "#d97706", bg: "rgba(217,119,6,0.12)", icon: "📜" },
};

export default function CategoryBadge({ category, size = "sm" }) {
  const cfg = categoryConfig[category] || {
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.12)",
    icon: "📄",
  };

  const padding = size === "md" ? "px-3 py-1.5" : "px-2.5 py-1";
  const textSize = size === "md" ? "text-sm" : "text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${padding} rounded-full font-semibold ${textSize}`}
      style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}22` }}
    >
      <span>{cfg.icon}</span>
      {category}
    </span>
  );
}
