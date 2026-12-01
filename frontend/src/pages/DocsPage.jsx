import React, { useState } from "react";
import { Check, Copy, Terminal, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function DocsPage() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const CodeBlock = ({ code, language, id }) => (
    <div className="bg-[#0A0F1C] border border-white/10 rounded-2xl overflow-hidden shadow-xl my-6">
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/10">
        <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{language}</span>
        <button
          type="button"
          onClick={() => handleCopy(code, id)}
          className="text-white/50 hover:text-[#22D3EE] p-1 flex items-center gap-1.5 text-xs font-mono cursor-pointer"
        >
          {copiedId === id ? (
            <>
              <Check size={14} className="text-[#22D3EE]" />
              <span className="text-[#22D3EE]">Copied</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-6 text-sm font-mono text-[#22D3EE] overflow-auto leading-relaxed">{code}</pre>
    </div>
  );

  const sections = [
    { id: "getting-started", label: "Getting Started" },
    { id: "api-reference", label: "API Reference" },
    { id: "prompt-locks", label: "Prompt & Locks" },
    { id: "versioning", label: "Deploy & Rollback" },
    { id: "examples", label: "Examples" },
    { id: "changelog", label: "Changelog" },
  ];

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans">
      <div className="flex w-full pt-20 relative">
        <aside className="w-72 border-r border-white/5 h-[calc(100vh-80px)] sticky top-20 p-10 overflow-auto hidden lg:block bg-[#020617]/50 backdrop-blur-md">
          <div className="uppercase text-[10px] tracking-[0.3em] text-white/30 font-bold mb-8">
            System Documentation
          </div>
          <nav className="space-y-1">
            {sections.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-3 py-3 text-sm text-white/60 hover:text-[#22D3EE] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="flex-1 max-w-4xl mx-auto px-8 md:px-16 py-16">
          <div className="flex items-center gap-3 text-[#22D3EE] mb-4">
            <Terminal size={20} />
            <span className="text-xs font-bold tracking-[0.2em] uppercase font-mono">
              Developer Portal (Django + React + SQLite)
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4">Architecture &amp; API</h1>
          <p className="text-white/60 text-lg mb-14">
            REST endpoints exposed by the Python Django backend backed by relational SQLite storage.
          </p>

          <section id="getting-started" className="scroll-mt-28 mb-16">
            <h2 className="text-3xl font-bold mb-4">1. Running Locally</h2>
            <CodeBlock
              id="run-local"
              language="bash"
              code={`# 1. Start Django Backend + SQLite
cd backend && .\\.venv\\Scripts\\python.exe manage.py runserver 8000

# 2. Start React.js Vite Frontend
cd frontend && npm run dev`}
            />
          </section>

          <section id="api-reference" className="scroll-mt-28 mb-16">
            <h2 className="text-3xl font-bold mb-4">2. Website Analysis API</h2>
            <CodeBlock
              id="analyze-api"
              language="json"
              code={`POST /api/analyze
{ "url": "https://longdogechallenge.com/" }

// Persists Project + Analysis row in SQLite and returns:
// 12-type classification, brand logo candidates, components, UX score & ranked styles`}
            />
          </section>

          <section id="prompt-locks" className="scroll-mt-28 mb-16">
            <h2 className="text-3xl font-bold mb-4">3. Prompt Interpretation &amp; Parameter Locks</h2>
            <CodeBlock
              id="gen-api"
              language="json"
              code={`POST /api/generate
{
  "analysisId": "...",
  "mode": "prompt",
  "prompt": "Cyberpunk neon aesthetic and keep logo",
  "locks": { "background": false, "font": false, "logo": true, "components": false }
}`}
            />
          </section>

          <section id="versioning" className="scroll-mt-28 mb-16">
            <h2 className="text-3xl font-bold mb-4">4. Consent Deployment &amp; Rollback</h2>
            <CodeBlock
              id="deploy-api"
              language="json"
              code={`POST /api/deploy
{ "projectId": "...", "presetId": "cyber-neon", "consent": true, "fullName": "CH. Ranjith" }

POST /api/rollback/<deployment_id>
// Restores pre-deployment snapshot in SQLite`}
            />
          </section>

          <section id="examples" className="scroll-mt-28 mb-16">
            <h2 className="text-3xl font-bold mb-6">5. Live Examples</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "Long Doge Challenge", target: "https://longdogechallenge.com/" },
                { title: "Stripe Fintech", target: "https://stripe.com" },
                { title: "Linear DevTools", target: "https://linear.app" },
              ].map((ex) => (
                <Link
                  key={ex.title}
                  to={`/preview-studio?url=${encodeURIComponent(ex.target)}`}
                  className="bg-[#111827] border border-white/10 rounded-2xl p-6 hover:border-[#22D3EE]/50 transition-all"
                >
                  <h4 className="font-semibold mb-2">{ex.title}</h4>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[#22D3EE]">
                    Launch Studio <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section id="changelog" className="scroll-mt-28">
            <h2 className="text-3xl font-bold mb-6">6. Changelog</h2>
            <div className="bg-[#111827] border border-white/10 rounded-2xl p-6">
              <div className="font-semibold text-[#22D3EE] mb-1">Version 2.0 (React + Django + SQLite)</div>
              <p className="text-sm text-white/70">
                Full implementation of StyleShift B.Tech project architecture: WebsiteClassifier (12 types), PromptInterpreter, Parameter Locks, Consent-Based Deployment, and SQLite Rollback Snapshots.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
