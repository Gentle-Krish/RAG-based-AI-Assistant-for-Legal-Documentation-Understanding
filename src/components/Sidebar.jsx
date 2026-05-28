import {
  FileText, Tag, Zap, Clock, BarChart2,
  Shield, ChevronRight, MessageSquare
} from "lucide-react";
import { Link } from "react-router-dom";
import ConfidenceBadge from "./ConfidenceBadge";
import CategoryBadge from "./CategoryBadge";
import Disclaimer from "./Disclaimer";

export default function Sidebar({ document: doc }) {
  const quickActions = [
    { icon: FileText, label: "Generate Summary", to: "/assistant?tab=summary" },
    { icon: MessageSquare, label: "Ask a Question", to: "/assistant?tab=ask" },
    { icon: Zap, label: "Simplify Text", to: "/assistant?tab=simplify" },
    { icon: BarChart2, label: "View Sources", to: "/assistant?tab=sources" },
  ];

  return (
    <aside className="sidebar hidden lg:flex flex-col gap-5">
      {/* Document Info */}
      <div
        className="rounded-xl p-4"
        style={{
          background: "rgba(17,24,39,0.8)",
          border: "1px solid rgba(59,130,246,0.15)",
        }}
      >
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.3)" }}
          >
            <FileText size={18} color="#60a5fa" />
          </div>
          <div className="min-w-0">
            <p
              className="text-xs font-medium mb-1 truncate"
              style={{ color: "#94a3b8" }}
            >
              Uploaded Document
            </p>
            <p
              className="text-sm font-semibold leading-tight break-words"
              style={{ color: "#f8fafc" }}
            >
              {doc?.name || "Employment_Agreement.pdf"}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-3 pt-3" style={{ borderTop: "1px solid rgba(59,130,246,0.1)" }}>
          <div className="flex items-center justify-between text-xs">
            <span style={{ color: "var(--text-muted)" }}>Pages</span>
            <span style={{ color: "#cbd5e1" }}>{doc?.pages || 12}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span style={{ color: "var(--text-muted)" }}>Size</span>
            <span style={{ color: "#cbd5e1" }}>{doc?.size || "2.4 MB"}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span style={{ color: "var(--text-muted)" }}>Status</span>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-medium"
              style={{ background: "rgba(16,185,129,0.15)", color: "#10b981" }}
            >
              ✓ Processed
            </span>
          </div>
        </div>
      </div>

      {/* Classification */}
      <div
        className="rounded-xl p-4"
        style={{
          background: "rgba(17,24,39,0.8)",
          border: "1px solid rgba(59,130,246,0.15)",
        }}
      >
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
          <Tag size={12} className="inline mr-1.5" />
          Classification
        </p>
        <CategoryBadge category={doc?.category || "Employment Agreement"} size="md" />
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span style={{ color: "#94a3b8" }}>Confidence</span>
            <ConfidenceBadge score={doc?.confidence || 0.94} size="sm" />
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(doc?.confidence || 0.94) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        className="rounded-xl p-4"
        style={{
          background: "rgba(17,24,39,0.8)",
          border: "1px solid rgba(59,130,246,0.15)",
        }}
      >
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
          <Zap size={12} className="inline mr-1.5" />
          Quick Actions
        </p>
        <div className="flex flex-col gap-1">
          {quickActions.map(({ icon: Icon, label, to }) => (
            <Link
              key={label}
              to={to}
              className="flex items-center justify-between p-2.5 rounded-lg text-sm no-underline transition-all duration-150 group"
              style={{ color: "#94a3b8" }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(59,130,246,0.08)";
                e.currentTarget.style.color = "#60a5fa";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#94a3b8";
              }}
            >
              <span className="flex items-center gap-2">
                <Icon size={14} />
                {label}
              </span>
              <ChevronRight size={13} />
            </Link>
          ))}
        </div>
      </div>

      {/* Upload another */}
      <Link
        to="/upload"
        className="btn-outline text-center justify-center text-sm"
        style={{ padding: "0.6rem 1rem" }}
      >
        Upload New Document
      </Link>

      {/* Disclaimer */}
      <Disclaimer compact />

      {/* Clock */}
      <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
        <Clock size={12} />
        {doc?.uploadedAt
          ? new Date(doc.uploadedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
          : "Just now"}
      </div>
    </aside>
  );
}
