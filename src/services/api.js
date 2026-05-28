// ─── NyayaSaar API Service ────────────────────────────────────────────────────
// Placeholder functions for future backend integration.
// Currently returns mock data with simulated network delays.

import {
  dummyDocument,
  dummySummary,
  dummyQAPairs,
  dummySimplification,
  dummySources,
} from "../data/dummyData";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Simulate a network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Upload a legal PDF document for processing.
 * @param {File} file - The PDF file to upload
 * @returns {Promise<Object>} Document metadata including id, category, confidence, preview
 */
export async function uploadDocument(file) {
  // TODO: Replace with real API call
  // const formData = new FormData();
  // formData.append("file", file);
  // const res = await fetch(`${BASE_URL}/upload`, { method: "POST", body: formData });
  // return res.json();

  await delay(2500); // Simulate upload + processing time

  if (!file.name.endsWith(".pdf")) {
    throw new Error("Only PDF files are supported.");
  }

  return {
    ...dummyDocument,
    name: file.name,
    size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
    uploadedAt: new Date().toISOString(),
  };
}

/**
 * Generate a structured legal summary for an uploaded document.
 * @param {string} documentId - The ID of the uploaded document
 * @returns {Promise<Object>} Structured summary data
 */
export async function generateSummary(documentId) {
  // TODO: Replace with real API call
  // const res = await fetch(`${BASE_URL}/documents/${documentId}/summary`);
  // return res.json();

  await delay(2000);
  return dummySummary;
}

/**
 * Ask a question about an uploaded document.
 * @param {string} documentId - The ID of the uploaded document
 * @param {string} question - The natural language question
 * @returns {Promise<Object>} Answer with category, confidence, and source chunks
 */
export async function askQuestion(documentId, question) {
  // TODO: Replace with real API call
  // const res = await fetch(`${BASE_URL}/documents/${documentId}/ask`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ question }),
  // });
  // return res.json();

  await delay(1800);

  // Match a dummy QA pair or return a generic answer
  const match = dummyQAPairs.find((qa) =>
    qa.question.toLowerCase().includes(question.toLowerCase().slice(0, 15))
  );

  if (match) return match;

  return {
    question,
    answer: `Based on the uploaded employment agreement, "${question}" — the document outlines that TechCorp Private Limited and Mr. Arjun Mehta have agreed to terms including a 90-day notice period, ₹18 LPA CTC, 12-month non-compete, and arbitration-based dispute resolution in Hyderabad. Please refer to the specific clauses in the Sources tab for detailed information.`,
    category: "General Query",
    confidence: 0.87,
    sources: [0, 1],
  };
}

/**
 * Simplify a complex legal text paragraph.
 * @param {string} text - The legal text to simplify
 * @returns {Promise<Object>} Simplified text and legal terms explained
 */
export async function simplifyText(text) {
  // TODO: Replace with real API call
  // const res = await fetch(`${BASE_URL}/simplify`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ text }),
  // });
  // return res.json();

  await delay(1500);
  return {
    ...dummySimplification,
    original: text,
  };
}

/**
 * Fetch all source chunks for a document (for the Sources tab).
 * @param {string} documentId - The ID of the document
 * @returns {Promise<Array>} Array of source chunks
 */
export async function getSourceChunks(documentId) {
  // TODO: Replace with real API call
  // const res = await fetch(`${BASE_URL}/documents/${documentId}/chunks`);
  // return res.json();

  await delay(800);
  return dummySources;
}
