import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Wand2, Sparkles, Loader2, ArrowRight, Rocket, Download } from "lucide-react";
import LockControls from "../components/LockControls";

const SAMPLE_PROMPTS = [
  "Cyberpunk neon glow with dark grids and keep brand logo",
  "Minimal luxury Apple clean layout and preserve typography font",
  "Quantum purple gradients with floating spatial glass cards",
  "Liquid metal chrome pink sheen with crisp white text",
];

export default function PromptStudioPage() {
  const [searchParams] = useSearchParams();
  const [targetUrl, setTargetUrl] = useState(searchParams.get("url") || "https://longdogechallenge.com/");
  const [prompt, setPrompt] = useState("Cyberpunk neon glow with dark grids and keep brand logo");
  const [locks, setLocks] = useState({
    background: false,
    font: false,
    logo: true,
    components: false,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [deployBanner, setDeployBanner] = useState(null);

  const handleGeneratePromptStyles = async (e) => {
    if (e) e.preventDefault();
    if (!prompt.trim() || !targetUrl.trim()) return;
    setIsGenerating(true);
    setDeployBanner(null);

    try {
      const normalized =
        targetUrl.startsWith("http://") || targetUrl.startsWith("https://")
          ? targetUrl
          : `https://${targetUrl}`;
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: normalized,
          mode: "prompt",
          prompt,
          locks,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setResult(data);
        if (data.locks) setLocks(data.locks);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleToggleLock = (key) => {
    setLocks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDeployPromptVersion = async () => {
    if (!result) return;
    const res = await fetch("/api/deploy", {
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
    const data = await res.json();
    if (data.success && data.deployment) {
      setDeployBanner(
        `Deployed ${data.deployment.versionLabel} (${data.deployment.presetName}) from Prompt Studio!`
      );
    }
  };

  const presetId = result?.transformation?.preset?.id || "cyber-neon";
  const accentOverride = result?.intent?.accentOverride || "";
  const lockQuery = `&lock_bg=${locks.background ? 1 : 0}&lock_font=${locks.font ? 1 : 0}&lock_logo=${
    locks.logo ? 1 : 0
  }&lock_comp=${locks.components ? 1 : 0}`;
  const forgedProxyUrl = `/api/proxy?url=${encodeURIComponent(targetUrl)}&preset=${encodeURIComponent(
    presetId
  )}${lockQuery}${accentOverride ? `&accent=${encodeURIComponent(accentOverride)}` : ""}`;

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
            Describe your desired aesthetic in natural language. Django&apos;s PromptInterpreter extracts mood, palette, constraints, and applies Parameter Locks cleanly.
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
                placeholder="https://longdogechallenge.com/"
                className="w-full bg-black/60 border border-white/15 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#22D3EE]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#A78BFA] mb-2">
                Natural Language Styling Prompt
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe colors, mood, layout, and elements to lock..."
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
              disabled={isGenerating}
              className="w-full py-4 bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-black font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              <span>{isGenerating ? "INTERPRETING PROMPT..." : "GENERATE LOCK-SAFE TRANSFORMATION"}</span>
            </button>
          </div>
        </form>

        {result && (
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
                    {[...(result.intent?.mood || []), ...(result.intent?.colors || [])].map((tag) => (
                      <span
                        key={tag}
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
                  PROMPT FORGED PREVIEW ({result.transformation?.preset?.name})
                </span>
                <span className="text-[11px] font-mono text-white/50 truncate max-w-xs">{targetUrl}</span>
              </div>
              <div className="aspect-video bg-[#030712]">
                <iframe
                  key={forgedProxyUrl}
                  src={forgedProxyUrl}
                  sandbox="allow-scripts allow-forms allow-popups"
                  title="Prompt Studio Live Preview"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
