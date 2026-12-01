import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020617] text-white/60 py-16 font-sans">
      <div className="max-w-screen-2xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#22D3EE] via-[#A78BFA] to-[#C084FC] rounded-xl flex items-center justify-center shadow-[0_0_20px_-5px_#22D3EE]">
                <span className="text-[#020617] font-black text-sm">SF</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">StyleForge</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed">
              StyleShift: Bridging Versions with Custom Web Aesthetics. Built with React.js, Python, Django &amp; SQLite.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/style-forge" className="hover:text-[#22D3EE] transition-colors">StyleForge Studio</Link></li>
              <li><Link to="/preview-studio" className="hover:text-[#22D3EE] transition-colors">Preview Studio</Link></li>
              <li><Link to="/home" className="hover:text-[#22D3EE] transition-colors">Showcase Overview</Link></li>
              <li><Link to="/deployments" className="hover:text-[#22D3EE] transition-colors">Versions &amp; Rollback</Link></li>
              <li><Link to="/how-ai-thinks" className="hover:text-[#22D3EE] transition-colors">How AI Thinks</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/product" className="hover:text-[#22D3EE] transition-colors">Architecture</Link></li>
              <li><Link to="/security" className="hover:text-[#22D3EE] transition-colors">Security &amp; Consent</Link></li>
              <li><Link to="/integrations" className="hover:text-[#22D3EE] transition-colors">Integrations</Link></li>
              <li><Link to="/docs" className="hover:text-[#22D3EE] transition-colors">API &amp; Docs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Status &amp; Stack</h4>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-xs text-emerald-400 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Django + SQLite Active
            </div>
            <p className="text-xs text-white/40">
              Consent-Based Deployment &bull; Parameter Locking &bull; Instant Version Rollback
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <p>&copy; {new Date().getFullYear()} StyleShift / StyleForge &bull; NMREC Major Project</p>
          <div className="flex gap-6">
            <Link to="/security#privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/security#terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/security" className="hover:text-white transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
