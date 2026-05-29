import { useCallback, useState } from "react";
import { Upload, FileText, X, AlertCircle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function UploadBox({ onFileSelect }) {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const validate = (f) => {
    if (!f) return;
    if (f.type !== "application/pdf" && !f.name.endsWith(".pdf")) {
      setError("Only PDF files are accepted. Please upload a .pdf file.");
      setFile(null);
      onFileSelect(null);
      return;
    }
    if (f.size > 50 * 1024 * 1024) {
      setError("File size must be under 50 MB.");
      setFile(null);
      onFileSelect(null);
      return;
    }
    setError("");
    setFile(f);
    onFileSelect(f);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    validate(f);
  }, []);

  const onDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const onDragLeave = () => setDragOver(false);

  const onInputChange = (e) => {
    const f = e.target.files[0];
    validate(f);
  };

  const clearFile = () => {
    setFile(null);
    setError("");
    onFileSelect(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.label
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            htmlFor="pdf-upload"
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            className="relative flex flex-col items-center justify-center gap-5 rounded-2xl cursor-pointer transition-all duration-200 select-none"
            style={{
              minHeight: "260px",
              padding: "2.5rem",
              border: dragOver
                ? "2px dashed var(--primary)"
                : error
                ? "2px dashed var(--error)"
                : "2px dashed var(--primary-border)",
              background: dragOver
                ? "var(--primary-glow)"
                : "var(--card)",
              boxShadow: dragOver ? "0 0 24px var(--primary-glow)" : "none",
            }}
          >
            <input
              id="pdf-upload"
              type="file"
              accept=".pdf,application/pdf"
              className="sr-only"
              onChange={onInputChange}
            />
            <motion.div
              animate={{ scale: dragOver ? 1.08 : 1 }}
              transition={{ duration: 0.2 }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{ background: "var(--primary-glow)", border: "1px solid var(--primary-border)" }}
            >
              <Upload size={36} color="var(--primary)" />
            </motion.div>
            <div className="text-center">
              <p className="text-lg font-semibold mb-1" style={{ color: "var(--on-surface)" }}>
                {dragOver ? "Drop your PDF here" : "Drag & Drop your PDF here"}
              </p>
              <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>
                or{" "}
                <span style={{ color: "var(--primary)", textDecoration: "underline" }}>
                  browse to upload
                </span>
              </p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Supports: PDF only · Max size: 50 MB
              </p>
            </div>
          </motion.label>
        ) : (
          <motion.div
            key="file-preview"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl p-5 flex items-center gap-4"
            style={{
              background: "var(--success-glow)",
              border: "1px solid var(--success)",
            }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--success-glow)" }}
            >
              <FileText size={26} color="var(--success)" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm mb-0.5 truncate" style={{ color: "var(--on-surface)" }}>
                {file.name}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {(file.size / (1024 * 1024)).toFixed(2)} MB · PDF Document
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <CheckCircle size={13} color="var(--success)" />
                <span className="text-xs font-medium" style={{ color: "var(--success)" }}>
                  Ready to upload
                </span>
              </div>
            </div>
            <button
              onClick={clearFile}
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--error)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl"
            style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}
          >
            <AlertCircle size={16} color="#ef4444" />
            <p className="text-sm" style={{ color: "#f87171" }}>{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
