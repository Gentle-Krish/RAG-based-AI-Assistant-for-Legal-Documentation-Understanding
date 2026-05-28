import { Shield } from "lucide-react";

export default function Disclaimer({ compact = false }) {
  return (
    <div
      className="rounded-xl p-3 flex gap-2.5"
      style={{
        background: "rgba(212, 168, 67, 0.06)",
        border: "1px solid rgba(212, 168, 67, 0.2)",
      }}
    >
      <Shield size={compact ? 14 : 16} color="#d4a843" className="flex-shrink-0 mt-0.5" />
      <p
        className={compact ? "text-xs leading-relaxed" : "text-sm leading-relaxed"}
        style={{ color: "#a07830" }}
      >
        {compact
          ? "This system provides legal information only. It does not replace advice from a qualified lawyer."
          : "This system provides legal information based on the uploaded document and retrieved sources. It does not replace advice from a qualified lawyer."}
      </p>
    </div>
  );
}
