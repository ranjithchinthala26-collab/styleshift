import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Cpu, Loader2, Play, Sparkles } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "URL Ingestion",
    desc: "Secure crawl + multimodal analysis",
    details:
      "Python AnalysisService validates the URL, crawls DOM hierarchies with BeautifulSoup, extracts brand logos and CSS hex palettes inside a guarded boundary.",
    telemetryLabel: "DOM Fetch & Metadata Extraction",
  },
  {
    num: "02",
    title: "Structural Detection",
    desc: "Layout hierarchy & spacing intelligence",
    details:
      "Maps hero sections, navigation pages, pricing grids, forms, and sequential user journey flows into structured JSON schemas persisted in SQLite.",
    telemetryLabel: "Spatial Section & Grid Mapping",
  },
  {
    num: "03",
    title: "Component Recognition",
    desc: "12-Category Semantic Website Classifier",
    details:
      "WebsiteClassifier categorizes the target across 12 domains (Music, Video, E-Commerce, Social, News, SaaS, Portfolio, Corporate, Education, Health, Travel, Food).",
    telemetryLabel: "UI Pattern & Type Classification",
  },
  {
    num: "04",
    title: "Style Synthesis",
    desc: "Purpose-matched & lock-aware aesthetic engine",
    details:
      "StyleGenerationService generates purpose-matched themes and prompt-driven tokens while 100% preserving locked parameters (background, font, logo, components).",
    telemetryLabel: "Theme Token & CSS Synthesis",
  },
];

export default function HowAiThinksPage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [simUrl, setSimUrl] = useState("https://longdogechallenge.com/");
  const [isSimulating, setIsSimulating] = useState(false);
  const [completedStepIdx, setCompletedStepIdx] = useState(-1);
  const [traceResult, setTraceResult] = useState(null);

  const runLiveSimulation = async (targetOverride) => {
    const raw = (targetOverride ?? simUrl).trim();
    if (!raw || isSimulating) return;
    const normalized = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
    setSimUrl(normalized);
    setIsSimulating(true);
    setCompletedStepIdx(-1);
    setTraceResult(null);

    const apiCall = fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: normalized }),
    })
      .then((res) => res.json())
      .catch(() => null);

    for (let i = 0; i < STEPS.length; i++) {
      setActiveStepIdx(i);
      await new Promise((resolve) => setTimeout(resolve, 350));
      setCompletedStepIdx(i);
    }

    const data = await apiCall;
    if (data?.success && data?.report) {
      setTraceResult(data.report);
    }
    setIsSimulating(false);
  };

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans">
      <section className="pt-32 pb-16 relative">
        <div className="max-w-screen-2xl mx-auto px-8 text-center">
          <div className="inline-flex px-6 py-2 bg-white/5 border border-white/10 rounded-3xl text-xs font-mono tracking-widest mb-8 text-[#22D3EE]">
            AI COGNITION PIPELINE
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter mb-8 leading-none">
            How StyleForge thinks
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Watch the Python reasoning pipeline that turns any website into a futuristic, lock-safe interface.
          </p>

          <div className="mt-12 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 bg-[#111827] border border-white/10 rounded-3xl p-2 shadow-2xl focus-within:border-[#22D3EE]/50 transition-colors">
              <input
                type="text"
                value={simUrl}
                onChange={(e) => setSimUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runLiveSimulation()}
                placeholder="https://yourwebsite.com"
                className="flex-1 bg-transparent px-6 py-3 text-base outline-none placeholder:text-white/40 text-white"
              />
              <button
                type="button"
                onClick={() => runLiveSimulation()}
                disabled={isSimulating || !simUrl.trim()}
                className="px-7 py-3.5 bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-black font-semibold rounded-2xl flex items-center justify-center gap-2 hover:opacity-95 transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {isSimulating ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>TRACING...</span>
                  </>
                ) : (
                  <>
                    <Play size={16} />
                    <span>RUN COGNITION TRACE</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-white/50">
              <span>Test pipeline on:</span>
              {["longdogechallenge.com", "stripe.com", "linear.app"].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => runLiveSimulation(`https://${sample}`)}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-[#22D3EE] border border-white/10 transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {traceResult && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 max-w-3xl mx-auto bg-[#0F172A] border border-[#22D3EE]/40 rounded-3xl p-6 text-left shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-[#22D3EE] text-xs font-mono uppercase tracking-widest">
                  <Cpu size={16} />
                  <span>Pipeline Trace Complete ({traceResult.type?.toUpperCase()})</span>
                </div>
                <Link
                  to={`/preview-studio?url=${encodeURIComponent(traceResult.url)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl bg-[#22D3EE] text-black hover:bg-white transition-colors"
                >
                  <Sparkles size={14} />
                  <span>Open Live Redesign in Studio</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-[11px] font-mono text-white/40 uppercase">Target</div>
                  <div className="font-medium text-white truncate">{traceResult.title}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-white/40 uppercase">Detected UI</div>
                  <div className="text-white/80 truncate">{traceResult.components?.join(", ")}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-white/40 uppercase">UX Score</div>
                  <div className="text-[#22D3EE] font-semibold">{traceResult.uxScore} / 100</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-8 pb-32">
        <div className="space-y-16">
          {STEPS.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            const isCompleted = completedStepIdx >= idx;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => setActiveStepIdx(idx)}
                className={`relative flex flex-col md:flex-row gap-10 border-b border-white/10 pb-16 last:border-b-0 last:pb-4 cursor-pointer rounded-3xl transition-colors p-4 -mx-4 ${
                  isActive ? "bg-white/[0.02]" : "hover:bg-white/[0.015]"
                }`}
              >
                <div className="md:w-72 flex-shrink-0 select-none relative flex flex-col items-start">
                  <div
                    className={`font-mono text-[120px] md:text-[160px] leading-none font-bold transition-colors ${
                      isActive || isCompleted ? "text-[#22D3EE]/30" : "text-white/10"
                    }`}
                  >
                    {step.num}
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div className="hidden md:block w-px h-16 ml-14 mt-4 bg-gradient-to-b from-[#22D3EE]/40 via-[#22D3EE]/20 to-transparent" />
                  )}
                </div>

                <div className="flex-1 pt-2 md:pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">
                      {step.telemetryLabel}
                    </span>
                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400">
                        <CheckCircle2 size={14} /> Verified
                      </span>
                    )}
                  </div>
                  <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
                    {step.title}
                  </h2>
                  <div className="text-lg md:text-xl text-[#22D3EE] font-mono mb-4">{step.desc}</div>
                  <p className="text-base text-white/60 leading-relaxed max-w-xl">{step.details}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 text-center">
          <Link
            to={`/preview-studio?url=${encodeURIComponent(simUrl || "https://longdogechallenge.com/")}`}
            className="inline-flex items-center gap-3 px-12 py-5 bg-white text-black font-bold rounded-2xl text-lg hover:bg-[#22D3EE] hover:text-white transition-all shadow-xl shadow-[#22D3EE]/20"
          >
            <span>Experience the Pipeline in Studio</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
