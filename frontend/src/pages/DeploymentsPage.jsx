import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  GitCommitHorizontal,
  RotateCcw,
  CheckCircle2,
  ExternalLink,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { apiFetchJson } from "../lib/api";

export default function DeploymentsPage() {
  const [deployments, setDeployments] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rollingBackId, setRollingBackId] = useState(null);
  const [notice, setNotice] = useState(null);
  const [apiError, setApiError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setApiError(null);
    try {
      const { ok, data, error } = await apiFetchJson("/api/deployments");
      if (ok && data?.success) {
        setDeployments(data.deployments || []);
        setHistory(data.history || []);
      } else {
        setApiError(error || "Unable to load deployment history from backend.");
      }
    } catch {
      setApiError("Network error while fetching deployment history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRollback = async (id) => {
    setRollingBackId(id);
    setNotice(null);
    setApiError(null);
    try {
      const { ok, data, error } = await apiFetchJson(`/api/rollback/${id}`, { method: "POST" });
      if (ok && data?.success) {
        setNotice(data.message);
        await loadData();
      } else {
        setApiError(error || "Rollback request failed.");
      }
    } catch {
      setApiError("Network error while rolling back deployment.");
    } finally {
      setRollingBackId(null);
    }
  };

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans pt-28 pb-24 px-8">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 border border-white/10 rounded-3xl text-xs font-mono tracking-widest mb-4 text-[#22D3EE]">
              <GitCommitHorizontal size={14} /> SMART VERSIONING &amp; ROLLBACK LEDGER
            </div>
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
              Project Versions &amp; Deployments
            </h1>
            <p className="text-white/60 mt-2 max-w-2xl">
              Every consented aesthetic release and website scan is persisted in SQLite with a pre-deployment rollback snapshot.
            </p>
          </div>
          <Link
            to="/preview-studio"
            className="px-7 py-3.5 bg-[#22D3EE] text-black font-semibold rounded-2xl inline-flex items-center gap-2"
          >
            <Sparkles size={16} />
            <span>New Transformation</span>
          </Link>
        </div>

        {notice && (
          <div className="mb-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
            {notice}
          </div>
        )}

        {apiError && (
          <div className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {apiError}
          </div>
        )}

        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-[#22D3EE]" />
          </div>
        ) : (
          <div className="space-y-14">
            <section>
              <h2 className="text-2xl font-semibold mb-6">Consented Releases &amp; Rollbacks</h2>
              {deployments.length === 0 ? (
                <div className="bg-[#111827] border border-white/10 rounded-3xl p-10 text-center text-white/60">
                  No deployments recorded yet. Open Preview Studio or Prompt Studio to verify and deploy your first version!
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {deployments.map((dep) => {
                    const isRolledBack = dep.status === "rolled_back";
                    return (
                      <div
                        key={dep.id}
                        className="bg-[#111827] border border-white/10 rounded-3xl p-7 flex flex-col justify-between gap-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <span className="px-3 py-1 rounded-full bg-[#22D3EE]/15 text-[#22D3EE] font-mono text-xs font-bold">
                              {dep.versionLabel} &bull; {dep.presetName}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-mono uppercase ${
                                isRolledBack
                                  ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                                  : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              }`}
                            >
                              {dep.status}
                            </span>
                          </div>
                          <h3 className="text-xl font-semibold mb-1">{dep.projectName}</h3>
                          <div className="text-xs font-mono text-white/50 truncate mb-3">{dep.url}</div>
                          <p className="text-xs text-white/70 leading-relaxed">{dep.changelogNote}</p>
                        </div>

                        <div className="border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
                            <ShieldCheck size={14} />
                            <span>Backend Verified &bull; Consent Recorded</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/preview-studio?url=${encodeURIComponent(dep.url)}`}
                              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs inline-flex items-center gap-1"
                            >
                              <span>Inspect</span>
                              <ExternalLink size={12} />
                            </Link>
                            {!isRolledBack && (
                              <button
                                type="button"
                                onClick={() => handleRollback(dep.id)}
                                disabled={rollingBackId === dep.id}
                                className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 hover:bg-amber-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                {rollingBackId === dep.id ? (
                                  <Loader2 size={12} className="animate-spin" />
                                ) : (
                                  <RotateCcw size={12} />
                                )}
                                <span>Rollback</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-6">Analyzed Projects in SQLite</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {history.map((item) => (
                  <Link
                    key={item.id}
                    to={`/preview-studio?url=${encodeURIComponent(item.url)}`}
                    className="bg-[#111827] border border-white/10 rounded-3xl p-6 hover:border-[#22D3EE]/50 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-[#22D3EE] uppercase">
                        {item.analysis?.type || "web"}
                      </span>
                      <span className="text-xs text-white/40 font-mono">{item.status}</span>
                    </div>
                    <div className="font-semibold text-lg truncate">{item.name}</div>
                    <div className="text-xs font-mono text-white/50 truncate mt-1">{item.url}</div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
