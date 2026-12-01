import React, { useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Figma, Layers, Zap, Globe, ArrowRight, Sparkles, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";

const API_SNIPPET = `POST /api/generate HTTP/1.1
Content-Type: application/json

{
  "analysisId": "uuid-...",
  "mode": "prompt",
  "prompt": "Cyberpunk neon glow and keep logo",
  "locks": { "background": false, "font": false, "logo": true, "components": false }
}`;

export default function IntegrationsPage() {
  const [copied, setCopied] = useState(false);

  const integrations = [
    { icon: <GitBranch className="w-10 h-10 text-[#22D3EE]" />, name: "GitHub", desc: "Export redesigned React + Tailwind bundles", href: "/docs" },
    { icon: <Figma className="w-10 h-10 text-[#A78BFA]" />, name: "Figma", desc: "Portable JSON design tokens export", href: "/docs" },
    { icon: <Layers className="w-10 h-10 text-[#C084FC]" />, name: "Django REST", desc: "Python API pipeline & SQLite ORM", href: "/docs" },
    { icon: <Zap className="w-10 h-10 text-emerald-400" />, name: "React + Vite", desc: "Instant component & CSS compilation", href: "/preview-studio" },
  ];

  const workflowSteps = [
    { title: "Analyze Website", desc: "Django parses DOM & classifies across 12 website types.", icon: <Globe className="w-6 h-6 text-[#22D3EE]" /> },
    { title: "Prompt & Lock", desc: "Guide styles via natural language while locking brand elements.", icon: <Sparkles className="w-6 h-6 text-[#A78BFA]" /> },
    { title: "Verify & Consent", desc: "Confirm domain ownership & backend contract integrity.", icon: <Layers className="w-6 h-6 text-[#C084FC]" /> },
    { title: "Deploy or Rollback", desc: "Track SQLite release versions with 1-click restoration.", icon: <Zap className="w-6 h-6 text-emerald-400" /> },
  ];

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans">
      <section className="relative pt-44 pb-28 text-center px-8 max-w-4xl mx-auto">
        <div className="inline-flex px-6 py-2 bg-white/5 border border-white/10 rounded-3xl text-xs font-mono tracking-widest mb-8 text-[#22D3EE]">
          ECOSYSTEM CONNECTIVITY
        </div>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">
          Works with your stack
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
          Seamlessly bridges React.js frontends, Python Django backends, and SQLite versioning with exportable Tailwind &amp; JSON tokens.
        </p>
      </section>

      <section className="max-w-screen-2xl mx-auto px-8 pb-24 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {integrations.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: idx * 0.08 }}
          >
            <Link
              to={item.href}
              className="bg-[#111827] border border-white/10 p-8 rounded-3xl block hover:border-[#22D3EE]/50 transition-all h-full"
            >
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
              <p className="text-sm text-white/60">{item.desc}</p>
            </Link>
          </motion.div>
        ))}
      </section>

      <section className="py-24 border-t border-white/10 bg-[#0A0F1C]/50 px-8">
        <div className="max-w-screen-2xl mx-auto grid md:grid-cols-4 gap-8 mb-16">
          {workflowSteps.map((ws, i) => (
            <div key={ws.title} className="bg-[#111827] border border-white/10 p-8 rounded-3xl">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                {ws.icon}
              </div>
              <div className="text-xs font-mono text-[#22D3EE] mb-2 uppercase">Step 0{i + 1}</div>
              <h4 className="text-xl font-bold mb-3">{ws.title}</h4>
              <p className="text-sm text-white/60">{ws.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto bg-[#020617] border border-white/10 rounded-3xl p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h3 className="text-2xl font-bold">Django REST API Integration</h3>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(API_SNIPPET);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check size={12} className="text-[#22D3EE]" /> : <Copy size={12} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-5 rounded-2xl bg-[#0A0F1C] border border-white/10 text-xs sm:text-sm font-mono text-[#22D3EE] overflow-auto">
            {API_SNIPPET}
          </pre>
        </div>
      </section>

      <section className="py-20 text-center px-8">
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/preview-studio"
            className="px-10 py-4 bg-[#22D3EE] text-black font-bold rounded-2xl inline-flex items-center gap-2"
          >
            <span>Start Transforming</span>
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/docs"
            className="px-10 py-4 bg-white/5 border border-white/15 rounded-2xl font-semibold text-white"
          >
            Explore Documentation
          </Link>
        </div>
      </section>
    </div>
  );
}
