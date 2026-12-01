import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Layers, ShieldCheck, Zap, Wand2, GitCommitHorizontal } from "lucide-react";

const SHOWCASE_ITEMS = [
  { id: 1, title: "Shopify → Futuristic glassmorphic UI", category: "E-Commerce", color: "#22D3EE", demoUrl: "https://shopify.com" },
  { id: 2, title: "SaaS Dashboard → Violet Void", category: "Enterprise", color: "#A78BFA", demoUrl: "https://vercel.com" },
  { id: 3, title: "Linear → Deep space gradient layout", category: "DevTools", color: "#C084FC", demoUrl: "https://linear.app" },
  { id: 4, title: "Portfolio → Electric Flux", category: "Creative", color: "#67E8F9", demoUrl: "https://framer.com" },
  { id: 5, title: "Interactive Site → Holographic card system", category: "Creative", color: "#F472B6", demoUrl: "https://longdogechallenge.com" },
  { id: 6, title: "Blog → Circuit Realm", category: "Editorial", color: "#34D399", demoUrl: "https://substack.com" },
  { id: 7, title: "Medium → Neural network inspired grid", category: "Publishing", color: "#FBBF24", demoUrl: "https://medium.com" },
  { id: 8, title: "Analytics → Quantum Glow", category: "Data", color: "#818CF8", demoUrl: "https://plausible.io" },
  { id: 9, title: "Stripe → Interactive data nebula", category: "Fintech", color: "#EC4899", demoUrl: "https://stripe.com" },
];

export default function HomePage() {
  const [urlInput, setUrlInput] = useState("");
  const navigate = useNavigate();

  const handleQuickAnalyze = (e) => {
    e.preventDefault();
    if (urlInput.trim()) {
      navigate(`/preview-studio?url=${encodeURIComponent(urlInput.trim())}`);
    } else {
      navigate("/preview-studio");
    }
  };

  return (
    <div className="bg-[#020617] text-white font-sans overflow-x-hidden">
      <section className="min-h-[100dvh] pt-28 pb-20 relative flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#22D3EE_0.8px,transparent_1px)] bg-[length:50px_50px] opacity-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#A78BFA_1px,transparent_2px)] bg-[length:80px_80px] opacity-10 pointer-events-none" />

        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-36 left-12 w-52 h-52 border border-[#22D3EE]/30 rounded-3xl backdrop-blur-xl bg-white/5 p-6 hidden xl:block shadow-[0_0_50px_-15px_#22D3EE]"
        >
          <div className="text-[#22D3EE] text-xs font-mono tracking-[3px]">LIVE PREVIEW</div>
          <div className="h-px bg-white/10 my-4" />
          <div className="space-y-3">
            <div className="h-2.5 bg-white/20 rounded w-3/4 animate-pulse" />
            <div className="h-2.5 bg-[#22D3EE]/40 rounded w-11/12" />
            <div className="h-2.5 bg-white/20 rounded w-1/2" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1, ease: "easeInOut" }}
          className="absolute bottom-40 right-20 w-64 h-64 border border-[#A78BFA]/30 rounded-3xl backdrop-blur-3xl bg-white/5 p-8 hidden 2xl:block shadow-[0_0_60px_-15px_#A78BFA]"
        >
          <div className="flex gap-2">
            <div className="flex-1 h-20 bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] rounded-2xl shadow-lg" />
            <div className="flex-1 h-20 bg-white/10 rounded-2xl border border-white/10" />
          </div>
          <div className="mt-4 text-xs font-mono text-white/50">PARAMETER LOCKED</div>
        </motion.div>

        <div className="max-w-screen-2xl mx-auto px-8 relative z-10 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 border border-white/10 rounded-3xl mb-8 text-sm tracking-wide text-white/90">
              <div className="w-2 h-2 bg-[#22D3EE] rounded-full animate-pulse" />
              <span>REACT.JS &bull; PYTHON DJANGO &bull; SQLITE INTELLIGENCE</span>
            </div>

            <h1 className="text-6xl md:text-[88px] leading-none font-semibold tracking-[-4px] mb-6">
              AI that{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#22D3EE] via-[#A78BFA] to-[#C084FC]">
                forges
              </span>
              <br />
              your website
            </h1>

            <p className="max-w-xl text-xl md:text-2xl text-white/70 font-light tracking-tight leading-relaxed mb-10">
              StyleShift bridges versions with custom web aesthetics. Paste any URL, lock brand parameters, refine with natural language prompts, and deploy with instant rollback.
            </p>

            <form onSubmit={handleQuickAnalyze} className="max-w-2xl mb-10">
              <div className="flex flex-col sm:flex-row gap-3 bg-[#111827] border border-white/10 rounded-3xl p-2 shadow-2xl focus-within:border-[#22D3EE]/50 transition-colors">
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="flex-1 bg-transparent px-8 py-3.5 text-base md:text-lg outline-none placeholder:text-white/40 text-white"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-black font-semibold rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] shadow-xl shadow-[#22D3EE]/40 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Analyze Website</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-6 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#22D3EE]" />
                <span>12-Type Semantic Classifier</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#A78BFA]" />
                <span>4 Parameter Preservation Locks</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Consent &amp; Version Rollback</span>
              </div>
              <Link
                to="/prompt-studio"
                className="inline-flex items-center gap-1.5 text-[#22D3EE] hover:underline font-medium"
              >
                <Wand2 className="w-4 h-4" />
                <span>Try Prompt Studio</span>
              </Link>
              <Link
                to="/deployments"
                className="inline-flex items-center gap-1.5 text-[#A78BFA] hover:underline font-medium"
              >
                <GitCommitHorizontal className="w-4 h-4" />
                <span>Version History</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 border-t border-white/10 bg-[#0A0F1C]/60 relative">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="text-[#22D3EE] text-xs font-mono tracking-[3px] uppercase mb-2">
                TRANSFORMATION SHOWCASE
              </div>
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
                From Legacy to Cyber Aesthetic
              </h2>
            </div>
            <Link
              to="/preview-studio"
              className="inline-flex items-center gap-2 text-[#22D3EE] hover:underline font-medium text-sm"
            >
              Open Interactive Studio <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.04 }}
              >
                <Link
                  to={`/preview-studio?url=${encodeURIComponent(item.demoUrl)}`}
                  className="block bg-[#111827] border border-white/10 rounded-3xl p-8 hover:border-[#22D3EE]/50 transition-all group h-full"
                >
                  <div className="flex justify-between items-center mb-6">
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full border"
                      style={{ borderColor: `${item.color}40`, color: item.color }}
                    >
                      {item.category}
                    </span>
                    <div
                      className="w-3 h-3 rounded-full group-hover:scale-125 transition-transform"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                  <h3 className="text-xl font-semibold leading-snug group-hover:text-white transition-colors mb-4">
                    {item.title}
                  </h3>
                  <div className="h-32 rounded-2xl bg-black/50 border border-white/10 p-4 flex flex-col justify-between group-hover:border-[#22D3EE]/30 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-500/70" />
                      <span className="w-2 h-2 rounded-full bg-amber-500/70" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500/70" />
                      <span className="text-[10px] font-mono text-white/40 ml-2 truncate">
                        {item.demoUrl.replace(/^https?:\/\//, "")}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 rounded-full w-3/4 opacity-60" style={{ backgroundColor: item.color }} />
                      <div className="h-2 rounded-full w-1/2 bg-white/15" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono" style={{ color: item.color }}>
                      <span>Synthesized Spatial Layout</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Preview <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/10 bg-gradient-to-b from-[#020617] to-[#0A0F1C] relative">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6">
            Ready to shift your aesthetics?
          </h2>
          <p className="text-xl text-white/70 max-w-xl mx-auto mb-10">
            Launch Attached Preview or Prompt Studio now with full SQLite versioning and rollback protection.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/preview-studio"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-bold rounded-2xl text-lg hover:bg-[#22D3EE] hover:text-white transition-all shadow-2xl shadow-[#22D3EE]/30"
            >
              <span>Launch Preview Studio</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/prompt-studio"
              className="inline-flex items-center gap-3 px-10 py-5 border border-white/20 text-white font-bold rounded-2xl text-lg hover:border-[#22D3EE] transition-all"
            >
              <Wand2 size={20} className="text-[#22D3EE]" />
              <span>Open Prompt Studio</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
