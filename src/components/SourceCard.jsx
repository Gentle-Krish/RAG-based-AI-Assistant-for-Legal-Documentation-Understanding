import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function SourceCard({ source, compact = false, delay = 0 }) {
  const scorePct = Math.round(source.similarityScore * 100);
  const scoreColor =
    scorePct >= 90 ? "#10b981" : scorePct >= 80 ? "#60a5fa" : "#f59e0b";

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className="rounded-xl overflow-hidden"
      style={{
        background: compact ? "rgba(13,20,38,0.6)" : "rgba(13,20,38,0.8)",
        border: "1px solid rgba(59,130,246,0.12)",
      }}
    >
      {/* Header row */}
      <div
        className="flex items-center justify-between px-4 py-2.5 gap-3"
        style={{ borderBottom: "1px solid rgba(59,130,246,0.08)", background: "rgba(37,99,235,0.04)" }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(59,130,246,0.12)" }}
          >
            <BookOpen size={13} color="#60a5fa" />
          </div>
          <div>
            <p className="text-xs font-semibold" style={{ color: "#94a3b8" }}>
              Page {source.pageNumber}
            </p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {source.chunkId}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: `${scoreColor}18`, color: scoreColor }}
          >
            {scorePct}% match
          </span>
        </div>
      </div>

      {/* Text snippet */}
      <div className="px-4 py-3">
        <p
          className={`leading-relaxed ${compact ? "text-xs" : "text-sm"} line-clamp-${compact ? "3" : "5"}`}
          style={{ color: "#94a3b8" }}
        >
          {source.text}
        </p>
      </div>
    </motion.div>
  );
}
