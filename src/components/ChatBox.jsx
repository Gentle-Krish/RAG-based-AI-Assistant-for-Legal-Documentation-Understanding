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
          style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)" }}
        >
          <Scale size={14} color="#fff" />
        </div>
      )}
      <div className={isUser ? "chat-bubble-user" : "chat-bubble-ai"}>
        <p className="text-sm leading-relaxed" style={{ color: isUser ? "#fff" : "#e2e8f0" }}>
          {content}
        </p>
        {timestamp && (
          <p
            className="text-xs mt-1.5"
            style={{ color: isUser ? "rgba(255,255,255,0.55)" : "#475569" }}
          >
            {timestamp}
          </p>
        )}
      </div>
      {isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-xs font-bold"
          style={{ background: "rgba(59,130,246,0.2)", color: "#60a5fa" }}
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
        background: "rgba(13,20,38,0.8)",
        border: "1px solid rgba(59,130,246,0.2)",
      }}
    >
      <textarea
        id="chat-input"
        className="flex-1 bg-transparent resize-none text-sm outline-none px-2 py-1.5"
        style={{ color: "#e2e8f0", minHeight: "44px", maxHeight: "120px" }}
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
