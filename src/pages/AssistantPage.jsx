import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, MessageSquare, Sparkles, BookOpen, Zap,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import SummaryCard from "../components/SummaryCard";
import ChatBox, { MessageBubble } from "../components/ChatBox";
import AnswerCard from "../components/AnswerCard";
import SimplifyPanel from "../components/SimplifyPanel";
import SourceCard from "../components/SourceCard";
import Loader from "../components/Loader";
import { dummyDocument, dummySummary, dummySources, suggestedQuestions } from "../data/dummyData";
import { generateSummary, askQuestion } from "../services/api";

const TABS = [
  { id: "summary", label: "Summary", icon: FileText },
  { id: "ask", label: "Ask Questions", icon: MessageSquare },
  { id: "simplify", label: "Simplify Text", icon: Sparkles },
  { id: "sources", label: "Sources", icon: BookOpen },
];

export default function AssistantPage() {
  const [activeTab, setActiveTab] = useState("summary");
  const [doc, setDoc] = useState(dummyDocument);

  // Summary state
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(false);

  // Q&A state
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hello! I have analyzed your document. You can ask me anything about it.", timestamp: "Now" },
  ]);
  const [answerCards, setAnswerCards] = useState([]);
  const [qaLoading, setQaLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Sources state
  const [sources] = useState(dummySources);

  // Read document from sessionStorage if navigated from upload
  useEffect(() => {
    const stored = sessionStorage.getItem("nyayasaar_doc");
    if (stored) {
      try { setDoc(JSON.parse(stored)); } catch (_) {}
    }
  }, []);

  // Parse tab from query param
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab && TABS.find((t) => t.id === tab)) setActiveTab(tab);
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, answerCards]);

  // ── Generate Summary ─────────────────────────────────────────────────────
  const handleGenerateSummary = async () => {
    setSummaryLoading(true);
    const data = await generateSummary(doc.id);
    setSummary(data);
    setSummaryLoading(false);
  };

  // ── Ask Question ─────────────────────────────────────────────────────────
  const handleAsk = async (question) => {
    const ts = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { role: "user", content: question, timestamp: ts }]);
    setQaLoading(true);
    const data = await askQuestion(doc.id, question);
    setMessages((prev) => [
      ...prev,
      { role: "ai", content: data.answer, timestamp: ts },
    ]);
    setAnswerCards((prev) => [...prev, data]);
    setQaLoading(false);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden" style={{ background: "var(--background)" }}>
      {/* Sidebar */}
      <Sidebar document={doc} />

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-y-auto h-full">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Mobile Header Banner (lg:hidden) */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mb-6 p-4 rounded-xl flex flex-col gap-3"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--primary)" }}>
                  Document Details
                </span>
                <h2 className="text-sm font-semibold truncate mt-0.5" style={{ color: "var(--on-surface)" }}>
                  {doc?.name || "Employment_Agreement.pdf"}
                </h2>
              </div>
              <Link
                to="/upload"
                className="btn-outline text-xs"
                style={{ padding: "0.45rem 0.9rem", whiteSpace: "nowrap" }}
              >
                Upload New
              </Link>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2.5" style={{ borderTop: "1px solid var(--card-border)" }}>
              <div className="flex items-center gap-1.5 text-xs text-secondary">
                <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>Pages:</span>
                <span className="font-semibold" style={{ color: "var(--on-surface)" }}>{doc?.pages || 12}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-secondary">
                <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>Size:</span>
                <span className="font-semibold" style={{ color: "var(--on-surface)" }}>{doc?.size || "2.4 MB"}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-secondary">
                <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>Category:</span>
                <span className="font-semibold" style={{ color: "var(--primary)" }}>{doc?.category || "Employment Agreement"}</span>
              </div>
            </div>
          </motion.div>

          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 hidden lg:block"
          >
            <div className="flex items-center gap-2 mb-1">
              <Zap size={16} color="#d4a843" />
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#d4a843" }}>
                Assistant Dashboard
              </p>
            </div>
            <h1 className="text-2xl font-bold font-display" style={{ color: "var(--on-surface)" }}>
              Analyze Your Document
            </h1>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
              {doc?.name}
            </p>
          </motion.div>

          {/* Tab Bar */}
          <div className="tab-bar mb-6 overflow-x-auto">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`tab-btn ${activeTab === id ? "active" : ""}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {/* ── SUMMARY TAB ─────────────────────────────────────────────── */}
            {activeTab === "summary" && (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-5"
              >
                {!summary && !summaryLoading && (
                  <div
                    className="rounded-2xl p-10 flex flex-col items-center gap-5 text-center"
                    style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{ background: "var(--primary-glow)", border: "1px solid var(--primary-border)" }}
                    >
                      <FileText size={30} color="var(--primary)" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold mb-2" style={{ color: "var(--on-surface)" }}>
                        Ready to Generate Summary
                      </p>
                      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                        Click below to generate a structured legal summary with key points,
                        parties, dates, and risk analysis.
                      </p>
                    </div>
                    <button className="btn-primary" onClick={handleGenerateSummary}>
                      <FileText size={16} />
                      Generate Summary
                    </button>
                  </div>
                )}

                {summaryLoading && (
                  <div className="flex justify-center py-16">
                    <Loader text="Generating legal summary…" />
                  </div>
                )}

                {summary && !summaryLoading && (
                  <div className="flex flex-col gap-4">
                    <SummaryCard type="overview" data={summary.overview} delay={0} />
                    <SummaryCard type="keyPoints" data={summary.keyPoints} delay={0.05} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <SummaryCard type="importantDates" data={summary.importantDates} delay={0.1} />
                      <SummaryCard type="parties" data={summary.parties} delay={0.15} />
                    </div>
                    <SummaryCard type="risks" data={summary.risks} delay={0.2} />
                  </div>
                )}
              </motion.div>
            )}

            {/* ── ASK TAB ─────────────────────────────────────────────────── */}
            {activeTab === "ask" && (
              <motion.div
                key="ask"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-4"
              >
                {/* Suggested Questions */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: "var(--text-muted)" }}>
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((q) => (
                      <button
                        key={q}
                        onClick={() => handleAsk(q)}
                        disabled={qaLoading}
                        className="text-xs px-3 py-1.5 rounded-full transition-all duration-150"
                        style={{
                          background: "var(--primary-glow)",
                          border: "1px solid var(--primary-border)",
                          color: "var(--primary)",
                          cursor: qaLoading ? "not-allowed" : "pointer",
                        }}
                        onMouseEnter={e => !qaLoading && (e.currentTarget.style.background = "var(--primary-border)")}
                        onMouseLeave={e => (e.currentTarget.style.background = "var(--primary-glow)")}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat messages */}
                <div
                  className="rounded-2xl p-4 flex flex-col gap-4 overflow-y-auto"
                  style={{
                    background: "var(--background)",
                    border: "1px solid var(--card-border)",
                    minHeight: "240px",
                    maxHeight: "400px",
                  }}
                >
                  {messages.map((m, i) => (
                    <MessageBubble key={i} role={m.role} content={m.content} timestamp={m.timestamp} />
                  ))}
                  {qaLoading && (
                    <div className="flex justify-start pl-10">
                      <div
                        className="px-4 py-3 rounded-2xl"
                        style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
                      >
                        <Loader text="" size="sm" />
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Input */}
                <ChatBox onSend={handleAsk} disabled={qaLoading} />

                {/* Answer cards */}
                {answerCards.length > 0 && (
                  <div className="flex flex-col gap-4 mt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                      Detailed Answers with Sources
                    </p>
                    {[...answerCards].reverse().map((a, i) => (
                      <AnswerCard key={i} answer={a} />
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* ── SIMPLIFY TAB ────────────────────────────────────────────── */}
            {activeTab === "simplify" && (
              <motion.div
                key="simplify"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <SimplifyPanel />
              </motion.div>
            )}

            {/* ── SOURCES TAB ─────────────────────────────────────────────── */}
            {activeTab === "sources" && (
              <motion.div
                key="sources"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    {sources.length} Source Chunks Retrieved
                  </p>
                  <span
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ background: "var(--primary-glow)", color: "var(--primary)", border: "1px solid var(--primary-border)" }}
                  >
                    FAISS Vector Search
                  </span>
                </div>
                {sources.map((s, i) => (
                  <SourceCard key={s.chunkId} source={s} delay={i * 0.07} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
