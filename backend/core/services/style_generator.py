from html import escape
from typing import Dict, Any, List, Optional


STYLE_PRESETS: List[Dict[str, Any]] = [
    {
        "id": "cyber-neon",
        "name": "Cyber Neon",
        "color": "#22D3EE",
        "desc": "Vaporwave + electric glow",
        "tagline": "High-contrast cybernetic aesthetic with saturated neon lines and dark grids",
        "font": "'Inter', 'Space Grotesk', system-ui, sans-serif",
        "background": "#030712",
        "cardBg": "rgba(15, 23, 42, 0.78)",
        "borderStyle": "1px solid rgba(34, 211, 238, 0.45)",
        "glowColor": "rgba(34, 211, 238, 0.5)",
        "heroBg": "radial-gradient(ellipse at 50% 0%, rgba(34, 211, 238, 0.18) 0%, #030712 72%)",
        "buttonGradient": "linear-gradient(135deg, #22D3EE, #06B6D4)",
        "bestFor": ["music", "video", "saas", "portfolio"],
    },
    {
        "id": "glassmorphism",
        "name": "Glassmorphism Pro",
        "color": "#A78BFA",
        "desc": "Frosted depth & blur",
        "tagline": "Translucent layers, multi-depth backdrop blur, and soft specular highlights",
        "font": "'Inter', system-ui, sans-serif",
        "background": "#080614",
        "cardBg": "rgba(255, 255, 255, 0.06)",
        "borderStyle": "1px solid rgba(255, 255, 255, 0.16)",
        "glowColor": "rgba(167, 139, 250, 0.42)",
        "heroBg": "radial-gradient(circle at 50% 20%, rgba(167, 139, 250, 0.22) 0%, #080614 70%)",
        "buttonGradient": "linear-gradient(135deg, #A78BFA, #8B5CF6)",
        "bestFor": ["saas", "ecommerce", "social", "travel"],
    },
    {
        "id": "apple-minimal",
        "name": "Apple Minimal",
        "color": "#FFFFFF",
        "desc": "Clean luxury whitespace",
        "tagline": "Precision typographic hierarchy, micro-interactions, and crisp clarity",
        "font": "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
        "background": "#050507",
        "cardBg": "#121216",
        "borderStyle": "1px solid rgba(255, 255, 255, 0.14)",
        "glowColor": "rgba(255, 255, 255, 0.22)",
        "heroBg": "radial-gradient(circle at 50% 10%, rgba(255, 255, 255, 0.1) 0%, #050507 65%)",
        "buttonGradient": "linear-gradient(180deg, #FFFFFF, #E5E5E5)",
        "bestFor": ["corporate", "education", "health", "news", "ecommerce"],
    },
    {
        "id": "quantum",
        "name": "Quantum Gradient",
        "color": "#C084FC",
        "desc": "Holographic energy fields",
        "tagline": "Dynamic mesh gradients, shifting spectral waves, and cosmic lighting",
        "font": "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
        "background": "#090418",
        "cardBg": "rgba(24, 12, 44, 0.82)",
        "borderStyle": "1px solid rgba(192, 132, 252, 0.35)",
        "glowColor": "rgba(192, 132, 252, 0.45)",
        "heroBg": "linear-gradient(135deg, #090418 0%, #170933 50%, #05020D 100%)",
        "buttonGradient": "linear-gradient(135deg, #C084FC, #9333EA)",
        "bestFor": ["saas", "portfolio", "video", "social"],
    },
    {
        "id": "holographic",
        "name": "Holographic UI",
        "color": "#67E8F9",
        "desc": "Floating light layers",
        "tagline": "Volumetric luminance, iridescent accents, and spatial depth cards",
        "font": "'Inter', system-ui, sans-serif",
        "background": "#030A14",
        "cardBg": "rgba(10, 31, 56, 0.72)",
        "borderStyle": "1px solid rgba(103, 232, 249, 0.35)",
        "glowColor": "rgba(103, 232, 249, 0.4)",
        "heroBg": "radial-gradient(ellipse at 50% 30%, rgba(103, 232, 249, 0.18) 0%, #030A14 80%)",
        "buttonGradient": "linear-gradient(135deg, #67E8F9, #0891B2)",
        "bestFor": ["travel", "education", "music", "portfolio"],
    },
    {
        "id": "liquid-metal",
        "name": "Liquid Metal",
        "color": "#F472B6",
        "desc": "Chrome liquid reflections",
        "tagline": "Molten chrome highlights, metallic sheen textures, and vibrant contrast",
        "font": "'Inter', system-ui, sans-serif",
        "background": "#0D040A",
        "cardBg": "rgba(35, 12, 26, 0.85)",
        "borderStyle": "1px solid rgba(244, 114, 182, 0.35)",
        "glowColor": "rgba(244, 114, 182, 0.42)",
        "heroBg": "radial-gradient(ellipse at 50% 20%, rgba(244, 114, 182, 0.2) 0%, #0D040A 75%)",
        "buttonGradient": "linear-gradient(135deg, #F472B6, #DB2777)",
        "bestFor": ["food", "music", "portfolio", "ecommerce"],
    },
]


def get_preset_by_id(preset_id: str) -> Dict[str, Any]:
    for p in STYLE_PRESETS:
        if p["id"] == preset_id:
            return p
    return STYLE_PRESETS[0]


def build_improved_website_html(
    report: Dict[str, Any],
    preset: Dict[str, Any],
    locks: Dict[str, bool],
    effective_bg: str,
    effective_card_bg: str,
    effective_font: str,
) -> str:
    """
    Synthesizes a complete, standalone, improved UI/UX frontend webpage built directly
    from the analyzed site's real navigation, headline, description, sections, and CTAs.
    """
    meta = report.get("metadata") or {}
    brand = escape(str(report.get("brandName") or report.get("title") or "Website"))
    raw_url = str(report.get("url") or "https://example.com")
    safe_url = escape(raw_url)
    domain = escape(str(report.get("domain") or raw_url.replace("https://", "").replace("http://", "").split("/")[0]))
    logo_url = escape(str(report.get("logoUrl") or ""))

    hero_headline = escape(str(meta.get("heroHeadline") or report.get("title") or brand))
    hero_sub = escape(str(meta.get("heroSubheadline") or meta.get("description") or report.get("purpose") or ""))
    cta_list = meta.get("ctaLabels") or ["Get Started", "Learn More"]
    primary_cta = escape(str(cta_list[0]))
    secondary_cta = escape(str(cta_list[1] if len(cta_list) > 1 else "Visit Original Site"))

    pages = report.get("pages") or ["Home", "Features", "Pricing", "Contact"]
    sections = meta.get("sections") or [
        {"title": "Core Architecture", "summary": "Streamlined structural hierarchy with clearer typography."},
        {"title": "Enhanced Usability", "summary": "Accessible WCAG AA contrast and responsive multi-column cards."},
        {"title": "Streamlined User Flow", "summary": "Focused calls-to-action guiding visitors cleanly."},
    ]
    ux_before = int(report.get("uxScore") or 76)
    ux_after = int(report.get("improvedUxScore") or meta.get("improvedUxScore") or min(98, ux_before + 13))
    improvements = report.get("uxImprovements") or meta.get("uxImprovements") or [
        "Upgraded visual hierarchy & hero CTA contrast",
        "Responsive multi-column feature grid layout",
        "Semantic dark-surface contrast & spacing normalization",
    ]

    accent = preset["color"]
    btn_grad = (
        f"linear-gradient(135deg, {report.get('primaryColor', '#1A73E8')}, {report.get('primaryColor', '#1A73E8')})"
        if locks.get("components")
        else preset["buttonGradient"]
    )
    hero_bg_img = "none" if locks.get("background") else preset["heroBg"]
    border_css = "1px solid rgba(255,255,255,0.18)" if locks.get("components") else preset["borderStyle"]

    nav_links_html = "".join(
        f'<a href="#section-{i}" class="nav-link">{escape(str(p))}</a>'
        for i, p in enumerate(pages[:4])
    )
    sections_html = "".join(
        f"""
        <article id="section-{i}" class="feature-card">
          <div class="card-index">0{i + 1}</div>
          <h3>{escape(str(sec.get('title', 'Module')))}</h3>
          <p>{escape(str(sec.get('summary', '')))}</p>
        </article>"""
        for i, sec in enumerate(sections[:6])
    )
    improvements_html = "".join(
        f'<li><span class="check">&#10003;</span> {escape(str(item))}</li>'
        for item in improvements[:4]
    )

    locked_badges = [k.upper() for k, v in locks.items() if v]
    lock_pill = f"Locked: {', '.join(locked_badges)}" if locked_badges else "Full Aesthetic Adaptation"

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{brand} — Upgraded UI/UX ({escape(preset['name'])})</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html {{ scroll-behavior: smooth; }}
    body {{
      min-height: 100vh;
      background-color: {effective_bg};
      background-image: {hero_bg_img};
      color: #f8fafc;
      font-family: {effective_font};
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }}
    .ux-banner {{
      background: rgba(2, 6, 23, 0.9);
      border-bottom: 1px solid rgba(255,255,255,0.1);
      padding: 8px 24px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 12px;
      font-family: ui-monospace, SFMono-Regular, monospace;
    }}
    .ux-score-pill {{
      color: #34d399;
      background: rgba(52, 211, 153, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.35);
      padding: 3px 10px;
      border-radius: 999px;
    }}
    header.site-nav {{
      max-width: 1180px;
      margin: 0 auto;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }}
    .brand-wrap {{
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: #fff;
      font-weight: 700;
      font-size: 18px;
    }}
    .brand-logo {{
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: #fff;
      padding: 4px;
      object-fit: contain;
    }}
    nav.links {{
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
    }}
    .nav-link {{
      color: rgba(248, 250, 252, 0.78);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: color 0.2s;
    }}
    .nav-link:hover {{ color: {accent}; }}
    .nav-cta {{
      background: {btn_grad};
      color: #020617;
      text-decoration: none;
      padding: 10px 18px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 13px;
    }}
    .hero {{
      max-width: 1040px;
      margin: 28px auto 0;
      padding: 48px 24px 56px;
      text-align: center;
    }}
    .eyebrow {{
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid {accent}55;
      color: {accent};
      font-size: 11px;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      font-family: ui-monospace, monospace;
      margin-bottom: 20px;
    }}
    .hero h1 {{
      font-size: clamp(2rem, 5vw, 4rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.08;
      margin-bottom: 18px;
      background: linear-gradient(135deg, #ffffff 30%, {accent});
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }}
    .hero p {{
      max-width: 680px;
      margin: 0 auto 30px;
      color: rgba(248, 250, 252, 0.75);
      font-size: clamp(1rem, 2vw, 1.2rem);
    }}
    .hero-actions {{
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px;
    }}
    .btn-primary {{
      background: {btn_grad};
      color: #020617;
      font-weight: 700;
      padding: 14px 28px;
      border-radius: 14px;
      text-decoration: none;
      box-shadow: 0 0 32px -6px {preset['glowColor']};
      transition: transform 0.2s;
    }}
    .btn-primary:hover {{ transform: translateY(-2px); }}
    .btn-secondary {{
      border: 1px solid rgba(255,255,255,0.22);
      color: #fff;
      padding: 14px 26px;
      border-radius: 14px;
      text-decoration: none;
      font-weight: 600;
      background: rgba(255,255,255,0.04);
    }}
    .ux-diff-panel {{
      max-width: 1120px;
      margin: 0 auto 48px;
      padding: 24px;
      border-radius: 24px;
      background: {effective_card_bg};
      border: {border_css};
      backdrop-filter: blur(18px);
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
      align-items: center;
    }}
    .ux-diff-panel h2 {{ font-size: 18px; margin-bottom: 6px; color: {accent}; }}
    .ux-diff-panel ul {{ list-style: none; display: grid; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.85); }}
    .check {{ color: #34d399; font-weight: bold; margin-right: 6px; }}
    .features-grid {{
      max-width: 1120px;
      margin: 0 auto 64px;
      padding: 0 24px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
      gap: 22px;
    }}
    .feature-card {{
      background: {effective_card_bg};
      border: {border_css};
      border-radius: 22px;
      padding: 26px;
      backdrop-filter: blur(18px);
      transition: transform 0.25s ease, border-color 0.25s ease;
    }}
    .feature-card:hover {{
      transform: translateY(-4px);
      border-color: {accent};
    }}
    .card-index {{
      font-family: ui-monospace, monospace;
      font-size: 12px;
      color: {accent};
      margin-bottom: 10px;
    }}
    .feature-card h3 {{ font-size: 19px; margin-bottom: 10px; color: #fff; }}
    .feature-card p {{ font-size: 14px; color: rgba(255,255,255,0.68); }}
    footer.site-footer {{
      border-top: 1px solid rgba(255,255,255,0.1);
      padding: 28px 24px;
      text-align: center;
      font-size: 13px;
      color: rgba(255,255,255,0.5);
    }}
  </style>
</head>
<body>
  <div class="ux-banner">
    <span>StyleShift Auto-Improved UI/UX &bull; Source: {domain} &bull; Preset: {escape(preset['name'])}</span>
    <span class="ux-score-pill">UX Score: {ux_before} &rarr; {ux_after}/100 (+{ux_after - ux_before})</span>
    <span>{escape(lock_pill)}</span>
  </div>

  <header class="site-nav">
    <a class="brand-wrap" href="{safe_url}" target="_blank" rel="noopener noreferrer">
      {"<img class='brand-logo' src='" + logo_url + "' alt='' onerror=\"this.style.display='none'\" />" if logo_url else ""}
      <span>{brand}</span>
    </a>
    <nav class="links">{nav_links_html}</nav>
    <a class="nav-cta" href="{safe_url}" target="_blank" rel="noopener noreferrer">{primary_cta}</a>
  </header>

  <section class="hero">
    <div class="eyebrow">{escape(str(report.get('type', 'web')).upper())} &bull; IMPROVED FRONTEND EXPERIENCE</div>
    <h1>{hero_headline}</h1>
    <p>{hero_sub}</p>
    <div class="hero-actions">
      <a class="btn-primary" href="{safe_url}" target="_blank" rel="noopener noreferrer">{primary_cta} &rarr;</a>
      <a class="btn-secondary" href="#improvements">{secondary_cta}</a>
    </div>
  </section>

  <section id="improvements" style="padding: 0 24px;">
    <div class="ux-diff-panel">
      <div>
        <h2>Automatic UI/UX Upgrades Applied</h2>
        <p style="font-size:13px;color:rgba(255,255,255,0.65);">
          Synthesized directly from {domain}&apos;s semantic DOM while preserving functional intent and active parameter locks.
        </p>
      </div>
      <ul>{improvements_html}</ul>
    </div>
  </section>

  <section class="features-grid">
    {sections_html}
  </section>

  <footer class="site-footer">
    &copy; 2026 {brand} &mdash; Redesigned live by StyleShift UI/UX Adaptation Engine &bull;
    <a href="{safe_url}" target="_blank" rel="noopener noreferrer" style="color:{accent};">View Original ({domain})</a>
  </footer>
</body>
</html>"""


class StyleGenerationService:
    """
    Purpose-matched and prompt-driven aesthetic synthesis respecting parameter locks
    (Chapters IV & VI, Section 6.3.1).
    """

    @staticmethod
    def build_rationale(preset: Dict[str, Any], report: Dict[str, Any], locks: Dict[str, bool]) -> str:
        website_type = report.get("type", "saas")
        brand = report.get("brandName") or report.get("title") or "this website"
        locked_items = [k for k, v in locks.items() if v]
        lock_note = (
            f" Locked parameters ({', '.join(locked_items)}) remain 100% preserved."
            if locked_items
            else ""
        )
        return (
            f"Tailored for {website_type.upper()} platforms like {brand}: "
            f"{preset['tagline']}.{lock_note}"
        )

    @classmethod
    def generate_package(
        cls,
        report: Dict[str, Any],
        preset_id: str,
        locks: Optional[Dict[str, bool]] = None,
        intent: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        preset = dict(get_preset_by_id(preset_id))
        active_locks = {
            "background": False,
            "font": False,
            "logo": True,
            "components": False,
            **(locks or {}),
        }

        if intent and intent.get("accentOverride") and not active_locks["components"]:
            accent = intent["accentOverride"]
            preset["color"] = accent
            preset["buttonGradient"] = f"linear-gradient(135deg, {accent}, {accent}CC)"

        effective_bg = report.get("secondaryColor", "#0F172A") if active_locks["background"] else preset["background"]
        effective_font = report.get("typography", "Inter, sans-serif") if active_locks["font"] else preset["font"]
        effective_card_bg = "rgba(255,255,255,0.06)" if active_locks["background"] else preset["cardBg"]

        website_type = report.get("type", "saas")
        is_best = website_type in preset.get("bestFor", [])
        purpose_match = 4.9 if is_best else 4.4

        tokens = {
            "theme": preset["name"],
            "presetId": preset["id"],
            "targetUrl": report.get("url", "https://example.com"),
            "websiteType": website_type,
            "locks": active_locks,
            "colors": {
                "accent": preset["color"],
                "background": effective_bg,
                "card": effective_card_bg,
                "glow": preset["glowColor"],
            },
            "typography": {
                "fontFamily": effective_font,
                "locked": active_locks["font"],
            },
        }

        css_lines = [
            f"/* StyleShift Generated Transformation: {preset['name']} */",
            f"/* Target Website: {report.get('url', '')} | Type: {website_type} */",
            f"/* Parameter Locks: {active_locks} */",
            ":root {",
            f"  --color-accent: {preset['color']};",
            f"  --color-bg-base: {effective_bg};",
            f"  --color-card-bg: {effective_card_bg};",
            f"  --color-glow: {preset['glowColor']};",
            f"  --font-family-primary: {effective_font};",
            "}",
            "body {",
            f"  background-color: {effective_bg};" if not active_locks["background"] else "  /* Background locked */",
            "  color: #ffffff;",
            f"  font-family: {effective_font};" if not active_locks["font"] else "  /* Typography locked */",
            "  margin: 0;",
            "}",
            ".styleshift-card {",
            f"  background: {effective_card_bg};",
            f"  border: {preset['borderStyle']};",
            "  backdrop-filter: blur(20px);",
            "  border-radius: 24px;",
            "  padding: 2rem;",
            "}",
            ".styleshift-btn-primary {",
            f"  background: {preset['buttonGradient']};" if not active_locks["components"] else "  /* Components locked */",
            "  color: #020617;",
            "  font-weight: 700;",
            "  padding: 0.9rem 2.2rem;",
            "  border-radius: 14px;",
            "  border: none;",
            "}",
        ]
        css = "\n".join(css_lines)

        tailwind_config = f"""/** @type {{import('tailwindcss').Config}} */
module.exports = {{
  theme: {{
    extend: {{
      colors: {{
        'shift-accent': '{preset['color']}',
        'shift-bg': '{effective_bg}',
      }},
    }},
  }},
}};"""

        title_text = report.get("title", "Transformed Website")
        component_code = f"""import React from "react";

export default function TransformedHero() {{
  return (
    <section className="min-h-screen bg-[{effective_bg}] text-white flex items-center justify-center p-8">
      <div className="max-w-4xl text-center">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase border border-[{preset['color']}]/40 text-[{preset['color']}] mb-6">
          AI Transformation: {preset['name']}
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">{title_text}</h1>
        <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          Redesigned with StyleShift while preserving functional integrity and locked design parameters.
        </p>
        <button className="px-10 py-4 bg-[{preset['color']}] text-black font-semibold rounded-2xl">
          Launch Interface
        </button>
      </div>
    </section>
  );
}}"""

        html_preview = build_improved_website_html(
            report, preset, active_locks, effective_bg, effective_card_bg, effective_font
        )

        return {
            "preset": {
                "id": preset["id"],
                "name": preset["name"],
                "color": preset["color"],
                "desc": preset["desc"],
                "purposeMatch": purpose_match,
                "rationale": cls.build_rationale(preset, report, active_locks),
            },
            "locks": active_locks,
            "tokens": tokens,
            "css": css,
            "tailwindConfig": tailwind_config,
            "componentCode": component_code,
            "htmlPreview": html_preview,
        }

    @classmethod
    def generate_all_ranked(
        cls, report: Dict[str, Any], locks: Optional[Dict[str, bool]] = None
    ) -> List[Dict[str, Any]]:
        website_type = report.get("type", "saas")
        active_locks = locks or {"background": False, "font": False, "logo": True, "components": False}
        ranked = []
        for preset in STYLE_PRESETS:
            is_best = website_type in preset.get("bestFor", [])
            ranked.append(
                {
                    "id": preset["id"],
                    "name": preset["name"],
                    "color": preset["color"],
                    "desc": preset["desc"],
                    "purposeMatch": 4.9 if is_best else 4.4,
                    "rationale": cls.build_rationale(preset, report, active_locks),
                }
            )
        ranked.sort(key=lambda x: x["purposeMatch"], reverse=True)
        return ranked


def build_proxy_override_css(
    preset_id: str,
    lock_bg: bool = False,
    lock_font: bool = False,
    lock_logo: bool = True,
    lock_comp: bool = False,
    accent_override: Optional[str] = None,
) -> str:
    """Builds injected CSS for the live proxied iframe while obeying Parameter Locks."""
    preset = dict(get_preset_by_id(preset_id))
    accent = accent_override or preset["color"]
    bg_rule = (
        f"background: {preset['background']} !important; background-image: {preset['heroBg']} !important;"
        if not lock_bg
        else ""
    )
    surface_rule = (
        f"background-color: {preset['cardBg']} !important; backdrop-filter: blur(16px) !important; box-shadow: 0 8px 32px -12px {preset['glowColor']} !important;"
        if not lock_bg
        else ""
    )
    font_rule = f"font-family: {preset['font']};" if not lock_font else ""
    button_rule = (
        f"""
        button, input[type="submit"], input[type="button"], a[class*="btn"], a[class*="button"], [role="button"] {{
          background: {preset['buttonGradient']} !important;
          color: #020617 !important;
          border: {preset['borderStyle']} !important;
          border-radius: 14px !important;
          font-weight: 600 !important;
        }}"""
        if not lock_comp
        else ""
    )
    logo_rule = (
        'img[src*="logo"], img[alt*="logo" i], .logo, [class*="logo"] { filter: none !important; opacity: 1 !important; }'
        if lock_logo
        else ""
    )

    return f"""
    html, body {{
      {bg_rule}
      {"color: #f8fafc !important;" if not lock_bg else ""}
      {font_rule}
      opacity: 1 !important;
      visibility: visible !important;
      transition: all 0.25s ease;
    }}
    pre, code, pre *, code * {{
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }}
    section, article, header, footer, nav, .card, [class*="card"] {{
      {surface_rule}
    }}
    {"h1, h2, h3, h4, h5, h6 { color: #ffffff !important; text-shadow: 0 0 24px " + preset['glowColor'] + " !important; }" if not lock_bg else ""}
    {"p, span, li, td, th, label { color: #e2e8f0 !important; }" if not lock_bg else ""}
    a {{ color: {accent} !important; }}
    {button_rule}
    {logo_rule}
    """
