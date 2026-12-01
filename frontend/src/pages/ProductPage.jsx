import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Cpu, Layers, Palette, Terminal } from "lucide-react";

function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = Math.ceil(value / 50);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 20);
    return () => clearInterval(timer);
  }, [value]);
  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ProductPage() {
  const features = [
    {
      icon: <Cpu className="w-9 h-9 text-[#22D3EE]" />,
      title: "Website Intelligence",
      desc: "Deep DOM + 12-type semantic classifier",
      bullets: ["Structural layout analysis", "Brand logo fallback chain", "User journey extraction"],
    },
    {
      icon: <Layers className="w-9 h-9 text-[#A78BFA]" />,
      title: "Parameter Locking",
      desc: "100% selective attribute preservation",
      bullets: ["Lock Background, Font, Logo & UI", "Bounded safe adaptation", "Human-in-the-loop control"],
    },
    {
      icon: <Palette className="w-9 h-9 text-[#C084FC]" />,
      title: "Dual Pathways",
      desc: "Attached Preview + Prompt Studio",
      bullets: ["Purpose-matched ranking", "NLP prompt intent extraction", "Real-time proxy restyling"],
    },
    {
      icon: <Terminal className="w-9 h-9 text-[#67E8F9]" />,
      title: "Consent & Rollback",
      desc: "SQLite versioning & safe deployment",
      bullets: ["Backend contract verification", "Snapshot-backed v1.x releases", "One-click ZIP & rollback"],
    },
  ];

  const impactGroups = [
    { role: "Startup Founders", desc: "Ship category-defining interfaces in minutes without weeks of rewrites." },
    { role: "Developers", desc: "Export clean Tailwind tokens, CSS variables, and React components." },
    { role: "Designers", desc: "Explore rapid dark-mode, glassmorphic, and neon redesign variations." },
    { role: "Agencies", desc: "Pitch high-impact interactive redesign previews to clients in seconds." },
  ];

  const architecturePipeline = [
    { step: "01", label: "URL", detail: "Normalized HTTPS fetch" },
    { step: "02", label: "DOM Parse", detail: "BeautifulSoup extraction" },
    { step: "03", label: "Classifier", detail: "12-category prediction" },
    { step: "04", label: "Style Forge", detail: "Lock-aware tokens" },
    { step: "05", label: "Version & Rollback", detail: "SQLite deployment" },
  ];

  return (
    <div className="bg-[#020617] text-white min-h-screen overflow-x-hidden font-sans">
      <section className="pt-40 pb-28 relative">
        <div className="max-w-screen-2xl mx-auto px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 border border-white/10 rounded-3xl text-xs font-bold tracking-[3px] mb-8 text-[#22D3EE] font-mono">
              <Sparkles size={14} /> POWERED BY MULTIMODAL AI
            </div>
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-8">
              The AI that <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#22D3EE] via-[#A78BFA] to-[#C084FC]">
                reimagines
              </span>
              <br /> every website
            </h1>
            <p className="text-xl md:text-2xl text-white/60 max-w-3xl leading-relaxed mb-10">
              Built on React.js, Python Django, and SQLite: StyleShift semantically analyzes URLs, locks critical brand elements, and deploys audited aesthetic upgrades.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link
                to="/preview-studio"
                className="px-10 py-5 bg-[#22D3EE] text-black font-black rounded-2xl hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-all inline-flex items-center gap-3"
              >
                <span>Start Transforming</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/prompt-studio"
                className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all font-bold text-white"
              >
                Open Prompt Studio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-y border-white/10 bg-[#0A0F1C]/40">
        <div className="max-w-screen-2xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-5xl md:text-6xl font-bold text-[#22D3EE] font-mono mb-2">
              <Counter value={94} suffix=".2%" />
            </div>
            <div className="text-sm text-white/50">Classification Accuracy</div>
          </div>
          <div>
            <div className="text-5xl md:text-6xl font-bold text-[#A78BFA] font-mono mb-2">100%</div>
            <div className="text-sm text-white/50">Lock Preservation</div>
          </div>
          <div>
            <div className="text-5xl md:text-6xl font-bold text-[#C084FC] font-mono mb-2">4.6/5</div>
            <div className="text-sm text-white/50">Purpose Match Score</div>
          </div>
          <div>
            <div className="text-5xl md:text-6xl font-bold text-emerald-400 font-mono mb-2">100%</div>
            <div className="text-sm text-white/50">Rollback Recovery</div>
          </div>
        </div>
      </section>

      <section className="py-28 border-b border-white/10 bg-[#0A0F1C]/50">
        <div className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-[#111827] border border-white/10 p-8 rounded-3xl flex flex-col justify-between hover:border-[#22D3EE]/40 transition-all group"
            >
              <div>
                <div className="mb-8">{feat.icon}</div>
                <h3 className="text-2xl font-semibold mb-2">{feat.title}</h3>
                <p className="text-sm text-white/60 mb-6">{feat.desc}</p>
              </div>
              <ul className="space-y-2 border-t border-white/10 pt-6">
                {feat.bullets.map((b) => (
                  <li key={b} className="text-xs text-white/50 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 border-b border-white/10 max-w-screen-2xl mx-auto px-8">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-12">
          Where StyleForge Makes an Impact
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {impactGroups.map((g) => (
            <div key={g.role} className="bg-[#111827] border border-white/10 rounded-3xl p-8">
              <h4 className="text-xl font-semibold mb-3">{g.role}</h4>
              <p className="text-sm text-white/60 leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-10">Architecture</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {architecturePipeline.map((item) => (
            <Link
              key={item.step}
              to="/how-ai-thinks"
              className="bg-[#111827] border border-white/10 rounded-2xl p-6 hover:border-[#22D3EE]/50 transition-colors"
            >
              <div className="text-xs font-mono text-[#22D3EE] mb-2">{item.step}</div>
              <div className="text-lg font-semibold">{item.label}</div>
              <div className="text-xs text-white/50 mt-1">{item.detail}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-24 text-center px-8">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-8">
          Start Transforming Websites with AI
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/preview-studio"
            className="px-10 py-4 bg-white text-black font-bold rounded-2xl hover:bg-[#22D3EE] hover:text-white transition-all inline-flex items-center gap-2"
          >
            <span>Try Preview Studio</span>
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/integrations"
            className="px-10 py-4 border border-white/20 rounded-2xl hover:border-white/50 transition-all font-semibold text-white"
          >
            Explore Integrations
          </Link>
        </div>
      </section>
    </div>
  );
}
