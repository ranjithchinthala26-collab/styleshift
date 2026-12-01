import React from "react";
import { Lock, Unlock } from "lucide-react";

const PARAMETERS = [
  { key: "background", label: "Background", desc: "Preserve base backdrop & gradient" },
  { key: "font", label: "Font", desc: "Preserve original typography family" },
  { key: "logo", label: "Logo", desc: "Protect brand logo size & colors" },
  { key: "components", label: "Components", desc: "Preserve buttons & input shapes" },
];

export default function LockControls({ locks, onToggle }) {
  return (
    <div className="bg-[#0F172A]/80 border border-white/10 rounded-3xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <Lock className="w-4 h-4 text-[#22D3EE]" />
          <h3 className="text-sm font-mono tracking-widest uppercase text-white">
            Parameter Locking Controls
          </h3>
        </div>
        <span className="text-[11px] font-mono text-white/45">
          100% selective preservation
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {PARAMETERS.map((param) => {
          const isLocked = Boolean(locks?.[param.key]);
          return (
            <button
              key={param.key}
              type="button"
              onClick={() => onToggle(param.key)}
              className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all text-left cursor-pointer ${
                isLocked
                  ? "bg-emerald-500/10 border-emerald-400/60 shadow-[0_0_24px_-8px_rgba(52,211,153,0.5)]"
                  : "bg-black/40 border-white/10 hover:border-white/30"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  isLocked ? "bg-emerald-400 text-black" : "bg-white/10 text-white/50"
                }`}
              >
                {isLocked ? <Lock size={16} /> : <Unlock size={16} />}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <span>{param.label}</span>
                  <span
                    className={`text-[10px] font-mono uppercase ${
                      isLocked ? "text-emerald-400" : "text-white/40"
                    }`}
                  >
                    {isLocked ? "LOCKED" : "OPEN"}
                  </span>
                </div>
                <div className="text-[11px] text-white/50 truncate">{param.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
