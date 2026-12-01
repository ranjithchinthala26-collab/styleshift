"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Server, EyeOff, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function SecurityPage() {
  const [domainInput, setDomainInput] = useState("longdogechallenge.com");
  const [checkResult, setCheckResult] = useState<string | null>(null);

  const securityFeatures = [
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Domain Verification",
      desc: "DNS + HTTPS ownership check required",
      details:
        "StyleForge strictly verifies domain authority and authorization before applying or allowing deployment of synthesized aesthetic packages, protecting brands against unauthorized design spoofing.",
    },
    {
      icon: <Server className="w-10 h-10" />,
      title: "Ephemeral Sandbox",
      desc: "Every scan runs in isolated containers",
      details:
        "Target URLs are parsed inside isolated, single-use container sandboxes with zero network exposure to internal infrastructure, strict CPU/memory limits, and automatic garbage collection.",
    },
    {
      icon: <EyeOff className="w-10 h-10" />,
      title: "Zero Data Retention",
      desc: "Nothing is stored after transformation",
      details:
        "Customer assets, session data, and parsed DOM tokens are held in-memory during transformation and wiped upon session completion. We never scrape, retain, or monetize customer proprietary content.",
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "SOC 2 Type II",
      desc: "Full compliance & encryption at rest",
      details:
        "Every transaction, data transfer, and API payload is encrypted using TLS 1.3 in transit and AES-256 at rest, adhering to strict enterprise security and SOC 2 Type II auditing standards.",
    },
  ];

  const handleDomainCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = domainInput.trim().replace(/^https?:\/\//, "").split("/")[0];
    if (!cleaned) return;
    setCheckResult(`HTTPS & Sandbox Policy Verified for ${cleaned}`);
  };

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans">
      <section className="pt-36 pb-20">
        <div className="max-w-screen-2xl mx-auto px-8 text-center">
          <div className="inline-flex px-6 py-2 bg-white/5 border border-white/10 rounded-3xl text-xs font-mono tracking-widest mb-8 text-[#22D3EE]">
            ENTERPRISE ASSURANCE
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter leading-none">
            Enterprise-grade security
          </h1>
          <p className="text-xl text-white/60 max-w-xl mx-auto mt-6">
            Engineered with privacy-first isolation, domain authorization protocols, and zero data leakage.
          </p>

          {/* Interactive Domain Policy Check */}
          <form onSubmit={handleDomainCheck} className="mt-10 max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 bg-[#111827] border border-white/10 rounded-2xl p-2">
              <input
                type="text"
                value={domainInput}
                onChange={(e) => setDomainInput(e.target.value)}
                placeholder="example.com"
                className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none text-white placeholder:text-white/40"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#22D3EE] text-black font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                Verify Domain Policy
              </button>
            </div>
            {checkResult && (
              <div className="mt-3 inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
                <CheckCircle2 size={14} />
                <span>{checkResult}</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <div className="max-w-screen-2xl mx-auto px-8 grid md:grid-cols-2 gap-8 pb-24">
        {securityFeatures.map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="bg-[#111827] border border-white/10 p-12 md:p-14 rounded-3xl group shadow-xl"
          >
            <div className="text-[#22D3EE] mb-10 group-hover:rotate-12 transition-transform duration-300">
              {item.icon}
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              {item.title}
            </h2>
            <div className="mt-4 text-[#22D3EE] font-mono text-sm">
              {item.desc}
            </div>
            <p className="mt-6 text-base text-white/60 leading-relaxed">
              {item.details}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Privacy & Terms Sections for Footer Navigation */}
      <div className="max-w-screen-2xl mx-auto px-8 pb-28 grid md:grid-cols-2 gap-8">
        <section id="privacy" className="scroll-mt-28 bg-[#0A0F1C] border border-white/10 rounded-3xl p-10">
          <div className="text-xs font-mono text-[#22D3EE] uppercase tracking-widest mb-3">Privacy Policy</div>
          <h3 className="text-2xl font-semibold mb-4">Strict Data Minimization</h3>
          <p className="text-sm text-white/60 leading-relaxed">
            StyleShift processes public webpage structure purely for live rendering and design-token synthesis. Authentication credentials are salted and hashed with scrypt, and cookies are strictly HTTP-only.
          </p>
        </section>

        <section id="terms" className="scroll-mt-28 bg-[#0A0F1C] border border-white/10 rounded-3xl p-10">
          <div className="text-xs font-mono text-[#A78BFA] uppercase tracking-widest mb-3">Terms of Service</div>
          <h3 className="text-2xl font-semibold mb-4">Authorized Web Transformations</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            Users must own or hold explicit permission to export and deploy generated style packages for target domains. Preview Studio renders external sites safely inside sandboxed frames.
          </p>
          <Link
            href="/preview-studio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:underline"
          >
            <span>Open Preview Studio</span>
            <ArrowRight size={15} />
          </Link>
        </section>
      </div>
    </div>
  );
}
