"use client";

import React, { Suspense, useEffect, useRef, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Download,
  X,
  Globe,
  CheckCircle2,
  ExternalLink,
  Loader2,
  RefreshCw,
  Sparkles,
  Code2,
} from "lucide-react";

interface StyleOption {
  id: string;
  name: string;
  color: string;
  desc: string;
}

const STYLE_OPTIONS: StyleOption[] = [
  {
    id: "cyber-neon",
    name: "Cyber Neon",
    color: "#22D3EE",
    desc: "Vaporwave + electric glow",
  },
  {
    id: "glassmorphism",
    name: "Glassmorphism Pro",
    color: "#A78BFA",
    desc: "Frosted depth & blur",
  },
  {
    id: "apple-minimal",
    name: "Apple Minimal",
    color: "#FFFFFF",
    desc: "Clean luxury whitespace",
  },
  {
    id: "quantum",
    name: "Quantum Gradient",
    color: "#C084FC",
    desc: "Holographic energy fields",
  },
  {
    id: "holographic",
    name: "Holographic UI",
    color: "#67E8F9",
    desc: "Floating light layers",
  },
  {
    id: "liquid-metal",
    name: "Liquid Metal",
    color: "#F472B6",
    desc: "Chrome liquid reflections",
  },
];

interface AnalysisReport {
  url: string;
  title: string;
  layout: string;
  colors: string[];
  typography: string;
  components: string[];
  industry: string;
  audience: string;
  uxScore: number;
  metadata?: {
    description?: string;
    ogImage?: string;
    headingsCount?: number;
    linksCount?: number;
    imagesCount?: number;
  };
}

const DEFAULT_REPORT: AnalysisReport = {
  url: "https://stripe.com",
  title: "Stripe | Financial Infrastructure to Grow Your Revenue",
  layout: "Hero → Feature Grid → Pricing → Testimonials → Footer",
  colors: ["#1A73E8", "#0F172A", "#FFFFFF", "#64748B"],
  typography: "Inter + Satoshi (Modern Sans)",
  components: ["Navigation", "Hero CTA", "Cards", "Pricing Tables", "Forms"],
  industry: "SaaS Platform",
  audience: "Developers & Startups",
  uxScore: 87,
};

function normalizeWebsiteUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function PreviewStudioContent() {
  const searchParams = useSearchParams();
  const queryUrlParam = searchParams.get("url");

  const [url, setUrl] = useState(
    queryUrlParam ? normalizeWebsiteUrl(queryUrlParam) : "https://stripe.com"
  );
  const [activeUrl, setActiveUrl] = useState(
    queryUrlParam ? normalizeWebsiteUrl(queryUrlParam) : "https://stripe.com"
  );
  const [isAnalyzing, setIsAnalyzing] = useState(Boolean(queryUrlParam));
  const [analysisComplete, setAnalysisComplete] = useState(!queryUrlParam);
  const [progress, setProgress] = useState(queryUrlParam ? 0 : 100);
  const [report, setReport] = useState<AnalysisReport | null>(
    queryUrlParam ? null : DEFAULT_REPORT
  );
  const [analysisId, setAnalysisId] = useState<string | null>(null);
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>("cyber-neon");
  const [pendingStyleId, setPendingStyleId] = useState<string | null>(null);
  const [verifiedUrl, setVerifiedUrl] = useState<string | null>(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [transformationApplied, setTransformationApplied] = useState(true);
  const [transformedHtml, setTransformedHtml] = useState<string | null>(null);
  const [transformedCss, setTransformedCss] = useState<string>("");
  const [forgedViewMode, setForgedViewMode] = useState<"live" | "component">("live");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [originalIframeLoaded, setOriginalIframeLoaded] = useState(false);
  const [forgedIframeLoaded, setForgedIframeLoaded] = useState(false);
  const [proxyRefreshKey, setProxyRefreshKey] = useState(0);

  // Verification Form Inputs
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const lastAutoAnalyzedRef = useRef<string | null>(null);

  const handleAnalyze = useCallback(
    async (overrideUrl?: string) => {
      const targetInput = overrideUrl ?? url;
      const normalized = normalizeWebsiteUrl(targetInput);
      if (!normalized) return;

      setUrl(normalized);
      setActiveUrl(normalized);
      setVerifiedUrl(null);
      setPendingStyleId(null);
      setOriginalIframeLoaded(false);
      setForgedIframeLoaded(false);
      setIsAnalyzing(true);
      setAnalysisComplete(false);
      setProgress(15);

      const apiPromise = fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalized }),
      })
        .then((res) => res.json())
        .catch(() => null);

      const steps = [30, 55, 80, 100];
      for (let i = 0; i < steps.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 350));
        setProgress(steps[i]);
      }

      const data = await apiPromise;
      const resolvedReport: AnalysisReport =
        data?.success && data?.report
          ? data.report
          : {
              ...DEFAULT_REPORT,
              url: normalized,
              title: normalized.replace(/^https?:\/\//, "").split("/")[0],
            };

      if (data?.id) {
        setAnalysisId(data.id);
      }

      setReport(resolvedReport);
      setTransformationApplied(true);
      if (!selectedStyleId) {
        setSelectedStyleId("cyber-neon");
      }

      // Fetch transformed component HTML in background
      try {
        const transRes = await fetch("/api/transform", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            analysisId: data?.id,
            presetId: selectedStyleId || "cyber-neon",
            fallbackReport: resolvedReport,
          }),
        });
        const transData = await transRes.json();
        if (transData?.success && transData?.transformation?.htmlPreview) {
          setTransformedHtml(transData.transformation.htmlPreview);
          setTransformedCss(transData.transformation.css || "");
        }
      } catch {
        // Fallback handled by live proxy iframe
      }

      setAnalysisComplete(true);
      setIsAnalyzing(false);
    },
    [url, selectedStyleId]
  );

  // Auto-analyze when ?url= query parameter is provided
  useEffect(() => {
    if (queryUrlParam) {
      const normalized = normalizeWebsiteUrl(queryUrlParam);
      if (normalized && lastAutoAnalyzedRef.current !== normalized) {
        lastAutoAnalyzedRef.current = normalized;
        handleAnalyze(normalized);
      }
    }
  }, [queryUrlParam, handleAnalyze]);

  const handleSelectStyle = (id: string) => {
    if (verifiedUrl === activeUrl) {
      setSelectedStyleId(id);
      setForgedIframeLoaded(false);
      // Already verified for this domain; update transformation preview smoothly
      fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          analysisId,
          presetId: id,
          fallbackReport: report,
        }),
      })
        .then((res) => res.json())
        .then((transData) => {
          if (transData?.success && transData?.transformation?.htmlPreview) {
            setTransformedHtml(transData.transformation.htmlPreview);
            setTransformedCss(transData.transformation.css || "");
          }
        })
        .catch(() => {});
    } else {
      setPendingStyleId(id);
      setShowVerifyModal(true);
    }
  };

  const handleVerifyAndApply = async () => {
    const styleToApply = pendingStyleId || selectedStyleId || "cyber-neon";
    setShowVerifyModal(false);
    setSelectedStyleId(styleToApply);
    setPendingStyleId(null);
    setVerifiedUrl(activeUrl);
    setTransformationApplied(true);
    setForgedIframeLoaded(false);

    // Log verify endpoint and build transformation package
    try {
      await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: activeUrl,
          fullName: fullName || "Verified Developer",
          email: email || "dev@company.com",
          company: company || "Independent",
        }),
      });

      const transRes = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          analysisId,
          presetId: styleToApply,
          fallbackReport: report,
        }),
      });
      const transData = await transRes.json();
      if (transData?.success && transData?.transformation?.htmlPreview) {
        setTransformedHtml(transData.transformation.htmlPreview);
        setTransformedCss(transData.transformation.css || "");
      }
    } catch (e) {
      console.warn("Verification/Transform API log:", e);
    }

    setTimeout(() => {
      setShowSuccessModal(true);
    }, 600);
  };

  const handleDownloadZip = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: activeUrl,
          title: report?.title || `${report?.industry || "StyleShift"} Portal`,
          presetId: selectedStyleId || "cyber-neon",
          report,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const downloadUrl = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = `styleshift-${selectedStyleId || "cyber-neon"}-aesthetic.zip`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(downloadUrl);
      }
    } catch (err) {
      console.error("Export download failed:", err);
    } finally {
      setIsDownloading(false);
    }
  };

  const selectedPreset = STYLE_OPTIONS.find((s) => s.id === selectedStyleId);
  const originalProxyUrl = `/api/proxy?url=${encodeURIComponent(activeUrl)}&_k=${proxyRefreshKey}`;
  const forgedProxyUrl = `/api/proxy?url=${encodeURIComponent(activeUrl)}&preset=${encodeURIComponent(
    selectedStyleId || "cyber-neon"
  )}&_k=${proxyRefreshKey}`;

  return (
    <div className="bg-[#020617] text-white min-h-screen overflow-hidden font-sans">
      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[56vh] flex items-center justify-center border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(#22D3EE_0.8px,transparent_1px)] bg-[length:40px_40px] opacity-10 pointer-events-none" />
          <div className="max-w-4xl text-center px-8 relative z-10 py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex px-6 py-2 bg-white/5 border border-white/10 rounded-3xl text-sm tracking-widest mb-8 text-[#22D3EE]"
            >
              AI POWERED PREVIEW STUDIO
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter mb-6 leading-none">
              Preview Studio
            </h1>

            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Analyze any website. Instantly generate breathtaking futuristic transformations.
            </p>

            {/* URL Input Form */}
            <div className="mt-12 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4 bg-[#111827] border border-white/10 rounded-3xl p-2 shadow-2xl focus-within:border-[#22D3EE]/50 transition-colors">
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && url && handleAnalyze()}
                  placeholder="https://yourwebsite.com"
                  className="flex-1 bg-transparent px-8 py-3 text-lg outline-none placeholder:text-white/40 text-white"
                />
                <motion.button
                  data-analyze-btn="true"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleAnalyze()}
                  disabled={isAnalyzing || !url}
                  className="px-10 py-4 bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-black font-semibold rounded-2xl flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl shadow-[#22D3EE]/50 transition-all cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {isAnalyzing ? "FORGING..." : "ANALYZE WEBSITE"}
                  <ArrowRight size={20} />
                </motion.button>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-white/50">
                <span>Try demo websites:</span>
                {["stripe.com", "linear.app", "apple.com", "shopify.com"].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => handleAnalyze(`https://${sample}`)}
                    className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-[#22D3EE] border border-white/10 transition-colors cursor-pointer"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AI Progress Section */}
        <AnimatePresence>
          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 border-b border-white/10 bg-[#0A0F1C]"
            >
              <div className="max-w-2xl mx-auto px-8 text-center">
                <div className="text-[#22D3EE] text-sm tracking-[4px] mb-8 font-mono">
                  AI INTELLIGENCE ENGINE ACTIVE
                </div>

                <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-8">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#22D3EE] to-[#C084FC]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.35 }}
                  />
                </div>

                <div className="grid grid-cols-4 gap-6 text-sm">
                  {["Scanning", "DOM Parse", "Component AI", "Brand Intelligence"].map(
                    (step, idx) => (
                      <div
                        key={step}
                        className={`flex flex-col items-center transition-colors ${
                          progress > (idx + 1) * 20
                            ? "text-[#22D3EE]"
                            : "text-white/40"
                        }`}
                      >
                        <div
                          className={`w-6 h-px mb-3 ${
                            progress > (idx + 1) * 20
                              ? "bg-[#22D3EE]"
                              : "bg-white/30"
                          }`}
                        />
                        {step}
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Analysis Results & Report */}
        <AnimatePresence>
          {analysisComplete && report && (
            <div className="max-w-screen-2xl mx-auto px-8 pb-32">
              <div className="grid lg:grid-cols-12 gap-12 mt-16 items-start">
                {/* Left Browser Mockup with Live Preview Iframe */}
                <div className="lg:col-span-7">
                  <div className="bg-[#111827] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="h-14 bg-black flex items-center px-6 gap-3 border-b border-white/10">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-amber-500" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500" />
                      </div>
                      <div className="flex-1 text-center text-xs text-white/60 font-mono truncate px-4">
                        {activeUrl}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setOriginalIframeLoaded(false);
                            setProxyRefreshKey((k) => k + 1);
                          }}
                          title="Reload Preview"
                          className="p-1.5 rounded-lg text-white/50 hover:text-[#22D3EE] hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <RefreshCw size={14} />
                        </button>
                        <a
                          href={activeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open Original Site"
                          className="p-1.5 rounded-lg text-white/50 hover:text-[#22D3EE] hover:bg-white/5 transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>

                    <div className="aspect-video bg-zinc-950 relative overflow-hidden">
                      {!originalIframeLoaded && (
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-zinc-950/90 text-white/60 gap-3">
                          <Loader2 className="w-7 h-7 animate-spin text-[#22D3EE]" />
                          <span className="text-xs font-mono tracking-widest uppercase">
                            Loading Live Website Preview...
                          </span>
                        </div>
                      )}
                      <iframe
                        key={`orig-${activeUrl}-${proxyRefreshKey}`}
                        src={originalProxyUrl}
                        sandbox="allow-scripts allow-forms allow-popups"
                        title="Original Website Preview"
                        onLoad={() => setOriginalIframeLoaded(true)}
                        className="w-full h-full border-0 bg-white"
                      />
                      <div className="absolute bottom-4 left-4 z-20 text-[11px] bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 font-mono text-white/80 pointer-events-none">
                        LIVE ORIGINAL: {activeUrl}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right AI Report */}
                <div className="lg:col-span-5 space-y-6">
                  <h3 className="text-4xl font-semibold tracking-tight">
                    AI Intelligence Report
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#111827] border border-white/10 rounded-3xl p-6 sm:col-span-2"
                    >
                      <div className="text-[#22D3EE] text-xs tracking-widest uppercase mb-1.5 font-mono">
                        DETECTED SITE
                      </div>
                      <div className="text-lg font-medium text-white break-words">
                        {report.title || report.url}
                      </div>
                      <div className="text-xs text-white/50 font-mono truncate mt-1">
                        {report.url}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 }}
                      className="bg-[#111827] border border-white/10 rounded-3xl p-6"
                    >
                      <div className="text-[#22D3EE] text-xs tracking-widest uppercase mb-1.5 font-mono">
                        INDUSTRY
                      </div>
                      <div className="text-base text-white/90">{report.industry}</div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="bg-[#111827] border border-white/10 rounded-3xl p-6"
                    >
                      <div className="text-[#22D3EE] text-xs tracking-widest uppercase mb-1.5 font-mono">
                        UX SCORE
                      </div>
                      <div className="text-2xl font-semibold text-white">
                        {report.uxScore} <span className="text-sm text-white/40">/ 100</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]"
                          style={{ width: `${report.uxScore}%` }}
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                      className="bg-[#111827] border border-white/10 rounded-3xl p-6 sm:col-span-2"
                    >
                      <div className="text-[#22D3EE] text-xs tracking-widest uppercase mb-1.5 font-mono">
                        LAYOUT ARCHITECTURE
                      </div>
                      <div className="text-sm leading-relaxed text-white/90">
                        {report.layout}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-[#111827] border border-white/10 rounded-3xl p-6"
                    >
                      <div className="text-[#22D3EE] text-xs tracking-widest uppercase mb-2 font-mono">
                        COLORS
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {report.colors.map((hex) => (
                          <div
                            key={hex}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono"
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-white/30"
                              style={{ backgroundColor: hex }}
                            />
                            <span>{hex}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                      className="bg-[#111827] border border-white/10 rounded-3xl p-6"
                    >
                      <div className="text-[#22D3EE] text-xs tracking-widest uppercase mb-1.5 font-mono">
                        TYPOGRAPHY & AUDIENCE
                      </div>
                      <div className="text-sm text-white/90">{report.typography}</div>
                      <div className="text-xs text-white/50 mt-1.5">{report.audience}</div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-[#111827] border border-white/10 rounded-3xl p-6 sm:col-span-2"
                    >
                      <div className="text-[#22D3EE] text-xs tracking-widest uppercase mb-2 font-mono">
                        DETECTED COMPONENTS
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {report.components.map((comp) => (
                          <span
                            key={comp}
                            className="px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs text-[#22D3EE]"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Style Forge Presets Selection */}
              <div className="mt-28">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <div className="text-[#22D3EE] tracking-[3px] text-sm font-mono">
                      STYLE FORGE ENGINE
                    </div>
                    <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mt-2">
                      Choose Your Future
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {STYLE_OPTIONS.map((style, idx) => {
                    const isSelected = selectedStyleId === style.id;
                    return (
                      <motion.div
                        key={style.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * idx }}
                        whileHover={{ y: -8 }}
                        onClick={() => handleSelectStyle(style.id)}
                        className={`group bg-[#111827] rounded-3xl overflow-hidden cursor-pointer transition-all shadow-xl border ${
                          isSelected
                            ? "border-[#22D3EE] shadow-[#22D3EE]/20"
                            : "border-white/10 hover:border-[#22D3EE]/50"
                        }`}
                      >
                        <div
                          className="h-64 relative flex items-center justify-center overflow-hidden px-6"
                          style={{
                            background: `linear-gradient(135deg, #111827, ${style.color}18)`,
                          }}
                        >
                          <div className="text-3xl xl:text-4xl font-bold opacity-35 group-hover:opacity-90 transition-all duration-300 text-center max-w-full">
                            {style.name.split(" ")[0]}
                          </div>
                        </div>

                        <div className="p-8">
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <div className="font-semibold text-2xl group-hover:text-white transition-colors">
                                {style.name}
                              </div>
                              <div className="text-white/70 mt-1 text-sm">
                                {style.desc}
                              </div>
                            </div>
                            <div
                              className="w-9 h-9 rounded-2xl flex-shrink-0 shadow-md"
                              style={{ background: style.color }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Transformed Comparison View */}
              <AnimatePresence>
                {transformationApplied && selectedPreset && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-28 border-t border-white/10 pt-20"
                  >
                    <div className="text-center mb-12">
                      <div className="inline text-[#22D3EE] text-sm tracking-widest font-mono">
                        TRANSFORMATION APPLIED
                      </div>
                      <h3 className="text-5xl md:text-6xl font-semibold tracking-tight mt-3">
                        {selectedPreset.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                      {/* Original Preview */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="uppercase text-xs tracking-widest text-white/60 font-mono">
                            ORIGINAL ({activeUrl.replace(/^https?:\/\//, "").split("/")[0]})
                          </div>
                        </div>
                        <div className="border border-white/15 rounded-3xl overflow-hidden bg-zinc-950 aspect-video relative shadow-xl">
                          <iframe
                            key={`cmp-orig-${activeUrl}-${proxyRefreshKey}`}
                            src={originalProxyUrl}
                            sandbox="allow-scripts allow-forms allow-popups"
                            title="Original Design Comparison"
                            className="w-full h-full border-0 bg-white"
                          />
                        </div>
                      </div>

                      {/* Forged Transformed Preview */}
                      <div>
                        <div className="flex items-center justify-between mb-4 gap-3">
                          <div className="uppercase text-xs tracking-widest text-[#22D3EE] font-mono">
                            FORGED WITH {selectedPreset.name}
                          </div>
                          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setForgedViewMode("live")}
                              className={`px-3 py-1 rounded-full flex items-center gap-1 transition-colors cursor-pointer ${
                                forgedViewMode === "live"
                                  ? "bg-[#22D3EE] text-black font-semibold"
                                  : "text-white/70 hover:text-white"
                              }`}
                            >
                              <Sparkles size={12} />
                              Live Restyle
                            </button>
                            <button
                              type="button"
                              onClick={() => setForgedViewMode("component")}
                              className={`px-3 py-1 rounded-full flex items-center gap-1 transition-colors cursor-pointer ${
                                forgedViewMode === "component"
                                  ? "bg-[#22D3EE] text-black font-semibold"
                                  : "text-white/70 hover:text-white"
                              }`}
                            >
                              <Code2 size={12} />
                              Hero Shell
                            </button>
                          </div>
                        </div>

                        <motion.div
                          initial={{ scale: 0.97, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="rounded-3xl overflow-hidden bg-[#030712] aspect-video relative"
                          style={{
                            border: `1px solid ${selectedPreset.color}80`,
                            boxShadow: `0 0 80px -20px ${selectedPreset.color}60`,
                          }}
                        >
                          {forgedViewMode === "live" ? (
                            <>
                              {!forgedIframeLoaded && (
                                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#030712]/90 text-white/60 gap-3">
                                  <Loader2 className="w-7 h-7 animate-spin text-[#22D3EE]" />
                                  <span className="text-xs font-mono tracking-widest uppercase">
                                    Applying {selectedPreset.name} Aesthetics...
                                  </span>
                                </div>
                              )}
                              <iframe
                                key={`cmp-forged-${activeUrl}-${selectedPreset.id}-${proxyRefreshKey}`}
                                src={forgedProxyUrl}
                                sandbox="allow-scripts allow-forms allow-popups"
                                title={`Forged with ${selectedPreset.name}`}
                                onLoad={() => setForgedIframeLoaded(true)}
                                className="w-full h-full border-0 bg-[#030712]"
                              />
                            </>
                          ) : (
                            <iframe
                              key={`cmp-shell-${activeUrl}-${selectedPreset.id}`}
                              srcDoc={
                                transformedHtml
                                  ? transformedHtml.replace(
                                      '<link rel="stylesheet" href="styles.css">',
                                      `<style>${transformedCss}
                                      body { min-height: 100vh; padding: 1.5rem !important; box-sizing: border-box; }
                                      h1 { font-size: clamp(1.75rem, 4vw, 2.75rem) !important; margin-bottom: 0.5rem !important; }
                                      p { font-size: 0.95rem !important; margin-bottom: 1.25rem !important; }
                                      .styleshift-card { padding: 1.25rem !important; }
                                      </style>`
                                    )
                                  : `<html><body style="background:#030712;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0"><div style="text-align:center"><h2 style="color:${selectedPreset.color}">${selectedPreset.name}</h2><p>${report.title}</p></div></body></html>`
                              }
                              sandbox="allow-scripts"
                              title="Generated Aesthetic Shell"
                              className="w-full h-full border-0 bg-[#030712]"
                            />
                          )}
                        </motion.div>
                      </div>
                    </div>

                    {/* Download Trigger Button */}
                    <div className="mt-16 flex justify-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          if (verifiedUrl === activeUrl) {
                            setShowSuccessModal(true);
                          } else {
                            setPendingStyleId(selectedStyleId || "cyber-neon");
                            setShowVerifyModal(true);
                          }
                        }}
                        className="flex items-center gap-4 bg-white text-black px-14 py-6 rounded-3xl text-lg font-semibold shadow-2xl shadow-[#22D3EE]/30 hover:bg-[#22D3EE] hover:text-white transition-all cursor-pointer"
                      >
                        <Download className="w-6 h-6" />
                        DOWNLOAD STYLE PACKAGE
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>

        {/* Verification Modal */}
        <AnimatePresence>
          {showVerifyModal && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-[#111827] border border-white/10 rounded-3xl w-full max-w-lg p-10 relative shadow-2xl"
              >
                <button
                  onClick={() => setShowVerifyModal(false)}
                  className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>

                <div className="text-center mb-8">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#22D3EE]/30">
                    <Globe className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-3xl font-semibold">
                    Website Verification Required
                  </h3>
                  <p className="text-white/60 mt-3 text-sm">
                    We need to confirm ownership before applying the transformation.
                  </p>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-black border border-white/20 rounded-2xl px-6 py-4 text-base outline-none focus:border-[#22D3EE] transition-colors"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work Email"
                    className="w-full bg-black border border-white/20 rounded-2xl px-6 py-4 text-base outline-none focus:border-[#22D3EE] transition-colors"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company / Organization"
                    className="w-full bg-black border border-white/20 rounded-2xl px-6 py-4 text-base outline-none focus:border-[#22D3EE] transition-colors"
                  />
                </div>

                <div className="mt-6 flex items-center gap-3 text-sm text-white/80">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    id="consent-check"
                    className="w-5 h-5 accent-[#22D3EE] cursor-pointer"
                  />
                  <label htmlFor="consent-check" className="cursor-pointer select-none">
                    I confirm I own or have permission to transform this website
                  </label>
                </div>

                <motion.button
                  onClick={handleVerifyAndApply}
                  disabled={!confirmed}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-8 w-full py-5 bg-gradient-to-r from-[#22D3EE] to-[#C084FC] text-black font-semibold rounded-3xl text-lg disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-all shadow-xl shadow-[#22D3EE]/20"
                >
                  VERIFY & APPLY TRANSFORMATION
                </motion.button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Download Package Modal */}
        <AnimatePresence>
          {showSuccessModal && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-3xl z-[200] flex items-center justify-center p-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="text-center max-w-md w-full bg-[#111827] border border-white/10 rounded-3xl p-10 shadow-2xl relative"
              >
                <div className="mx-auto w-24 h-24 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mb-8 shadow-[0_0_100px_30px] shadow-emerald-500/50">
                  <CheckCircle2 className="w-14 h-14 text-black" />
                </div>

                <h2 className="text-4xl font-semibold tracking-tight mb-4">
                  Transformation Complete!
                </h2>

                <p className="text-lg text-white/70 mb-10">
                  Your futuristic design package is ready.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setShowSuccessModal(false)}
                    className="px-8 py-4 border border-white/30 rounded-2xl text-sm font-medium hover:bg-white/5 transition-all text-white/80 hover:text-white cursor-pointer"
                  >
                    BACK TO STUDIO
                  </button>
                  <button
                    onClick={handleDownloadZip}
                    disabled={isDownloading}
                    className="px-10 py-4 bg-white text-black rounded-2xl font-semibold flex items-center justify-center gap-3 hover:bg-[#22D3EE] hover:text-white transition-all shadow-lg shadow-[#22D3EE]/30 cursor-pointer disabled:opacity-60"
                  >
                    {isDownloading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Download className="w-5 h-5" />
                    )}
                    {isDownloading ? "BUILDING ZIP..." : "DOWNLOAD ZIP"}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function PreviewStudio() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#020617] text-white min-h-screen flex items-center justify-center pt-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#22D3EE]" />
        </div>
      }
    >
      <PreviewStudioContent />
    </Suspense>
  );
}
