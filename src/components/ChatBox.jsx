import { motion } from "framer-motion";
import { Scale } from "lucide-react";

// MessageBubble — individual chat message
export function MessageBubble({ role, content, timestamp }) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} gap-2.5`}
    >
      {!isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
          style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))" }}
        >
          <Scale size={14} color="var(--on-primary)" />
        </div>
      )}
      <div className={isUser ? "chat-bubble-user" : "chat-bubble-ai"}>
        <p className="text-sm leading-relaxed" style={{ color: isUser ? "var(--on-primary)" : "var(--on-surface)" }}>
          {content}
        </p>
        {timestamp && (
          <p
            className="text-xs mt-1.5"
            style={{ color: isUser ? "rgba(255,255,255,0.7)" : "var(--text-secondary)" }}
          >
            {timestamp}
          </p>
        )}
      </div>
      {isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-xs font-bold"
          style={{ background: "var(--primary-glow)", color: "var(--primary)", border: "1px solid var(--primary-border)" }}
        >
          U
        </div>
      )}
    </motion.div>
  );
}

// ChatBox — the input area
export default function ChatBox({ onSend, disabled }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const val = e.target.value.trim();
      if (val && !disabled) {
        onSend(val);
        e.target.value = "";
      }
    }
  };

  return (
    <div
      className="flex gap-2 p-2 rounded-xl"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <textarea
        id="chat-input"
        className="flex-1 bg-transparent resize-none text-sm outline-none px-2 py-1.5"
        style={{ color: "var(--on-surface)", minHeight: "44px", maxHeight: "120px" }}
        placeholder="Ask a question about this legal document…"
        rows={1}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />
      <button
        className="btn-primary self-end"
        style={{ padding: "0.5rem 1.1rem", fontSize: "0.85rem", flexShrink: 0 }}
        disabled={disabled}
        onClick={() => {
          const ta = document.getElementById("chat-input");
          const val = ta?.value.trim();
          if (val && !disabled) { onSend(val); ta.value = ""; }
        }}
      >
        Send
      </button>
    </div>
  );
}
