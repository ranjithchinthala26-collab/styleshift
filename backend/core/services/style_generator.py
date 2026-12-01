from typing import Dict, Any, List, Optional


STYLE_PRESETS: List[Dict[str, Any]] = [
    {
        "id": "cyber-neon",
        "name": "Cyber Neon",
        "color": "#22D3EE",
        "desc": "Vaporwave + electric glow",
        "tagline": "High-contrast cybernetic aesthetic with saturated neon lines and dark grids",
        "font": "Space Grotesk, JetBrains Mono, sans-serif",
        "background": "#030712",
        "cardBg": "rgba(15, 23, 42, 0.78)",
        "borderStyle": "1px solid rgba(34, 211, 238, 0.45)",
        "glowColor": "rgba(34, 211, 238, 0.5)",
        "heroBg": "radial-gradient(ellipse at 50% 0%, rgba(34, 211, 238, 0.16) 0%, #030712 72%)",
        "buttonGradient": "linear-gradient(135deg, #22D3EE, #06B6D4)",
        "bestFor": ["music", "video", "saas", "portfolio"],
    },
    {
        "id": "glassmorphism",
        "name": "Glassmorphism Pro",
        "color": "#A78BFA",
        "desc": "Frosted depth & blur",
        "tagline": "Translucent layers, multi-depth backdrop blur, and soft specular highlights",
        "font": "Inter, system-ui, sans-serif",
        "background": "#080614",
        "cardBg": "rgba(255, 255, 255, 0.05)",
        "borderStyle": "1px solid rgba(255, 255, 255, 0.15)",
        "glowColor": "rgba(167, 139, 250, 0.4)",
        "heroBg": "radial-gradient(circle at 50% 20%, rgba(167, 139, 250, 0.2) 0%, #080614 70%)",
        "buttonGradient": "linear-gradient(135deg, #A78BFA, #8B5CF6)",
        "bestFor": ["saas", "ecommerce", "social", "travel"],
    },
    {
        "id": "apple-minimal",
        "name": "Apple Minimal",
        "color": "#FFFFFF",
        "desc": "Clean luxury whitespace",
        "tagline": "Precision typographic hierarchy, micro-interactions, and crisp clarity",
        "font": "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        "background": "#050507",
        "cardBg": "#121216",
        "borderStyle": "1px solid rgba(255, 255, 255, 0.14)",
        "glowColor": "rgba(255, 255, 255, 0.2)",
        "heroBg": "radial-gradient(circle at 50% 10%, rgba(255, 255, 255, 0.08) 0%, #050507 65%)",
        "buttonGradient": "linear-gradient(180deg, #FFFFFF, #E5E5E5)",
        "bestFor": ["corporate", "education", "health", "news", "ecommerce"],
    },
    {
        "id": "quantum",
        "name": "Quantum Gradient",
        "color": "#C084FC",
        "desc": "Holographic energy fields",
        "tagline": "Dynamic mesh gradients, shifting spectral waves, and cosmic lighting",
        "font": "Outfit, Plus Jakarta Sans, sans-serif",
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
        "font": "Syne, Inter, sans-serif",
        "background": "#030A14",
        "cardBg": "rgba(10, 31, 56, 0.72)",
        "borderStyle": "1px solid rgba(103, 232, 249, 0.35)",
        "glowColor": "rgba(103, 232, 249, 0.4)",
        "heroBg": "radial-gradient(ellipse at 50% 30%, rgba(103, 232, 249, 0.16) 0%, #030A14 80%)",
        "buttonGradient": "linear-gradient(135deg, #67E8F9, #0891B2)",
        "bestFor": ["travel", "education", "music", "portfolio"],
    },
    {
        "id": "liquid-metal",
        "name": "Liquid Metal",
        "color": "#F472B6",
        "desc": "Chrome liquid reflections",
        "tagline": "Molten chrome highlights, metallic sheen textures, and vibrant contrast",
        "font": "Cabinet Grotesk, Satoshi, sans-serif",
        "background": "#0D040A",
        "cardBg": "rgba(35, 12, 26, 0.85)",
        "borderStyle": "1px solid rgba(244, 114, 182, 0.35)",
        "glowColor": "rgba(244, 114, 182, 0.42)",
        "heroBg": "radial-gradient(ellipse at 50% 20%, rgba(244, 114, 182, 0.18) 0%, #0D040A 75%)",
        "buttonGradient": "linear-gradient(135deg, #F472B6, #DB2777)",
        "bestFor": ["food", "music", "portfolio", "ecommerce"],
    },
]


def get_preset_by_id(preset_id: str) -> Dict[str, Any]:
    for p in STYLE_PRESETS:
        if p["id"] == preset_id:
            return p
    return STYLE_PRESETS[0]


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

        # Apply prompt accent color override if provided and not locked
        if intent and intent.get("accentOverride") and not active_locks["components"]:
            accent = intent["accentOverride"]
            preset["color"] = accent
            preset["buttonGradient"] = f"linear-gradient(135deg, {accent}, {accent}CC)"

        # Parameter Lock enforcement (Section 4.3.2 & 8.2.1 100% preservation)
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
            "",
            "body {",
            f"  background-color: {effective_bg};" if not active_locks["background"] else "  /* Background locked: preserved original */",
            "  color: #ffffff;",
            f"  font-family: {effective_font};" if not active_locks["font"] else "  /* Typography locked: preserved original */",
            "  margin: 0;",
            "}",
            "",
            ".styleshift-card {",
            f"  background: {effective_card_bg};",
            f"  border: {preset['borderStyle']};",
            "  backdrop-filter: blur(20px);",
            "  border-radius: 24px;",
            "  padding: 2rem;",
            "}",
            "",
            ".styleshift-btn-primary {",
            f"  background: {preset['buttonGradient']};" if not active_locks["components"] else "  /* Component styling locked */",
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
        layout_text = report.get("layout", "Hero -> Features -> Footer")
        ux_score = report.get("uxScore", 87)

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

        html_preview = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title_text} - {preset['name']} Redesign</title>
  <link rel="stylesheet" href="styles.css">
  <style>
    body {{
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
      padding: 1.5rem;
      box-sizing: border-box;
      background: {effective_bg};
      background-image: {preset['heroBg'] if not active_locks['background'] else 'none'};
      color: #ffffff;
      font-family: {effective_font};
    }}
    .badge {{
      display: inline-block;
      padding: 6px 14px;
      border-radius: 9999px;
      font-size: 11px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: {preset['color']};
      border: 1px solid {preset['color']}66;
      margin-bottom: 16px;
    }}
    h1 {{ font-size: clamp(1.75rem, 4vw, 2.75rem); letter-spacing: -1px; margin: 0 0 10px; }}
    p {{ color: rgba(255,255,255,0.75); font-size: 0.95rem; margin: 0 0 18px; }}
  </style>
</head>
<body>
  <div style="max-width:720px;">
    <div class="badge">Forged with {preset['name']} &bull; Match {purpose_match}/5</div>
    <h1>{title_text}</h1>
    <p>Target: {report.get('url', '')} &bull; Type: {website_type.upper()} &bull; UX Score: {ux_score}</p>
    <div class="styleshift-card" style="padding:1.25rem;">
      <div style="font-size:12px;color:{preset['color']};margin-bottom:6px;text-transform:uppercase;">Architecture</div>
      <div style="font-size:13px;color:rgba(255,255,255,0.8);margin-bottom:14px;">{layout_text}</div>
      <button class="styleshift-btn-primary">Launch Interface</button>
    </div>
  </div>
</body>
</html>"""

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
    /* StyleShift Live Injection ({preset['name']}) */
    html, body {{
      {bg_rule}
      {"color: #f8fafc !important;" if not lock_bg else ""}
      {font_rule}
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
