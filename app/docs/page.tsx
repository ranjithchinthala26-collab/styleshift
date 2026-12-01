"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Terminal, ArrowRight } from "lucide-react";
import Link from "next/link";

interface CodeBlockProps {
  code: string;
  language: string;
  id: string;
}

export default function DocsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const CodeBlock: React.FC<CodeBlockProps> = ({ code, language, id }) => {
    return (
      <div className="relative group my-6">
        <div className="absolute -inset-px bg-gradient-to-r from-[#22D3EE]/20 to-[#A78BFA]/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="relative bg-[#0A0F1C] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
          <div className="flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/10">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
              {language}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(code, id)}
              className="text-white/40 hover:text-[#22D3EE] transition-colors p-1 flex items-center gap-1.5 text-xs font-mono cursor-pointer"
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
          <pre className="p-6 text-sm font-mono text-[#22D3EE] overflow-auto leading-relaxed">
            {code}
          </pre>
        </div>
      </div>
    );
  };

  const sections = [
    { id: "getting-started", label: "Getting Started" },
    { id: "api-reference", label: "API Reference" },
    { id: "cli-commands", label: "CLI Commands" },
    { id: "sdk", label: "SDK" },
    { id: "examples", label: "Examples" },
    { id: "changelog", label: "Changelog" },
  ];

  const exampleCases = [
    {
      title: "SaaS Transformation",
      target: "https://stripe.com",
      desc: "Convert complex fintech landing pages into glowing Cyber Neon layouts with tokenized design exports.",
    },
    {
      title: "Interactive Fun Sites",
      target: "https://longdogechallenge.com/",
      desc: "Proxy and dynamically restyle lightweight interactive pages while keeping monospace layout integrity.",
    },
    {
      title: "DevTools Minimal",
      target: "https://linear.app",
      desc: "Synthesize Glassmorphism Pro and Quantum Gradient tokens directly into Tailwind CSS configs.",
    },
  ];

  const changelogEntries = [
    {
      version: "Version 1.2",
      date: "Dec 2026",
      notes: "Added /api/proxy live website restyle engine, ?url= deep-link auto-analysis in Preview Studio, and inline Hero Shell previews.",
    },
    {
      version: "Version 1.1",
      date: "Oct 2026",
      notes: "Integrated user registration, scrypt password authentication, and persistent SQLite/Prisma export tracking.",
    },
    {
      version: "Version 1.0",
      date: "Sep 2026",
      notes: "Initial release of StyleForge & StyleShift Preview Studio with 6 futuristic aesthetic presets and ZIP export.",
    },
  ];

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans">
      <div className="flex w-full pt-20 relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        {/* Sticky Sidebar */}
        <aside className="w-80 border-r border-white/5 h-[calc(100vh-80px)] sticky top-20 p-10 overflow-auto hidden lg:block bg-[#020617]/50 backdrop-blur-md z-20">
          <div className="uppercase text-[10px] tracking-[0.3em] text-white/30 font-bold mb-10">
            System Documentation
          </div>
          <nav className="space-y-1">
            {sections.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center gap-3 py-3 text-sm text-white/50 hover:text-[#22D3EE] transition-all duration-300"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-[#22D3EE] group-hover:shadow-[0_0_8px_#22D3EE] transition-all" />
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Documentation Content */}
        <div className="flex-1 max-w-4xl mx-auto px-8 md:px-16 py-16 relative z-10 scroll-smooth">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-[#22D3EE] mb-4">
              <Terminal size={20} />
              <span className="text-xs font-bold tracking-[0.2em] uppercase font-mono">
                Developer Portal
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4">
              Architecture & API
            </h1>
            <p className="text-white/50 text-xl mb-16 leading-relaxed max-w-2xl">
              Integrate StyleForge & StyleShift visual intelligence directly into your deployment pipelines and design workflows.
            </p>

            {/* Getting Started */}
            <section id="getting-started" className="scroll-mt-28 mb-20">
              <h2 className="text-3xl font-bold mb-4">1. Getting Started</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                StyleShift operates as both an interactive cloud preview studio and an automated REST aesthetic compiler. Install the CLI or call our endpoints directly.
              </p>
              <CodeBlock
                id="curl-install"
                language="bash"
                code={`npm install -g @styleshift/cli
# Or analyze directly via Preview Studio query link:
https://style-forge-lake.vercel.app/preview-studio?url=https%3A%2F%2Fstripe.com`}
              />
            </section>

            {/* API Reference */}
            <section id="api-reference" className="scroll-mt-28 mb-20">
              <h2 className="text-3xl font-bold mb-4">2. REST API Reference</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                Analyze any live URL, extract UI intelligence, and generate cyber-futuristic stylesheets programmatically.
              </p>

              <h3 className="text-xl font-semibold text-[#22D3EE] mt-6 mb-2">
                POST /api/analyze
              </h3>
              <p className="text-sm text-white/60 mb-2">
                Scans and parses the DOM of any publicly accessible website.
              </p>
              <CodeBlock
                id="api-analyze"
                language="json"
                code={`// Request
POST /api/analyze
Content-Type: application/json

{
  "url": "https://stripe.com"
}

// Response
{
  "success": true,
  "id": "clyx90...",
  "report": {
    "url": "https://stripe.com",
    "title": "Stripe | Financial Infrastructure to Grow Your Revenue",
    "layout": "Hero → Feature Grid → Pricing → Testimonials → Footer",
    "colors": ["#635BFF", "#0A2540", "#00D4FF", "#FFFFFF"],
    "typography": "Inter + Satoshi (Modern Sans)",
    "components": ["Navigation", "Hero CTA", "Cards", "Pricing Tables", "Forms"],
    "industry": "SaaS Platform",
    "audience": "Developers & Startups",
    "uxScore": 89
  }
}`}
              />

              <h3 className="text-xl font-semibold text-[#22D3EE] mt-8 mb-2">
                POST /api/transform
              </h3>
              <p className="text-sm text-white/60 mb-2">
                Synthesizes custom tokens and CSS stylesheets for the target analysis.
              </p>
              <CodeBlock
                id="api-transform"
                language="json"
                code={`// Request
POST /api/transform
Content-Type: application/json

{
  "analysisId": "clyx90...",
  "presetId": "cyber-neon"
}

// Response
{
  "success": true,
  "id": "trans-1727400000",
  "transformation": {
    "preset": { "id": "cyber-neon", "name": "Cyber Neon", "color": "#22D3EE" },
    "tokens": { "theme": "Cyber Neon" },
    "css": ":root { --color-accent: #22D3EE; }"
  }
}`}
              />
            </section>

            {/* CLI Commands */}
            <section id="cli-commands" className="scroll-mt-28 mb-20">
              <h2 className="text-3xl font-bold mb-4">3. CLI Commands</h2>
              <CodeBlock
                id="cli-docs"
                language="bash"
                code={`# Scan URL and generate local tokens.json
styleshift scan https://example.com -o ./design-tokens.json

# Apply aesthetic preset and output ready-to-use CSS
styleshift forge --input=./design-tokens.json --preset=glassmorphism --out=./theme.css

# Export full bundle with Tailwind config & Next.js component
styleshift export https://example.com --preset=quantum --zip`}
              />
            </section>

            {/* SDK */}
            <section id="sdk" className="scroll-mt-28 mb-20">
              <h2 className="text-3xl font-bold mb-4">4. Node / TypeScript SDK</h2>
              <CodeBlock
                id="sdk-code"
                language="typescript"
                code={`import { analyzeWebsite } from "@/lib/analyzer";
import { generateTransformation } from "@/lib/transformer";

// Analyze website
const report = await analyzeWebsite("https://my-startup.io");

// Synthesize modern Cyber Neon design system
const result = generateTransformation(report, "cyber-neon");

console.log("Tokens:", result.tokens);
console.log("Custom CSS:", result.css);`}
              />
            </section>

            {/* Examples */}
            <section id="examples" className="scroll-mt-28 mb-20">
              <h2 className="text-3xl font-bold mb-6">5. Real-world Examples</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {exampleCases.map((ex) => (
                  <Link
                    key={ex.title}
                    href={`/preview-studio?url=${encodeURIComponent(ex.target)}`}
                    className="bg-[#111827] border border-white/10 rounded-2xl p-6 hover:border-[#22D3EE]/50 transition-all group"
                  >
                    <h4 className="font-semibold text-lg mb-2 group-hover:text-[#22D3EE] transition-colors">
                      {ex.title}
                    </h4>
                    <p className="text-xs text-white/60 leading-relaxed mb-4">{ex.desc}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#22D3EE]">
                      Launch Demo <ArrowRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Changelog */}
            <section id="changelog" className="scroll-mt-28 mb-12">
              <h2 className="text-3xl font-bold mb-6">6. Changelog</h2>
              <div className="space-y-4">
                {changelogEntries.map((entry) => (
                  <div
                    key={entry.version}
                    className="bg-[#111827] border border-white/10 rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-[#22D3EE]">{entry.version}</span>
                      <span className="text-xs font-mono text-white/40">{entry.date}</span>
                    </div>
                    <p className="text-sm text-white/70">{entry.notes}</p>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
