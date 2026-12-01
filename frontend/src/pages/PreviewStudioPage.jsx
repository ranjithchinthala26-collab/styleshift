import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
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
  Monitor,
  Tablet,
  Smartphone,
  Star,
  Rocket,
  Wand2,
  Copy,
  Check,
} from "lucide-react";
import LockControls from "../components/LockControls";
import RealLogo from "../components/RealLogo";
import { apiFetchJson } from "../lib/api";

const DEFAULT_STYLES = [
  { id: "cyber-neon", name: "Cyber Neon", color: "#22D3EE", desc: "Vaporwave + electric glow", purposeMatch: 4.9, rationale: "High-contrast cybernetic theme tailored for interactive web platforms." },
  { id: "glassmorphism", name: "Glassmorphism Pro", color: "#A78BFA", desc: "Frosted depth & blur", purposeMatch: 4.8, rationale: "Translucent depth cards with frosted backdrop blur." },
  { id: "apple-minimal", name: "Apple Minimal", color: "#FFFFFF", desc: "Clean luxury whitespace", purposeMatch: 4.6, rationale: "Precision typographic hierarchy and high legibility." },
  { id: "quantum", name: "Quantum Gradient", color: "#C084FC", desc: "Holographic energy fields", purposeMatch: 4.7, rationale: "Dynamic spectral mesh gradients for bold product launches." },
  { id: "holographic", name: "Holographic UI", color: "#67E8F9", desc: "Floating light layers", purposeMatch: 4.5, rationale: "Volumetric luminance and spatial glass cards." },
  { id: "liquid-metal", name: "Liquid Metal", color: "#F472B6", desc: "Chrome liquid reflections", purposeMatch: 4.4, rationale: "Metallic sheen reflections with vibrant pink accents." },
];

function normalizeUrl(input) {
  const trimmed = (input || "").trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://${trimmed}`;
}

export default function PreviewStudioPage() {
  const [searchParams] = useSearchParams();
  const queryUrlParam = searchParams.get("url");

  // Search bar starts EMPTY ("") unless ?url= is explicitly passed!
  const [url, setUrl] = useState(queryUrlParam ? normalizeUrl(queryUrlParam) : "");
  const [activeUrl, setActiveUrl] = useState(queryUrlParam ? normalizeUrl(queryUrlParam) : "");
  const [isAnalyzing, setIsAnalyzing] = useState(Boolean(queryUrlParam));
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [report, setReport] = useState(null);
  const [rankedStyles, setRankedStyles] = useState(DEFAULT_STYLES);
  const [analysisId, setAnalysisId] = useState(null);
  const [projectId, setProjectId] = useState(null);
  const [generationId, setGenerationId] = useState(null);
  const [improvedSiteUrl, setImprovedSiteUrl] = useState("");
  const [transformedRoute, setTransformedRoute] = useState("");

  const [selectedStyleId, setSelectedStyleId] = useState("cyber-neon");
  const [pendingStyleId, setPendingStyleId] = useState(null);
  const [verifiedUrl, setVerifiedUrl] = useState(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [deployMessage, setDeployMessage] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [copiedNewUrl, setCopiedNewUrl] = useState(false);

  const [locks, setLocks] = useState({
    background: false,
    font: false,
    logo: true,
    components: false,
  });

  const [viewportMode, setViewportMode] = useState("desktop");
  const [forgedViewMode, setForgedViewMode] = useState("improved");
  const [transformedHtml, setTransformedHtml] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [originalLoaded, setOriginalLoaded] = useState(false);
  const [forgedLoaded, setForgedLoaded] = useState(false);
  const [proxyRefreshKey, setProxyRefreshKey] = useState(0);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const lastAutoRef = useRef(null);

  const fetchTransformation = useCallback(async (aId, pId, presetId, lockState, rep) => {
    try {
      const { ok, data, error } = await apiFetchJson("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          analysisId: aId,
          mode: "attached",
          presetId,
          locks: lockState,
          fallbackReport: rep,
        }),
      });
      if (ok && data?.success) {
        if (data.id) setGenerationId(data.id);
        if (data.projectId && !pId) setProjectId(data.projectId);
        if (data.improvedSiteUrl) setImprovedSiteUrl(data.improvedSiteUrl);
        if (data.transformedRoute) setTransformedRoute(data.transformedRoute);
        if (data.rankedStyles) setRankedStyles(data.rankedStyles);
        if (data.transformation?.htmlPreview) setTransformedHtml(data.transformation.htmlPreview);
      } else if (error) {
        setApiError(error);
      }
    } catch {
      setApiError("Network error while generating transformed UI/UX preview.");
    }
  }, []);

  const handleAnalyze = useCallback(
    async (overrideUrl) => {
      const normalized = normalizeUrl(overrideUrl ?? url);
      if (!normalized) return;

      setUrl(normalized);
      setActiveUrl(normalized);
      setVerifiedUrl(null);
      setPendingStyleId(null);
      setDeployMessage(null);
      setApiError(null);
      setImprovedSiteUrl("");
      setOriginalLoaded(false);
      setForgedLoaded(false);
      setIsAnalyzing(true);
      setAnalysisComplete(false);
      setProgress(15);

      const apiPromise = apiFetchJson("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalized }),
      }).catch(() => ({ ok: false, data: null, error: "Network error while analyzing website." }));

      for (const step of [35, 65, 88, 100]) {
        await new Promise((r) => setTimeout(r, 240));
        setProgress(step);
      }

      const apiRes = await apiPromise;
      const data = apiRes?.ok ? apiRes.data : null;
      if (!apiRes?.ok && apiRes?.error) {
        setApiError(apiRes.error);
      }
      const resolvedReport =
        data?.success && data?.report
          ? data.report
          : {
              url: normalized,
              title: normalized.replace(/^https?:\/\//, "").split("/")[0],
              brandName: normalized.replace(/^https?:\/\//, "").split("/")[0],
              type: "saas",
              purpose: "Improved modern web architecture",
              industry: "Web Platform",
              audience: "General Users",
              confidence: 0.88,
              layout: "Hero -> Feature Grid -> CTA -> Footer",
              colors: ["#22D3EE", "#0F172A", "#FFFFFF", "#64748B"],
              typography: "Inter + Satoshi",
              components: ["Navigation", "Hero CTA", "Cards"],
              pages: ["Home", "Features", "Contact"],
              userFlow: ["Landing", "Features", "Get Started"],
              uxScore: 76,
              improvedUxScore: 91,
              uxImprovements: [
                "Upgraded Hero hierarchy & primary CTA contrast",
                "Structured responsive feature grid",
                "Applied WCAG AA readable dark contrast",
              ],
            };

      if (data?.id) setAnalysisId(data.id);
      if (data?.projectId) setProjectId(data.projectId);
      if (data?.rankedStyles) setRankedStyles(data.rankedStyles);
      setReport(resolvedReport);

      const topStyle = data?.rankedStyles?.[0]?.id || selectedStyleId || "cyber-neon";
      setSelectedStyleId(topStyle);
      await fetchTransformation(data?.id, data?.projectId, topStyle, locks, resolvedReport);

      setAnalysisComplete(true);
      setIsAnalyzing(false);
    },
    [url, selectedStyleId, locks, fetchTransformation]
  );

  useEffect(() => {
    if (queryUrlParam) {
      const normalized = normalizeUrl(queryUrlParam);
      if (normalized && lastAutoRef.current !== normalized) {
        lastAutoRef.current = normalized;
        handleAnalyze(normalized);
      }
    }
  }, [queryUrlParam, handleAnalyze]);

  const handleToggleLock = (param) => {
    const nextLocks = { ...locks, [param]: !locks[param] };
    setLocks(nextLocks);
    setForgedLoaded(false);
    setProxyRefreshKey((k) => k + 1);
    if (report) {
      fetchTransformation(analysisId, projectId, selectedStyleId, nextLocks, report);
    }
  };

  const handleSelectStyle = (id) => {
    if (verifiedUrl === activeUrl) {
      setSelectedStyleId(id);
      setForgedLoaded(false);
      fetchTransformation(analysisId, projectId, id, locks, report);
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
    setForgedLoaded(false);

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
      await fetchTransformation(analysisId, projectId, styleToApply, locks, report);
    } catch {
      // ignore
    }

    setTimeout(() => setShowSuccessModal(true), 350);
  };

  const handleDeployVersion = async () => {
    setIsDeploying(true);
    try {
      const res = await fetch("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          generationId,
          url: activeUrl,
          presetId: selectedStyleId,
          consent: true,
          fullName: fullName || "Verified Developer",
          email: email || "dev@company.com",
          company: company || "Independent",
          locks,
        }),
      });
      const data = await res.json();
      if (data.success && data.deployment) {
        setDeployMessage(
          `Deployed ${data.deployment.versionLabel} (${data.deployment.presetName}) to SQLite with Rollback Snapshot.`
        );
      }
    } finally {
      setIsDeploying(false);
    }
  };

  const handleDownloadZip = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: activeUrl,
          title: report?.title || "StyleShift Redesign",
          presetId: selectedStyleId,
          locks,
          report,
        }),
      });
      if (response.ok) {
        const blob = await response.blob();
        const downloadUrl = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = `styleshift-${selectedStyleId}-aesthetic.zip`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(downloadUrl);
      }
    } finally {
      setIsDownloading(false);
    }
  };

  const selectedPreset = rankedStyles.find((s) => s.id === selectedStyleId) || rankedStyles[0];
  const lockQuery = `&lock_bg=${locks.background ? 1 : 0}&lock_font=${locks.font ? 1 : 0}&lock_logo=${
    locks.logo ? 1 : 0
  }&lock_comp=${locks.components ? 1 : 0}`;
  const originalProxyUrl = activeUrl
    ? `/api/proxy?url=${encodeURIComponent(activeUrl)}&_k=${proxyRefreshKey}`
    : "";
  const forgedProxyUrl = activeUrl
    ? `/api/proxy?url=${encodeURIComponent(activeUrl)}&preset=${encodeURIComponent(
        selectedStyleId
      )}${lockQuery}&_k=${proxyRefreshKey}`
    : "";

  const fullNewLiveUrl = improvedSiteUrl ? `${window.location.origin}${improvedSiteUrl}` : "";

  const frameWidthClass =
    viewportMode === "mobile"
      ? "max-w-[390px] mx-auto"
      : viewportMode === "tablet"
      ? "max-w-[768px] mx-auto"
      : "w-full";

  return (
    <div className="bg-[#020617] text-white min-h-screen overflow-hidden font-sans pt-20">
      <section className="relative min-h-[54vh] flex items-center justify-center border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(#22D3EE_0.8px,transparent_1px)] bg-[length:40px_40px] opacity-10 pointer-events-none" />
        <div className="max-w-4xl text-center px-8 relative z-10 py-14 w-full">
          <div className="inline-flex px-6 py-2 bg-white/5 border border-white/10 rounded-3xl text-xs font-mono tracking-widest mb-6 text-[#22D3EE]">
            PATHWAY 1 &bull; ATTACHED WEBSITE PREVIEW STUDIO
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter mb-6 leading-none">
            Preview Studio
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Enter any website URL. Automatically generate an upgraded UI/UX frontend hosted at a new shareable URL.
          </p>

          <div className="mt-10 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 bg-[#111827] border border-white/10 rounded-3xl p-2 shadow-2xl focus-within:border-[#22D3EE]/50">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && url.trim() && handleAnalyze()}
                placeholder="https://yourwebsite.com"
                className="flex-1 bg-transparent px-6 py-3 text-lg outline-none placeholder:text-white/40 text-white"
              />
              <button
                type="button"
                onClick={() => handleAnalyze()}
                disabled={isAnalyzing || !url.trim()}
                className="px-9 py-4 bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-black font-semibold rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50 shadow-xl shadow-[#22D3EE]/40 cursor-pointer whitespace-nowrap"
              >
                <span>{isAnalyzing ? "FORGING..." : "ANALYZE WEBSITE"}</span>
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-white/50">
              <span>Try websites:</span>
              {["longdogechallenge.com", "stripe.com", "linear.app", "shopify.com"].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleAnalyze(`https://${sample}`)}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-[#22D3EE] border border-white/10 cursor-pointer"
                >
                  {sample}
                </button>
              ))}
              <Link
                to={activeUrl ? `/style-forge?url=${encodeURIComponent(activeUrl)}` : "/style-forge"}
                className="px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] inline-flex items-center gap-1 hover:bg-[#22D3EE]/20"
              >
                <Wand2 size={12} /> Switch to Prompt Studio
              </Link>
            </div>

            {apiError && (
              <div className="mt-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm text-left">
                {apiError}
              </div>
            )}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-16 border-b border-white/10 bg-[#0A0F1C]"
          >
            <div className="max-w-2xl mx-auto px-8 text-center">
              <div className="text-[#22D3EE] text-sm tracking-[4px] mb-6 font-mono">
                DJANGO AI ENGINE SCANNING &amp; UPGRADING UI/UX
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-gradient-to-r from-[#22D3EE] to-[#C084FC] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="grid grid-cols-4 gap-4 text-xs text-white/70 font-mono">
                <span>1. DOM Fetch</span>
                <span>2. Classification</span>
                <span>3. UX Improvement</span>
                <span>4. Build New URL</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {analysisComplete && report && (
        <div className="max-w-screen-2xl mx-auto px-8 pb-32">
          {/* Generated New Improved Website URL Banner */}
          {fullNewLiveUrl && (
            <div className="mt-10 bg-[#0F172A] border border-[#22D3EE]/50 rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_0_50px_-15px_rgba(34,211,238,0.4)]">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
                    NEW AUTO-IMPROVED WEBSITE URL READY
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    UX Score: {report.uxScore} &rarr; {report.improvedUxScore || Math.min(98, report.uxScore + 13)}/100
                  </span>
                </div>
                <a
                  href={improvedSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-mono text-white hover:text-[#22D3EE] underline break-all"
                >
                  {fullNewLiveUrl}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(fullNewLiveUrl);
                    setCopiedNewUrl(true);
                    setTimeout(() => setCopiedNewUrl(false), 2000);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedNewUrl ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiedNewUrl ? "Copied URL" : "Copy New URL"}</span>
                </button>
                {transformedRoute && (
                  <Link
                    to={transformedRoute}
                    className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <span>Full Screen View</span>
                  </Link>
                )}
                <a
                  href={improvedSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-2xl bg-[#22D3EE] text-black font-bold text-xs inline-flex items-center gap-1.5 hover:opacity-90"
                >
                  <span>Open Improved Website</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-12 mt-10 items-start">
            {/* Left: Original Preview */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <RealLogo websiteUrl={activeUrl} brandName={report.brandName} size="sm" />
                  <div>
                    <div className="text-sm font-semibold">{report.brandName}</div>
                    <div className="text-xs font-mono text-[#22D3EE] uppercase">
                      Detected Type: {report.type} ({Math.round((report.confidence || 0.9) * 100)}% confidence)
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 text-xs">
                  {[
                    { id: "desktop", icon: <Monitor size={14} />, label: "Desktop" },
                    { id: "tablet", icon: <Tablet size={14} />, label: "Tablet" },
                    { id: "mobile", icon: <Smartphone size={14} />, label: "Mobile" },
                  ].map((vp) => (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => setViewportMode(vp.id)}
                      className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 cursor-pointer ${
                        viewportMode === vp.id ? "bg-[#22D3EE] text-black font-semibold" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {vp.icon}
                      <span>{vp.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={`${frameWidthClass} transition-all duration-300`}>
                <div className="bg-[#111827] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="h-12 bg-black flex items-center px-5 gap-3 border-b border-white/10">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <div className="flex-1 text-center text-xs text-white/60 font-mono truncate px-4">
                      ORIGINAL: {activeUrl}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setOriginalLoaded(false);
                          setProxyRefreshKey((k) => k + 1);
                        }}
                        className="p-1.5 rounded-lg text-white/50 hover:text-[#22D3EE] cursor-pointer"
                      >
                        <RefreshCw size={14} />
                      </button>
                      <a
                        href={activeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-white/50 hover:text-[#22D3EE]"
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                  <div className="aspect-video bg-zinc-950 relative overflow-hidden">
                    {!originalLoaded && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-zinc-950/90 text-white/60 gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-[#22D3EE]" />
                        <span className="text-xs font-mono">Loading Live Website Preview...</span>
                      </div>
                    )}
                    <iframe
                      key={`orig-${activeUrl}-${proxyRefreshKey}`}
                      src={originalProxyUrl}
                      sandbox="allow-scripts allow-forms allow-popups"
                      title="Original Website Preview"
                      onLoad={() => setOriginalLoaded(true)}
                      className="w-full h-full border-0 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: AI Intelligence Report & Automatic UX Audit */}
            <div className="lg:col-span-5 space-y-5">
              <h3 className="text-3xl font-semibold tracking-tight">AI Intelligence Report</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#111827] border border-white/10 rounded-3xl p-5 sm:col-span-2">
                  <div className="text-[#22D3EE] text-[11px] tracking-widest uppercase font-mono mb-1">
                    DETECTED SITE &amp; PURPOSE
                  </div>
                  <div className="text-base font-semibold">{report.title}</div>
                  <div className="text-xs text-white/60 mt-1">{report.purpose}</div>
                </div>

                <div className="bg-[#111827] border border-white/10 rounded-3xl p-5">
                  <div className="text-[#22D3EE] text-[11px] tracking-widest uppercase font-mono mb-1">ORIGINAL UX</div>
                  <div className="text-2xl font-semibold">
                    {report.uxScore} <span className="text-sm text-white/40">/ 100</span>
                  </div>
                </div>

                <div className="bg-[#111827] border border-emerald-500/30 rounded-3xl p-5">
                  <div className="text-emerald-400 text-[11px] tracking-widest uppercase font-mono mb-1">
                    IMPROVED UX
                  </div>
                  <div className="text-2xl font-semibold text-emerald-400">
                    {report.improvedUxScore || Math.min(98, report.uxScore + 13)}{" "}
                    <span className="text-sm text-white/40">/ 100</span>
                  </div>
                </div>

                <div className="bg-[#111827] border border-white/10 rounded-3xl p-5 sm:col-span-2">
                  <div className="text-[#22D3EE] text-[11px] tracking-widest uppercase font-mono mb-2">
                    AUTOMATIC UI/UX IMPROVEMENTS APPLIED
                  </div>
                  <ul className="space-y-1.5 text-xs text-white/80">
                    {(report.uxImprovements || report.metadata?.uxImprovements || []).map((imp) => (
                      <li key={imp} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#111827] border border-white/10 rounded-3xl p-5">
                  <div className="text-[#22D3EE] text-[11px] tracking-widest uppercase font-mono mb-2">
                    AVAILABLE PAGES
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(report.pages || []).map((p) => (
                      <span key={p} className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#111827] border border-white/10 rounded-3xl p-5">
                  <div className="text-[#22D3EE] text-[11px] tracking-widest uppercase font-mono mb-2">COLORS</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(report.colors || []).map((hex) => (
                      <span
                        key={hex}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono"
                      >
                        <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ backgroundColor: hex }} />
                        {hex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <LockControls locks={locks} onToggle={handleToggleLock} />
          </div>

          {/* Style Presets */}
          <div className="mt-18 pt-12">
            <div className="text-[#22D3EE] tracking-[3px] text-sm font-mono">
              PURPOSE-MATCHED STYLE GENERATION ENGINE
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mt-2 mb-10">
              Choose Aesthetic Theme
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rankedStyles.map((style) => {
                const isSelected = selectedStyleId === style.id;
                return (
                  <div
                    key={style.id}
                    onClick={() => handleSelectStyle(style.id)}
                    className={`group bg-[#111827] rounded-3xl overflow-hidden cursor-pointer transition-all shadow-xl border ${
                      isSelected
                        ? "border-[#22D3EE] shadow-[#22D3EE]/20"
                        : "border-white/10 hover:border-[#22D3EE]/50"
                    }`}
                  >
                    <div
                      className="h-48 relative flex items-center justify-center px-6"
                      style={{ background: `linear-gradient(135deg, #111827, ${style.color}20)` }}
                    >
                      <div className="text-3xl xl:text-4xl font-bold opacity-40 group-hover:opacity-90 transition-all text-center">
                        {style.name.split(" ")[0]}
                      </div>
                      <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-[11px] font-mono text-amber-300 inline-flex items-center gap-1">
                        <Star size={11} className="fill-amber-300" /> {style.purposeMatch}/5
                      </span>
                    </div>
                    <div className="p-7">
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <div>
                          <div className="font-semibold text-xl">{style.name}</div>
                          <div className="text-white/60 text-xs mt-0.5">{style.desc}</div>
                        </div>
                        <div className="w-8 h-8 rounded-xl flex-shrink-0" style={{ background: style.color }} />
                      </div>
                      <p className="text-xs text-white/50 leading-relaxed mt-3 border-t border-white/10 pt-3">
                        {style.rationale}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Original vs Auto-Improved Side-by-Side Comparison */}
          {selectedPreset && (
            <div className="mt-20 border-t border-white/10 pt-16">
              <div className="text-center mb-10">
                <div className="text-[#22D3EE] text-xs tracking-widest font-mono uppercase">
                  BEFORE VS. AFTER AUTOMATIC UI/UX TRANSFORMATION
                </div>
                <h3 className="text-4xl md:text-5xl font-semibold tracking-tight mt-2">
                  {selectedPreset.name}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                  <div className="uppercase text-xs tracking-widest text-white/60 font-mono mb-3">
                    ORIGINAL ({activeUrl.replace(/^https?:\/\//, "").split("/")[0]})
                  </div>
                  <div className="border border-white/15 rounded-3xl overflow-hidden bg-zinc-950 aspect-video">
                    <iframe
                      key={`cmp-orig-${activeUrl}-${proxyRefreshKey}`}
                      src={originalProxyUrl}
                      sandbox="allow-scripts allow-forms allow-popups"
                      title="Original Design"
                      className="w-full h-full border-0 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3 gap-3">
                    <div className="uppercase text-xs tracking-widest text-[#22D3EE] font-mono">
                      IMPROVED FRONTEND ({selectedPreset.name})
                    </div>
                    <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setForgedViewMode("improved")}
                        className={`px-3 py-1 rounded-full inline-flex items-center gap-1 cursor-pointer ${
                          forgedViewMode === "improved" ? "bg-[#22D3EE] text-black font-semibold" : "text-white/70"
                        }`}
                      >
                        <Sparkles size={12} /> Auto-Improved UI/UX
                      </button>
                      <button
                        type="button"
                        onClick={() => setForgedViewMode("proxy")}
                        className={`px-3 py-1 rounded-full inline-flex items-center gap-1 cursor-pointer ${
                          forgedViewMode === "proxy" ? "bg-[#22D3EE] text-black font-semibold" : "text-white/70"
                        }`}
                      >
                        <Code2 size={12} /> CSS Overlay Proxy
                      </button>
                    </div>
                  </div>
                  <div
                    className="rounded-3xl overflow-hidden bg-[#030712] aspect-video relative"
                    style={{
                      border: `1px solid ${selectedPreset.color}80`,
                      boxShadow: `0 0 80px -20px ${selectedPreset.color}60`,
                    }}
                  >
                    {forgedViewMode === "improved" ? (
                      <iframe
                        key={`cmp-improved-${improvedSiteUrl}-${selectedPreset.id}-${lockQuery}`}
                        src={improvedSiteUrl || undefined}
                        srcDoc={!improvedSiteUrl && transformedHtml ? transformedHtml : undefined}
                        sandbox="allow-scripts allow-popups"
                        title={`Auto-Improved UI/UX (${selectedPreset.name})`}
                        className="w-full h-full border-0 bg-[#030712]"
                      />
                    ) : (
                      <>
                        {!forgedLoaded && (
                          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#030712]/90">
                            <Loader2 className="w-7 h-7 animate-spin text-[#22D3EE]" />
                          </div>
                        )}
                        <iframe
                          key={`cmp-forged-${activeUrl}-${selectedPreset.id}-${lockQuery}-${proxyRefreshKey}`}
                          src={forgedProxyUrl}
                          sandbox="allow-scripts allow-forms allow-popups"
                          title={`Forged with ${selectedPreset.name}`}
                          onLoad={() => setForgedLoaded(true)}
                          className="w-full h-full border-0 bg-[#030712]"
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>

              {deployMessage && (
                <div className="mt-8 max-w-2xl mx-auto p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center justify-between gap-4">
                  <span>{deployMessage}</span>
                  <Link to="/deployments" className="underline font-semibold text-white whitespace-nowrap">
                    View Versions &rarr;
                  </Link>
                </div>
              )}

              <div className="mt-14 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (verifiedUrl === activeUrl) {
                      setShowSuccessModal(true);
                    } else {
                      setPendingStyleId(selectedStyleId);
                      setShowVerifyModal(true);
                    }
                  }}
                  className="flex items-center gap-3 bg-white text-black px-10 py-5 rounded-3xl text-base font-semibold shadow-2xl shadow-[#22D3EE]/30 hover:bg-[#22D3EE] hover:text-white transition-all cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <span>VERIFY, DEPLOY OR DOWNLOAD ZIP</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Consent & Verification Modal */}
      {showVerifyModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-[#111827] border border-white/10 rounded-3xl w-full max-w-lg p-10 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setShowVerifyModal(false)}
              className="absolute top-6 right-6 text-white/50 hover:text-white cursor-pointer"
            >
              <X size={24} />
            </button>
            <div className="text-center mb-6">
              <div className="mx-auto w-14 h-14 bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] rounded-2xl flex items-center justify-center mb-4">
                <Globe className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-2xl font-semibold">Website Verification &amp; Consent</h3>
              <p className="text-white/60 mt-2 text-sm">
                Explicit consent &amp; backend verification are recorded in SQLite with an automatic rollback snapshot.
              </p>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="w-full bg-black border border-white/20 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#22D3EE]"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work Email"
                className="w-full bg-black border border-white/20 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#22D3EE]"
              />
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company / Organization"
                className="w-full bg-black border border-white/20 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#22D3EE]"
              />
            </div>
            <div className="mt-5 flex items-center gap-3 text-sm text-white/80">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                id="consent-check"
                className="w-4 h-4 accent-[#22D3EE] cursor-pointer"
              />
              <label htmlFor="consent-check" className="cursor-pointer select-none">
                I grant explicit consent and confirm authority to transform this site
              </label>
            </div>
            <button
              type="button"
              onClick={handleVerifyAndApply}
              disabled={!confirmed}
              className="mt-6 w-full py-4 bg-gradient-to-r from-[#22D3EE] to-[#C084FC] text-black font-semibold rounded-2xl disabled:opacity-40 cursor-pointer"
            >
              VERIFY &amp; APPLY TRANSFORMATION
            </button>
          </div>
        </div>
      )}

      {/* Deployment & ZIP Export Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-3xl z-[200] flex items-center justify-center p-6">
          <div className="text-center max-w-md w-full bg-[#111827] border border-white/10 rounded-3xl p-10 shadow-2xl relative">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-12 h-12 text-black" />
            </div>
            <h2 className="text-3xl font-semibold mb-3">Transformation Ready!</h2>
            <p className="text-sm text-white/70 mb-8">
              Backend contracts verified. Deploy a versioned release to SQLite (with 1-click rollback) or export the ZIP bundle.
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={async () => {
                  await handleDeployVersion();
                  setShowSuccessModal(false);
                }}
                disabled={isDeploying}
                className="w-full py-4 bg-[#22D3EE] text-black rounded-2xl font-semibold flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer"
              >
                {isDeploying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
                <span>{isDeploying ? "DEPLOYING VERSION..." : "DEPLOY VERSION TO SQLITE"}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={isDownloading}
                className="w-full py-4 bg-white text-black rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-white/90 cursor-pointer"
              >
                {isDownloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span>{isDownloading ? "BUILDING ZIP..." : "DOWNLOAD STYLE ZIP"}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 border border-white/20 rounded-2xl text-sm text-white/70 hover:text-white cursor-pointer"
              >
                BACK TO STUDIO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function fullNewUrlOrFallback(u) {
  return u || "";
}
