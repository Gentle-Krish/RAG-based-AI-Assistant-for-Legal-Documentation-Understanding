import { useState } from "react";
import { Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "./Loader";
import { simplifyText } from "../services/api";
import { dummySimplification } from "../data/dummyData";

export default function SimplifyPanel() {
  const [inputText, setInputText] = useState(dummySimplification.original);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const handleSimplify = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await simplifyText(inputText);
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Input */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: "1px solid var(--card-border)", background: "var(--card)" }}
      >
        <div className="px-5 py-3.5" style={{ borderBottom: "1px solid var(--card-border)" }}>
          <p className="text-sm font-semibold" style={{ color: "var(--on-surface)" }}>
            Paste Legal Text to Simplify
          </p>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            Enter any complex legal paragraph and get a plain-English explanation.
          </p>
        </div>
        <div className="p-4">
          <textarea
            className="w-full bg-transparent text-sm outline-none resize-none leading-relaxed"
            style={{
              color: "var(--on-surface)",
              minHeight: "160px",
              caretColor: "var(--primary)",
            }}
            placeholder="Paste a complex legal paragraph here…"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </div>
        <div
          className="px-4 py-3 flex items-center justify-between"
          style={{ borderTop: "1px solid var(--card-border)" }}
        >
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {inputText.length} characters
          </span>
          <button
            className="btn-primary"
            style={{ padding: "0.55rem 1.4rem", fontSize: "0.875rem" }}
            onClick={handleSimplify}
            disabled={loading || !inputText.trim()}
          >
            <Sparkles size={15} />
            {loading ? "Simplifying…" : "Simplify Text"}
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-8">
          <Loader text="Simplifying legal text…" />
        </div>
      )}

      {/* Result */}
      <AnimatePresence>
        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            {/* Simplified output */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--card-border)", background: "var(--card)" }}
            >
              <div
                className="px-5 py-3 flex items-center gap-2"
                style={{ borderBottom: "1px solid var(--card-border)", background: "var(--success-glow)" }}
              >
                <Sparkles size={15} color="var(--success)" />
                <span className="text-sm font-semibold" style={{ color: "var(--success)" }}>
                  Simplified Explanation
                </span>
              </div>
              <div className="px-5 py-4">
                <p className="text-sm leading-relaxed" style={{ color: "var(--on-surface)" }}>
                  {result.simplified}
                </p>
              </div>
            </div>

            {/* Legal Terms Explained */}
            {result.termsExplained?.length > 0 && (
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid var(--card-border)", background: "var(--card)" }}
              >
                <button
                  className="w-full px-5 py-3 flex items-center justify-between"
                  style={{
                    borderBottom: showTerms ? "1px solid var(--card-border)" : "none",
                    background: "var(--primary-glow)",
                  }}
                  onClick={() => setShowTerms(!showTerms)}
                >
                  <span className="text-sm font-semibold" style={{ color: "var(--primary)" }}>
                    📖 Legal Terms Explained ({result.termsExplained.length})
                  </span>
                  {showTerms ? (
                    <ChevronUp size={16} color="var(--primary)" />
                  ) : (
                    <ChevronDown size={16} color="var(--primary)" />
                  )}
                </button>
                <AnimatePresence>
                  {showTerms && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 py-4 flex flex-col gap-3">
                        {result.termsExplained.map((t, i) => (
                          <div key={i} className="flex flex-col gap-0.5">
                            <span
                              className="text-sm font-semibold"
                              style={{ color: "var(--primary)" }}
                            >
                              {t.term}
                            </span>
                            <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                              {t.meaning}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
