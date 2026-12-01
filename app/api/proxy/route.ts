import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { STYLE_PRESETS, StylePreset } from "@/lib/presets";

function isPrivateOrBlockedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === "localhost" ||
    lower === "127.0.0.1" ||
    lower === "0.0.0.0" ||
    lower === "::1" ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal")
  ) {
    return true;
  }

  // Block private IPv4 ranges
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a === 0
    ) {
      return true;
    }
  }

  return false;
}

function buildPresetOverrideCss(preset: StylePreset): string {
  return `
    /* StyleShift Live Theme Injection: ${preset.name} */
    :root {
      --styleshift-accent: ${preset.color};
      --styleshift-bg: ${preset.background};
      --styleshift-card: ${preset.cardBg};
      --styleshift-glow: ${preset.glowColor};
      --styleshift-text: ${preset.cssVariables["--text-primary"] || "#ffffff"};
      --styleshift-muted: ${preset.cssVariables["--text-muted"] || "#94a3b8"};
    }
    html, body {
      background: ${preset.background} !important;
      background-image: ${preset.previewStyles.heroBg} !important;
      color: var(--styleshift-text) !important;
      font-family: ${preset.font};
      transition: background 0.3s ease, color 0.3s ease;
    }
    pre, code, pre *, code * {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }
    header, nav, main, section, article, aside, footer, div[class*="card"], div[class*="box"], div[class*="container"] {
      border-color: rgba(255, 255, 255, 0.12) !important;
    }
    section, article, header, footer, nav, .card, [class*="card"] {
      background-color: ${preset.cardBg} !important;
      backdrop-filter: blur(16px) !important;
      -webkit-backdrop-filter: blur(16px) !important;
      box-shadow: 0 8px 32px -12px ${preset.glowColor} !important;
    }
    h1, h2, h3, h4, h5, h6 {
      color: #ffffff !important;
      text-shadow: 0 0 24px ${preset.glowColor} !important;
      letter-spacing: -0.02em !important;
    }
    p, span, li, td, th, label, div {
      color: var(--styleshift-text) !important;
    }
    a {
      color: ${preset.color} !important;
      text-decoration-color: ${preset.glowColor} !important;
    }
    a:hover {
      filter: brightness(1.2);
      text-shadow: 0 0 12px ${preset.color};
    }
    button, input[type="submit"], input[type="button"], a[class*="btn"], a[class*="button"], [role="button"] {
      background: ${preset.previewStyles.buttonGradient} !important;
      color: #020617 !important;
      border: ${preset.borderStyle} !important;
      border-radius: 14px !important;
      box-shadow: ${preset.previewStyles.accentGlow} !important;
      font-weight: 600 !important;
    }
    input, textarea, select {
      background: rgba(2, 6, 23, 0.75) !important;
      color: #ffffff !important;
      border: ${preset.borderStyle} !important;
      border-radius: 12px !important;
    }
    img, svg {
      border-radius: 12px;
    }
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: ${preset.background};
    }
    ::-webkit-scrollbar-thumb {
      background: ${preset.color};
      border-radius: 999px;
    }
  `;
}

function buildFallbackPreviewHtml(targetUrl: string, preset?: StylePreset, reason?: string): string {
  let domain = targetUrl;
  try {
    domain = new URL(targetUrl).hostname.replace(/^www\./, "");
  } catch {
    // keep raw targetUrl
  }

  const accent = preset?.color || "#22D3EE";
  const bg = preset?.background || "#030712";
  const cardBg = preset?.cardBg || "rgba(15, 23, 42, 0.8)";
  const heroBg = preset?.previewStyles.heroBg || "radial-gradient(ellipse at 50% 0%, rgba(34, 211, 238, 0.16) 0%, #030712 75%)";
  const buttonGrad = preset?.previewStyles.buttonGradient || "linear-gradient(135deg, #22D3EE, #A78BFA)";
  const badgeText = preset ? `FORGED WITH ${preset.name.toUpperCase()}` : "LIVE SITE SNAPSHOT";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${domain} Preview</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: ${bg};
      background-image: ${heroBg};
      color: #ffffff;
      font-family: ${preset?.font || "Inter, system-ui, sans-serif"};
      display: flex;
      flex-direction: column;
      padding: 24px;
    }
    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 18px;
      border-radius: 16px;
      background: ${cardBg};
      border: 1px solid ${accent}40;
      margin-bottom: 24px;
      font-size: 12px;
    }
    .brand { font-weight: 700; letter-spacing: -0.02em; font-size: 15px; }
    .pill {
      padding: 4px 12px;
      border-radius: 999px;
      border: 1px solid ${accent}66;
      color: ${accent};
      font-family: monospace;
      font-size: 11px;
    }
    .hero {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 28px 20px;
      border-radius: 24px;
      background: ${cardBg};
      border: 1px solid rgba(255,255,255,0.1);
      box-shadow: 0 0 50px -15px ${accent}50;
    }
    h1 {
      font-size: clamp(24px, 4vw, 40px);
      letter-spacing: -0.03em;
      margin: 14px 0 10px;
    }
    p {
      color: rgba(255,255,255,0.7);
      font-size: 14px;
      max-width: 480px;
      line-height: 1.5;
      margin-bottom: 20px;
    }
    .cta {
      display: inline-block;
      padding: 10px 22px;
      border-radius: 12px;
      background: ${buttonGrad};
      color: #020617;
      font-weight: 700;
      font-size: 13px;
      text-decoration: none;
    }
    .note {
      margin-top: 16px;
      font-size: 11px;
      color: rgba(255,255,255,0.45);
      font-family: monospace;
    }
  </style>
</head>
<body>
  <div class="topbar">
    <span class="brand">${domain}</span>
    <span class="pill">${badgeText}</span>
  </div>
  <div class="hero">
    <span class="pill">${targetUrl}</span>
    <h1>${domain}</h1>
    <p>${reason || "Direct embedding is restricted by the remote host. Showing synthesized layout preview."}</p>
    <a class="cta" href="${targetUrl}" target="_blank" rel="noopener noreferrer">Open Live Website ↗</a>
    <div class="note">StyleShift Sandbox Proxy</div>
  </div>
</body>
</html>`;
}

export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get("url");
  const presetId = req.nextUrl.searchParams.get("preset");

  if (!rawUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  let normalizedUrl = rawUrl.trim();
  if (!normalizedUrl.startsWith("http://") && !normalizedUrl.startsWith("https://")) {
    normalizedUrl = "https://" + normalizedUrl;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(normalizedUrl);
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return NextResponse.json({ error: "Unsupported protocol" }, { status: 400 });
  }

  if (isPrivateOrBlockedHost(parsedUrl.hostname)) {
    return NextResponse.json({ error: "Blocked host" }, { status: 403 });
  }

  const preset = presetId
    ? STYLE_PRESETS.find((p) => p.id === presetId)
    : undefined;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const upstream = await fetch(parsedUrl.toString(), {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    clearTimeout(timeout);

    if (!upstream.ok) {
      const html = buildFallbackPreviewHtml(
        parsedUrl.toString(),
        preset,
        `Upstream returned HTTP ${upstream.status}. Showing reconstructed StyleShift preview.`
      );
      return new NextResponse(html, {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    const contentType = upstream.headers.get("content-type") || "";
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      const html = buildFallbackPreviewHtml(
        parsedUrl.toString(),
        preset,
        "Target URL is not an HTML document. Showing reconstructed StyleShift preview."
      );
      return new NextResponse(html, {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    const rawHtml = await upstream.text();
    const finalUrl = upstream.url || parsedUrl.toString();
    const $ = cheerio.load(rawHtml);

    // Strip meta policies that prevent framing or asset loading
    $('meta[http-equiv="Content-Security-Policy"]').remove();
    $('meta[http-equiv="X-Frame-Options"]').remove();
    $("base").remove();

    // Ensure relative assets resolve against the upstream site
    if ($("head").length === 0) {
      $("html").prepend("<head></head>");
    }
    const safeBaseHref = finalUrl.replace(/"/g, "&quot;");
    $("head").prepend(`<base href="${safeBaseHref}" target="_blank">`);

    // Inject preset styling if requested
    if (preset) {
      const css = buildPresetOverrideCss(preset);
      $("head").append(`<style id="styleshift-injected-theme">${css}</style>`);
    }

    return new NextResponse($.html(), {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch (err: any) {
    const html = buildFallbackPreviewHtml(
      parsedUrl.toString(),
      preset,
      "Unable to reach target server directly. Showing reconstructed StyleShift preview."
    );
    return new NextResponse(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }
}
