import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PreviewStudioPage from "./pages/PreviewStudioPage";
import PromptStudioPage from "./pages/PromptStudioPage";
import DeploymentsPage from "./pages/DeploymentsPage";
import HowAiThinksPage from "./pages/HowAiThinksPage";
import ProductPage from "./pages/ProductPage";
import SecurityPage from "./pages/SecurityPage";
import IntegrationsPage from "./pages/IntegrationsPage";
import DocsPage from "./pages/DocsPage";
import TransformedSitePage from "./pages/TransformedSitePage";

export default function App() {
  return (
    <AuthProvider>
      <div className="bg-[#020617] text-white min-h-screen flex flex-col justify-between font-sans">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<PromptStudioPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/preview-studio" element={<PreviewStudioPage />} />
            <Route path="/style-forge" element={<PromptStudioPage />} />
            <Route path="/prompt-studio" element={<Navigate to="/style-forge" replace />} />
            <Route path="/transformed/:styleId" element={<TransformedSitePage />} />
            <Route path="/deployments" element={<DeploymentsPage />} />
            <Route path="/how-ai-thinks" element={<HowAiThinksPage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/integrations" element={<IntegrationsPage />} />
            <Route path="/docs" element={<DocsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
