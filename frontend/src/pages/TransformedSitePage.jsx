import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";

export default function TransformedSitePage() {
  const { styleId } = useParams();
  const siteUrl = `/api/site/${styleId}`;

  return (
    <div className="bg-[#020617] text-white min-h-screen flex flex-col pt-20">
      <div className="bg-[#0F172A] border-b border-white/10 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/preview-studio"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80"
          >
            <ArrowLeft size={14} /> Back to Studio
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#22D3EE]">
            <Sparkles size={14} /> LIVE IMPROVED WEBSITE URL:
            <span className="text-white/80">{window.location.origin + siteUrl}</span>
          </span>
        </div>
        <a
          href={siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl bg-[#22D3EE] text-black hover:opacity-90"
        >
          <span>Open Standalone Page</span>
          <ExternalLink size={13} />
        </a>
      </div>

      <iframe
        src={siteUrl}
        title="Improved StyleShift Website"
        className="w-full flex-1 min-h-[calc(100vh-135px)] border-0 bg-[#030712]"
      />
    </div>
  );
}
