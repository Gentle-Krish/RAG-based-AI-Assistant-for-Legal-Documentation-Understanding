import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function MetricCard({ label, value, unit = "", description, trend, color = "blue", delay = 0 }) {
  const colorMap = {
    blue: { accent: "#60a5fa", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
    green: { accent: "#10b981", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)" },
    gold: { accent: "#d4a843", bg: "rgba(212,168,67,0.08)", border: "rgba(212,168,67,0.2)" },
    red: { accent: "#f87171", bg: "rgba(248,113,113,0.08)", border: "rgba(248,113,113,0.2)" },
    purple: { accent: "#a78bfa", bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.2)" },
  };
  const c = colorMap[color] || colorMap.blue;

  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "#10b981" : trend === "down" ? "#f87171" : "#94a3b8";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="rounded-2xl p-5"
      style={{ background: c.bg, border: `1px solid ${c.border}`, backdropFilter: "blur(8px)" }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          {label}
        </p>
        {trend && <TrendIcon size={16} color={trendColor} />}
      </div>
      <p className="text-3xl font-bold mb-1" style={{ color: c.accent }}>
        {value}
        <span className="text-lg font-medium ml-0.5" style={{ color: c.accent + "99" }}>{unit}</span>
      </p>
      {description && (
        <p className="text-xs leading-snug mt-2" style={{ color: "var(--text-muted)" }}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
