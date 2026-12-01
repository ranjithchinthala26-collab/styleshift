from typing import Dict, Any, List


class PromptInterpreter:
    """
    Rule + heuristic design intent interpreter for natural language styling prompts
    (Chapter VI, Section 6.3.2).
    """

    MOOD_KEYWORDS = [
        "professional",
        "playful",
        "modern",
        "classic",
        "elegant",
        "bold",
        "minimal",
        "futuristic",
        "cyberpunk",
        "neon",
        "luxury",
        "glassmorphic",
        "clean",
        "trustworthy",
        "vibrant",
    ]

    COLOR_KEYWORDS = [
        "dark",
        "light",
        "cyan",
        "violet",
        "purple",
        "emerald",
        "green",
        "pink",
        "blue",
        "monochrome",
        "chrome",
        "gold",
        "neon",
    ]

    LAYOUT_KEYWORDS = ["minimal", "dense", "spacious", "grid", "cards", "centered", "compact"]
    TYPOGRAPHY_KEYWORDS = ["serif", "sans-serif", "monospace", "elegant", "bold", "geometric"]
    ELEMENT_KEYWORDS = ["cards", "buttons", "navigation", "hero", "forms", "footer", "tables"]

    COLOR_HEX_MAP = {
        "cyan": "#22D3EE",
        "blue": "#38BDF8",
        "violet": "#A78BFA",
        "purple": "#C084FC",
        "emerald": "#34D399",
        "green": "#10B981",
        "pink": "#F472B6",
        "gold": "#FBBF24",
        "monochrome": "#FFFFFF",
        "chrome": "#E2E8F0",
        "neon": "#22D3EE",
    }

    PRESET_HINTS = {
        "cyberpunk": "cyber-neon",
        "neon": "cyber-neon",
        "vaporwave": "cyber-neon",
        "glass": "glassmorphism",
        "frosted": "glassmorphism",
        "blur": "glassmorphism",
        "minimal": "apple-minimal",
        "apple": "apple-minimal",
        "luxury": "apple-minimal",
        "clean": "apple-minimal",
        "quantum": "quantum",
        "cosmic": "quantum",
        "gradient": "quantum",
        "holographic": "holographic",
        "spatial": "holographic",
        "metal": "liquid-metal",
        "chrome": "liquid-metal",
        "pink": "liquid-metal",
    }

    @classmethod
    def interpret(cls, prompt: str) -> Dict[str, Any]:
        text = (prompt or "").strip()
        lower = text.lower()

        moods = [k for k in cls.MOOD_KEYWORDS if k in lower]
        colors = [k for k in cls.COLOR_KEYWORDS if k in lower]
        layouts = [k for k in cls.LAYOUT_KEYWORDS if k in lower]
        typography = [k for k in cls.TYPOGRAPHY_KEYWORDS if k in lower]
        elements = [k for k in cls.ELEMENT_KEYWORDS if k in lower]

        constraints: List[str] = []
        suggested_locks: Dict[str, bool] = {}

        if re_match_any(lower, ["keep logo", "preserve logo", "lock logo", "don't change logo"]):
            constraints.append("preserve_logo")
            suggested_locks["logo"] = True
        if re_match_any(lower, ["keep font", "preserve font", "same typography", "serif font"]):
            constraints.append("preserve_typography" if "keep" in lower or "preserve" in lower else "prefer_serif")
            if "keep" in lower or "preserve" in lower:
                suggested_locks["font"] = True
        if re_match_any(lower, ["keep background", "preserve background"]):
            constraints.append("preserve_background")
            suggested_locks["background"] = True
        if re_match_any(lower, ["accessible", "contrast", "trustworthy", "readable"]):
            constraints.append("high_contrast_accessibility")

        recommended_preset = "cyber-neon"
        for keyword, preset_id in cls.PRESET_HINTS.items():
            if keyword in lower:
                recommended_preset = preset_id
                break

        accent_override = None
        for c in colors:
            if c in cls.COLOR_HEX_MAP:
                accent_override = cls.COLOR_HEX_MAP[c]
                break

        signal_count = len(moods) + len(colors) + len(layouts) + len(typography) + len(elements)
        confidence = round(min(0.97, 0.72 + min(signal_count, 5) * 0.05), 2) if text else 0.5

        return {
            "prompt": text,
            "mood": moods or ["modern", "futuristic"],
            "colors": colors or ["cyan", "dark"],
            "layout": layouts or ["spacious", "grid"],
            "typography": typography or ["sans-serif"],
            "elements": elements or ["cards", "buttons", "navigation"],
            "constraints": constraints,
            "recommendedPreset": recommended_preset,
            "accentOverride": accent_override,
            "suggestedLocks": suggested_locks,
            "confidence": confidence,
        }


def re_match_any(text: str, phrases: List[str]) -> bool:
    return any(p in text for p in phrases)
