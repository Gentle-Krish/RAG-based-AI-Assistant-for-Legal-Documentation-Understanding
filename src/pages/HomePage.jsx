import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Scale, ArrowRight, Sparkles, ChevronDown,
  FileUp, Tag, MessageSquare, FileText,
  BookOpen, BarChart2, Shield,
} from "lucide-react";
import FeatureCard from "../components/FeatureCard";
import { features } from "../data/dummyData";

const iconMap = {
  FileUp, Tag, MessageSquare, FileText,
  Sparkles, BookOpen, BarChart2, Shield,
};

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-64px)]">
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Gradient background blobs */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, var(--primary-glow) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 50%, var(--secondary-glow) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20 flex flex-col items-center text-center gap-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium"
              style={{
                background: "var(--primary-glow)",
                border: "1px solid var(--primary-border)",
                color: "var(--primary)",
              }}
            >
              <Sparkles size={14} />
              RAG-Based Indian Legal Document Assistant
            </span>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold font-display leading-tight mb-0">
              <span style={{ color: "var(--on-surface)" }}>Nyaya</span>
              <span className="gold-text">Saar</span>
            </h1>
            <div
              className="w-24 h-1 mx-auto mt-4 rounded-full"
              style={{ background: "linear-gradient(90deg, var(--primary), var(--secondary))" }}
            />
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl"
          >
            <p className="text-xl sm:text-2xl font-semibold mb-4" style={{ color: "var(--on-surface)" }}>
              AI Assistant for Legal PDF Understanding
            </p>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Upload any Indian legal PDF — contracts, deeds, judgments, agreements — and instantly get
              AI-powered summaries, source-grounded Q&A, domain classification, and plain-language
              explanations. Built for students, researchers, and legal professionals.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link to="/upload" className="btn-primary text-base" style={{ padding: "0.9rem 2rem" }}>
              <FileUp size={18} />
              Start Analyzing
              <ArrowRight size={16} />
            </Link>
            <Link to="/assistant" className="btn-gold text-base" style={{ padding: "0.9rem 2rem" }}>
              <Scale size={18} />
              View Demo Dashboard
            </Link>
          </motion.div>

          {/* Stats Panel */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="w-full max-w-4xl mx-auto mt-6 p-6 rounded-2xl flex flex-wrap justify-around items-center gap-6"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              boxShadow: "var(--shadow-blue)",
            }}
          >
            {[
              { label: "Document Types", value: "8+" },
              { label: "Classification Accuracy", value: "91.4%" },
              { label: "Source Grounding", value: "89.2%" },
              { label: "Hallucination Rate", value: "7.3%" },
            ].map((s) => (
              <div key={s.label} className="text-center flex flex-col items-center flex-1 min-w-[120px]">
                <p className="text-3xl font-extrabold gold-text">{s.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wider mt-1.5" style={{ color: "var(--text-muted)" }}>{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Scroll arrow */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="mt-4"
          >
            <ChevronDown size={24} color="#3b82f6" />
          </motion.div>
        </div>
      </section>

      {/* ── Features Grid ─────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#3b82f6" }}>
            Core Features
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-display" style={{ color: "var(--on-surface)" }}>
            Everything You Need to Understand Legal Documents
          </h2>
          <p className="text-base mt-3 max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
            NyayaSaar combines retrieval-augmented generation with a legal query classifier to deliver
            accurate, transparent, and source-grounded legal information.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <FeatureCard
              key={f.title}
              icon={iconMap[f.icon] || FileText}
              title={f.title}
              description={f.description}
              color={f.color}
              delay={i * 0.07}
            />
          ))}
        </div>
      </section>

      {/* ── How it Works ──────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#d4a843" }}>
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-display" style={{ color: "var(--on-surface)" }}>
            From Upload to Insight in Seconds
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Upload PDF", desc: "Drag & drop your legal PDF document.", icon: FileUp, color: "#3b82f6" },
            { step: "02", title: "Auto-Classify", desc: "AI detects the legal domain with confidence score.", icon: Tag, color: "#a78bfa" },
            { step: "03", title: "Ask & Summarize", desc: "Query in plain English, get source-grounded answers.", icon: MessageSquare, color: "#10b981" },
            { step: "04", title: "Understand", desc: "Read simplified explanations and source references.", icon: Sparkles, color: "#d4a843" },
          ].map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative flex-1 min-w-[200px] flex flex-col items-center text-center gap-4 p-6 rounded-2xl transition-all duration-200"
              style={{
                background: "var(--card)",
                border: "1px solid var(--card-border)",
                boxShadow: "var(--shadow-blue)",
              }}
            >
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm"
                style={{ background: "var(--secondary)", color: "var(--on-secondary)", border: "1px solid var(--secondary-border)" }}
              >
                Step {s.step}
              </div>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mt-2"
                style={{ background: "var(--primary-glow)", border: "1px solid var(--primary-border)" }}
              >
                <s.icon size={26} color={s.color} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-1" style={{ color: "#e2e8f0" }}>{s.title}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link to="/upload" className="btn-primary text-base" style={{ padding: "1rem 2.5rem" }}>
            <FileUp size={18} />
            Upload Your First Document
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
