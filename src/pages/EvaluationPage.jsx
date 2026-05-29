import { motion } from "framer-motion";
import MetricCard from "../components/MetricCard";
import { evaluationMetrics } from "../data/dummyData";
import { BarChart2, CheckCircle, TrendingUp, Info } from "lucide-react";

const metricRows = [
  {
    key: "classificationAccuracy",
    label: "Classification Accuracy",
    unit: "%",
    description: evaluationMetrics.metricDescriptions.classificationAccuracy,
    color: "blue",
    trend: "up",
  },
  {
    key: "retrievalPrecision",
    label: "Retrieval Precision@3",
    unit: "%",
    description: evaluationMetrics.metricDescriptions.retrievalPrecision,
    color: "purple",
    trend: "up",
  },
  {
    key: "sourceGrounding",
    label: "Source Grounding Score",
    unit: "%",
    description: evaluationMetrics.metricDescriptions.sourceGrounding,
    color: "green",
    trend: "up",
  },
  {
    key: "hallucinationRate",
    label: "Hallucination Rate",
    unit: "%",
    description: evaluationMetrics.metricDescriptions.hallucinationRate,
    color: "red",
    trend: "down",
  },
  {
    key: "avgResponseTime",
    label: "Avg. Response Time",
    unit: "s",
    description: evaluationMetrics.metricDescriptions.avgResponseTime,
    color: "gold",
    trend: null,
  },
];

const modelColors = {
  red: { bg: "rgba(229, 77, 46, 0.06)", border: "rgba(229, 77, 46, 0.2)", accent: "var(--error)", label: "Baseline" },
  yellow: { bg: "var(--secondary-glow)", border: "var(--secondary-border)", accent: "var(--on-secondary)", label: "Basic RAG" },
  green: { bg: "var(--success-glow)", border: "rgba(16, 185, 129, 0.2)", accent: "var(--success)", label: "Proposed ✦" },
};

const progressBarColors = {
  blue: "progress-fill",
  purple: "progress-fill-gold",
  green: "progress-fill-green",
  red: "progress-fill-red",
  gold: "progress-fill-gold",
};

export default function EvaluationPage() {
  const proposed = evaluationMetrics.models[2]; // NyayaSaar

  return (
    <div className="min-h-[calc(100vh-64px)] py-16 content-container flex flex-col items-center">
      <div className="max-w-6xl w-full">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "var(--secondary-glow)", border: "1px solid var(--secondary-border)", color: "var(--on-secondary)" }}
          >
            <BarChart2 size={13} />
            System Evaluation & Metrics
          </div>
          <h1 className="text-4xl font-bold font-display mb-3" style={{ color: "var(--on-surface)" }}>
            Evaluation Results
          </h1>
          <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Comparison of NyayaSaar's proposed Classifier + RAG system against baseline approaches
            across five key metrics on a curated Indian legal document benchmark.
          </p>
        </motion.div>

        {/* ── Proposed System Highlight ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl p-6 mb-10"
          style={{
            background: "linear-gradient(135deg, var(--success-glow), var(--primary-glow))",
            border: "1px solid rgba(16, 185, 129, 0.2)",
          }}
        >
          <div className="flex items-start gap-4 mb-5">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: "var(--success-glow)" }}
            >
              <TrendingUp size={22} color="var(--success)" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <h2 className="text-lg font-bold" style={{ color: "var(--success)" }}>
                  NyayaSaar — Proposed System
                </h2>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: "var(--success-glow)", color: "var(--success)" }}
                >
                  Best Performance ✦
                </span>
              </div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {proposed.description}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {metricRows.map((m, i) => (
              <motion.div
                key={m.key}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                className="text-center"
              >
                <p className="text-2xl font-bold" style={{ color: "var(--success)" }}>
                  {proposed.metrics[m.key]}{m.unit}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{m.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Model Comparison Cards ─────────────────────────────────────────── */}
        <div className="mb-10">
          <h2 className="text-xl font-bold font-display mb-5" style={{ color: "var(--on-surface)" }}>
            Model Comparison
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {evaluationMetrics.models.map((model, mi) => {
              const c = modelColors[model.color] || modelColors.green;
              return (
                <motion.div
                  key={model.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + mi * 0.1 }}
                  className="rounded-2xl overflow-hidden"
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}
                >
                  {/* Card header */}
                  <div
                    className="px-5 py-4"
                    style={{ borderBottom: `1px solid ${c.border}` }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: c.accent }} />
                      <p className="text-sm font-bold" style={{ color: c.accent }}>{model.name}</p>
                    </div>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{model.description}</p>
                  </div>

                  {/* Metrics */}
                  <div className="px-5 py-4 flex flex-col gap-3.5">
                    {metricRows.map((m) => {
                      const val = model.metrics[m.key];
                      const pct = m.unit === "s"
                        ? Math.min((val / 5) * 100, 100)
                        : val;
                      return (
                        <div key={m.key}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{m.label}</span>
                            <span className="text-xs font-bold" style={{ color: c.accent }}>
                              {val}{m.unit}
                            </span>
                          </div>
                          <div className="progress-bar">
                            <motion.div
                              className={m.key === "hallucinationRate" ? "progress-fill-red" : (model.color === "green" ? "progress-fill-green" : "progress-fill")}
                              style={{ height: "6px", borderRadius: "3px" }}
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.8, delay: 0.3 + mi * 0.1 }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Individual Metric Cards ────────────────────────────────────────── */}
        <div className="mb-10">
          <h2 className="text-xl font-bold font-display mb-5" style={{ color: "var(--on-surface)" }}>
            Proposed System — Key Metrics
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {metricRows.map((m, i) => (
              <MetricCard
                key={m.key}
                label={m.label}
                value={proposed.metrics[m.key]}
                unit={m.unit}
                description={m.description}
                trend={m.trend}
                color={m.color}
                delay={i * 0.07}
              />
            ))}
          </div>
        </div>

        {/* ── Metric Descriptions ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl p-6"
          style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
        >
          <div className="flex items-center gap-2 mb-5">
            <Info size={16} color="var(--primary)" />
            <h3 className="text-base font-semibold" style={{ color: "var(--on-surface)" }}>Metric Definitions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metricRows.map((m) => (
              <div key={m.key} className="flex gap-3">
                <CheckCircle size={14} color="var(--success)" className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold mb-0.5" style={{ color: "var(--text-muted)" }}>{m.label}</p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
