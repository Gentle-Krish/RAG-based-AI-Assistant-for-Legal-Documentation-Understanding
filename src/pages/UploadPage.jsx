import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload, CheckCircle, ArrowRight, FileText, Tag,
} from "lucide-react";
import UploadBox from "../components/UploadBox";
import Loader from "../components/Loader";
import ConfidenceBadge from "../components/ConfidenceBadge";
import CategoryBadge from "../components/CategoryBadge";
import Disclaimer from "../components/Disclaimer";
import { uploadDocument } from "../services/api";

export default function UploadPage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    setError("");
    try {
      const data = await uploadDocument(selectedFile);
      setResult(data);
      // Store in sessionStorage so AssistantPage can read it
      sessionStorage.setItem("nyayasaar_doc", JSON.stringify(data));
    } catch (e) {
      setError(e.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleContinue = () => {
    navigate("/assistant");
  };

  return (
    <div className="min-h-[calc(100vh-64px)] py-16 content-container flex flex-col items-center">
      <div className="max-w-2xl w-full">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "var(--primary-glow)", border: "1px solid var(--primary-border)", color: "var(--primary)" }}
          >
            <Upload size={13} />
            Step 1 of 2 — Upload Document
          </div>
          <h1 className="text-4xl font-bold font-display mb-3" style={{ color: "var(--on-surface)" }}>
            Upload Your Legal Document
          </h1>
          <p className="text-base" style={{ color: "var(--text-muted)" }}>
            Upload a PDF and NyayaSaar will classify it, generate a summary,
            and prepare it for intelligent Q&A.
          </p>
        </motion.div>

        {/* Upload Box */}
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-5"
            >
              <UploadBox onFileSelect={setSelectedFile} />

              {error && (
                <div
                  className="px-4 py-3 rounded-xl text-sm"
                  style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}
                >
                  {error}
                </div>
              )}

              {/* Upload button */}
              {uploading ? (
                <div className="flex flex-col items-center gap-3 py-6">
                  <Loader text="Uploading and classifying document…" />
                  <div className="w-full max-w-xs">
                    <div className="progress-bar">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2.5, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  className="btn-primary w-full justify-center text-base"
                  style={{ padding: "0.9rem" }}
                  disabled={!selectedFile}
                  onClick={handleUpload}
                >
                  <Upload size={17} />
                  Upload & Process Document
                </button>
              )}

              <Disclaimer />
            </motion.div>
          ) : (
            /* ── Result card ───────────────────────────────────────────────── */
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-5"
            >
              {/* Success header */}
              <div
                className="rounded-2xl p-5 flex items-center gap-4"
                style={{ background: "var(--success-glow)", border: "1px solid rgba(16,185,129,0.22)" }}
              >
                <CheckCircle size={32} color="var(--success)" />
                <div>
                  <p className="font-semibold text-base" style={{ color: "var(--success)" }}>
                    Document Processed Successfully!
                  </p>
                  <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
                    Your document has been classified and is ready for analysis.
                  </p>
                </div>
              </div>

              {/* Document Details */}
              <div
                className="rounded-2xl overflow-hidden"
                style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
              >
                {/* Header */}
                <div
                  className="px-5 py-3.5 flex items-center gap-3"
                  style={{ borderBottom: "1px solid var(--card-border)", background: "var(--primary-glow)" }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "var(--primary-border)" }}
                  >
                    <FileText size={18} color="#60a5fa" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--on-surface)" }}>{result.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {result.size} · {result.pages} pages
                    </p>
                  </div>
                </div>

                {/* Classification */}
                <div className="px-5 py-4 flex flex-col gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: "var(--text-muted)" }}>
                      <Tag size={11} className="inline mr-1.5" />
                      Detected Legal Category
                    </p>
                    <CategoryBadge category={result.category} size="md" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: "var(--text-muted)" }}>
                      Classification Confidence
                    </p>
                    <div className="flex items-center gap-3">
                      <ConfidenceBadge score={result.confidence} />
                      <div className="flex-1 progress-bar">
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${result.confidence * 100}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text Preview */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: "var(--text-muted)" }}>
                      Document Preview
                    </p>
                    <div
                      className="p-4 rounded-xl text-xs leading-relaxed line-clamp-6"
                      style={{ background: "var(--background)", color: "var(--text-muted)", border: "1px solid var(--card-border)" }}
                    >
                      {result.preview}
                    </div>
                  </div>
                </div>
              </div>

              {/* Continue Button */}
              <button
                className="btn-primary w-full justify-center text-base"
                style={{ padding: "0.9rem" }}
                onClick={handleContinue}
              >
                Continue to Assistant Dashboard
                <ArrowRight size={17} />
              </button>

              <Disclaimer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
