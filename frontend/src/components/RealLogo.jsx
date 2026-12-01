import React, { useEffect, useMemo, useState } from "react";

export default function RealLogo({ websiteUrl, brandName = "W", size = "md" }) {
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  const sources = useMemo(() => {
    let domain = (websiteUrl || "example.com")
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .split("/")[0];
    if (!domain) domain = "example.com";
    return [
      `https://logo.clearbit.com/${domain}`,
      `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
      `https://${domain}/favicon.ico`,
    ];
  }, [websiteUrl]);

  useEffect(() => {
    setIdx(0);
    setFailed(false);
  }, [sources]);

  const sizeClass =
    size === "sm" ? "w-8 h-8 text-xs" : size === "lg" ? "w-14 h-14 text-lg" : "w-11 h-11 text-sm";

  if (failed || !sources[idx]) {
    return (
      <div
        className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] text-black font-bold flex items-center justify-center flex-shrink-0`}
      >
        {(brandName || "W").charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-xl overflow-hidden bg-white border border-white/20 flex items-center justify-center flex-shrink-0 p-1`}
    >
      <img
        src={sources[idx]}
        alt={`${brandName} logo`}
        className="w-full h-full object-contain"
        onError={() => {
          if (idx < sources.length - 1) {
            setIdx((i) => i + 1);
          } else {
            setFailed(true);
          }
        }}
      />
    </div>
  );
}
