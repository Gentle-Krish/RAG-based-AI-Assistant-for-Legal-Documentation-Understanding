import { Copy, CheckCheck } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import ConfidenceBadge from "./ConfidenceBadge";
import CategoryBadge from "./CategoryBadge";
import SourceCard from "./SourceCard";
import Disclaimer from "./Disclaimer";
import { dummySources } from "../data/dummyData";

export default function AnswerCard({ answer }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(answer.answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sourcesForAnswer = (answer.sources || []).map((i) => dummySources[i]).filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      {/* Header */}
      <div
        className="px-5 py-3 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--card-border)", background: "var(--primary-glow)" }}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <CategoryBadge category={answer.category} size="sm" />
          <ConfidenceBadge score={answer.confidence} size="sm" />
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all"
          style={{
            color: copied ? "var(--success)" : "var(--primary)",
            background: copied ? "var(--success-glow)" : "var(--primary-glow)",
            border: `1px solid ${copied ? "var(--success)" : "var(--primary-border)"}`,
          }}
        >
          {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Answer */}
      <div className="px-5 py-4">
        <p className="text-sm leading-relaxed" style={{ color: "var(--on-surface)" }}>
          {answer.answer}
        </p>
      </div>

      {/* Sources */}
      {sourcesForAnswer.length > 0 && (
        <div
          className="px-5 py-4"
          style={{ borderTop: "1px solid var(--card-border)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
            📎 Source References
          </p>
          <div className="flex flex-col gap-2">
            {sourcesForAnswer.map((src) => (
              <SourceCard key={src.chunkId} source={src} compact />
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="px-5 pb-4">
        <Disclaimer compact />
      </div>
    </motion.div>
  );
}
