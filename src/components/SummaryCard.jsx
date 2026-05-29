import { motion } from "framer-motion";
import {
  FileText, Key, Calendar, Users, AlertTriangle,
} from "lucide-react";

const sectionConfig = {
  overview: { icon: FileText, label: "Overview", color: "#60a5fa", bg: "rgba(59,130,246,0.1)" },
  keyPoints: { icon: Key, label: "Key Points", color: "#a78bfa", bg: "rgba(139,92,246,0.1)" },
  importantDates: { icon: Calendar, label: "Important Dates", color: "#34d399", bg: "rgba(52,211,153,0.1)" },
  parties: { icon: Users, label: "Parties Involved", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  risks: { icon: AlertTriangle, label: "Risks & Obligations", color: "#f87171", bg: "rgba(248,113,113,0.1)" },
};

export default function SummaryCard({ type, data, delay = 0 }) {
  const cfg = sectionConfig[type] || sectionConfig.overview;
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      {/* Card header */}
      <div
        className="flex items-center gap-3 px-5 py-3.5"
        style={{
          borderBottom: "1px solid var(--card-border)",
          background: "var(--primary-glow)",
        }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: cfg.bg }}
        >
          <Icon size={16} color={cfg.color} />
        </div>
        <h3 className="text-sm font-semibold" style={{ color: "var(--on-surface)" }}>
          {cfg.label}
        </h3>
      </div>

      {/* Card body */}
      <div className="px-5 py-4">
        {type === "overview" && (
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{data}</p>
        )}

        {type === "keyPoints" && (
          <ul className="flex flex-col gap-2">
            {data.map((pt, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(139,92,246,0.15)", color: "#a78bfa" }}
                >
                  {i + 1}
                </span>
                {pt}
              </li>
            ))}
          </ul>
        )}

        {type === "importantDates" && (
          <div className="flex flex-col gap-2.5">
            {data.map((d, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{d.label}</span>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(52,211,153,0.12)", color: "#34d399" }}
                >
                  {d.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {type === "parties" && (
          <div className="flex flex-col gap-3">
            {data.map((p, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.12)" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}
                >
                  {p.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--on-surface)" }}>{p.name}</p>
                  <p className="text-xs" style={{ color: "#f59e0b" }}>{p.role}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>{p.address}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {type === "risks" && (
          <ul className="flex flex-col gap-2">
            {data.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                <AlertTriangle size={14} color="#f87171" className="flex-shrink-0 mt-0.5" />
                {r}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
