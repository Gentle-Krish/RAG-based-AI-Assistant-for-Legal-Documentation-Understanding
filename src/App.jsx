import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import UploadPage from "./pages/UploadPage";
import AssistantPage from "./pages/AssistantPage";
import EvaluationPage from "./pages/EvaluationPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen transition-colors duration-300" style={{ background: "var(--surface)", color: "var(--on-surface)" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/evaluation" element={<EvaluationPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
