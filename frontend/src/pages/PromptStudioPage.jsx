import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Wand2, Sparkles, Loader2, ArrowRight, Rocket, ExternalLink, Copy, Check } from "lucide-react";
import LockControls from "../components/LockControls";
import { apiFetchJson } from "../lib/api";

const SAMPLE_PROMPTS = [
  "Cyberpunk neon glow with dark grids and keep brand logo",
  "Minimal luxury Apple clean layout and preserve typography font",
  "Quantum purple gradients with floating spatial glass cards",
  "Liquid metal chrome pink sheen with crisp white text",
];

export default function PromptStudioPage() {
  const [searchParams] = useSearchParams();
  const [targetUrl, setTargetUrl] = useState(searchParams.get("url") || "");
  const [prompt, setPrompt] = useState("");
  const [locks, setLocks] = useState({
    background: false,
    font: false,
    logo: true,
    components: false,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [deployBanner, setDeployBanner] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleGeneratePromptStyles = async (e) => {
    if (e) e.preventDefault();
    if (!prompt.trim() || !targetUrl.trim()) return;
    setIsGenerating(true);
    setDeployBanner(null);
    setApiError(null);

    try {
      const normalized =
        targetUrl.startsWith("http://") || targetUrl.startsWith("https://")
          ? targetUrl.trim()
          : `https://${targetUrl.trim()}`;
      setTargetUrl(normalized);

      const { ok, data, error } = await apiFetchJson("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: normalized,
          mode: "prompt",
          prompt,
          locks,
        }),
      });
      if (ok && data?.success) {
        setResult(data);
        if (data.locks) setLocks(data.locks);
      } else {
        setApiError(error || data?.error || "Failed to generate styled preview.");
      }
    } catch {
      setApiError("Network error while reaching StyleShift backend API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleToggleLock = (key) => {
    setLocks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDeployPromptVersion = async () => {
    if (!result) return;
    setApiError(null);
    try {
      const { ok, data, error } = await apiFetchJson("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: result.projectId,
          generationId: result.id,
          url: targetUrl,
          presetId: result.transformation?.preset?.id || "cyber-neon",
          consent: true,
          locks,
        }),
      });
      if (ok && data?.success && data.deployment) {
        setDeployBanner(
          `Deployed ${data.deployment.versionLabel} (${data.deployment.presetName}) from Prompt Studio!`
        );
      } else {
        setApiError(error || data?.error || "Deployment failed.");
      }
    } catch {
      setApiError("Network error while deploying version.");
    }
  };

  const fullNewUrl = result?.improvedSiteUrl
    ? `${window.location.origin}${result.improvedSiteUrl}`
    : "";

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans pt-28 pb-24 px-8">
      <div className="max-w-screen-2xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 border border-white/10 rounded-3xl text-xs font-mono tracking-widest mb-6 text-[#22D3EE]">
            <Wand2 size={14} /> PATHWAY 2 &bull; PROMPT-BASED DESIGN STUDIO
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter mb-4">
            Prompt Studio
          </h1>
          <p className="text-lg text-white/65">
            Enter any website URL and styling prompt. StyleShift automatically builds an improved UI/UX frontend hosted at its own new URL.
          </p>
        </div>

        <form onSubmit={handleGeneratePromptStyles} className="max-w-4xl mx-auto space-y-6 mb-14">
          <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div>
              <label className="block text-xs font-mono uppercase text-[#22D3EE] mb-2">
                Target Website URL
              </label>
              <input
                type="text"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://yourwebsite.com"
                className="w-full bg-black/60 border border-white/15 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#22D3EE]"
              />
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-white/50">
                <span>Quick URLs:</span>
                {["longdogechallenge.com", "stripe.com", "linear.app", "shopify.com"].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setTargetUrl(`https://${u}`)}
                    className="px-2.5 py-0.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-[#22D3EE] cursor-pointer"
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#A78BFA] mb-2">
                Natural Language Styling Prompt
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Make it cyberpunk neon dark mode with glowing cards and keep brand logo..."
                className="w-full bg-black/60 border border-white/15 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#22D3EE]"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {SAMPLE_PROMPTS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setPrompt(sp)}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-[#22D3EE] cursor-pointer"
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>

            <LockControls locks={locks} onToggle={handleToggleLock} />

            <button
              type="submit"
              disabled={isGenerating || !targetUrl.trim() || !prompt.trim()}
              className="w-full py-4 bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-black font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              <span>{isGenerating ? "INTERPRETING PROMPT..." : "GENERATE LOCK-SAFE TRANSFORMATION"}</span>
            </button>
          </div>
        </form>

        {apiError && (
          <div className="max-w-4xl mx-auto mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {apiError}
          </div>
        )}

        {result && (
          <div className="space-y-8">
            {fullNewUrl && (
              <div className="bg-[#0F172A] border border-[#22D3EE]/50 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase text-[#22D3EE]">
                    NEW IMPROVED UI/UX WEBSITE URL GENERATED
                  </div>
                  <a
                    href={result.improvedSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-mono text-white hover:text-[#22D3EE] underline break-all"
                  >
                    {fullNewUrl}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(fullNewUrl);
                      setCopiedUrl(true);
                      setTimeout(() => setCopiedUrl(false), 2000);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedUrl ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span>{copiedUrl ? "Copied URL" : "Copy URL"}</span>
                  </button>
                  <a
                    href={result.improvedSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#22D3EE] text-black font-semibold text-xs inline-flex items-center gap-1.5"
                  >
                    <span>Open New Website</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 bg-[#111827] border border-white/10 rounded-3xl p-6 space-y-4">
                <div className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
                  PromptInterpreter Output
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-white/40 text-xs font-mono block">Confidence</span>
                    <span className="text-lg font-semibold text-emerald-400">
                      {Math.round((result.intent?.confidence || 0.85) * 100)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs font-mono block">Recommended Style</span>
                    <span className="font-semibold text-white">{result.transformation?.preset?.name}</span>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs font-mono block">Extracted Mood &amp; Colors</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {Array.from(new Set([...(result.intent?.mood || []), ...(result.intent?.colors || [])])).map((tag, idx) => (
                        <span
                          key={`${tag}-${idx}`}
                          className="px-2.5 py-0.5 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs text-[#22D3EE]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs font-mono block">Rationale</span>
                    <p className="text-xs text-white/70 mt-1 leading-relaxed">
                      {result.transformation?.preset?.rationale}
                    </p>
                  </div>
                </div>

                {deployBanner && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                    {deployBanner}{" "}
                    <Link to="/deployments" className="underline font-semibold text-white">
                      View Versions
                    </Link>
                  </div>
                )}

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleDeployPromptVersion}
                    className="w-full py-3 bg-[#22D3EE] text-black font-semibold rounded-xl flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <Rocket size={16} />
                    <span>Deploy Version to SQLite</span>
                  </button>
                  <Link
                    to={`/preview-studio?url=${encodeURIComponent(targetUrl)}`}
                    className="w-full py-3 border border-white/15 rounded-xl flex items-center justify-center gap-2 text-sm text-white/80 hover:text-white"
                  >
                    <span>Open in Attached Preview</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 bg-[#111827] border border-[#22D3EE]/40 rounded-3xl overflow-hidden shadow-2xl">
                <div className="h-12 bg-black px-5 flex items-center justify-between border-b border-white/10">
                  <span className="text-xs font-mono text-[#22D3EE]">
                    AUTO-IMPROVED UI/UX PREVIEW ({result.transformation?.preset?.name})
                  </span>
                  <span className="text-[11px] font-mono text-white/50 truncate max-w-xs">{targetUrl}</span>
                </div>
                <div className="aspect-video bg-[#030712]">
                  <iframe
                    key={result.improvedSiteUrl}
                    src={result.improvedSiteUrl}
                    sandbox="allow-scripts allow-popups"
                    title="Prompt Studio Improved Preview"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
