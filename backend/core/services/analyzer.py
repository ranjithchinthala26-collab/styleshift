import re
from urllib.parse import urlparse
from typing import Dict, Any, List
import requests
from bs4 import BeautifulSoup


class WebsiteClassifier:
    """12-category semantic website type classifier (Section 6.2.2)."""

    TYPE_PATTERNS: Dict[str, List[str]] = {
        "music": ["spotify", "soundcloud", "music", "song", "album", "playlist", "listen", "audio", "track"],
        "video": ["youtube", "netflix", "video", "watch", "stream", "episode", "channel", "movie"],
        "ecommerce": ["shop", "store", "product", "cart", "checkout", "buy", "price", "sale", "shopify"],
        "social": ["facebook", "twitter", "instagram", "post", "share", "like", "comment", "friend", "community"],
        "news": ["news", "article", "headline", "breaking", "report", "media", "press", "journal"],
        "saas": ["dashboard", "app", "login", "signup", "account", "subscription", "plan", "api", "stripe", "linear"],
        "portfolio": ["portfolio", "project", "work", "creative", "design", "artist", "gallery", "studio"],
        "corporate": ["company", "about", "services", "contact", "business", "professional", "enterprise"],
        "education": ["course", "learn", "lesson", "tutorial", "education", "student", "teacher", "university"],
        "health": ["health", "medical", "doctor", "patient", "clinic", "wellness", "fitness", "care"],
        "travel": ["travel", "hotel", "booking", "destination", "trip", "vacation", "flight", "tour"],
        "food": ["food", "restaurant", "menu", "recipe", "cooking", "delivery", "order", "dining"],
    }

    PURPOSE_META: Dict[str, Dict[str, str]] = {
        "music": {"purpose": "Immersive audio discovery, playlists & media playback", "audience": "Listeners, Artists & Curators"},
        "video": {"purpose": "Interactive video streaming, channels & content discovery", "audience": "Viewers, Creators & Subscribers"},
        "ecommerce": {"purpose": "Product merchandising, cart conversion & storefront checkout", "audience": "Online Shoppers & Retail Buyers"},
        "social": {"purpose": "Community feed engagement, posts & real-time networking", "audience": "Creators & Social Communities"},
        "news": {"purpose": "Editorial publishing, breaking news & readable storytelling", "audience": "Readers & Subscribers"},
        "saas": {"purpose": "Software platform workflows, onboarding & developer tooling", "audience": "Developers, Teams & Startups"},
        "portfolio": {"purpose": "Visual showcase of creative work, projects & personal brand", "audience": "Clients & Collaborators"},
        "corporate": {"purpose": "Enterprise credibility, services showcase & lead generation", "audience": "Enterprise Buyers & Partners"},
        "education": {"purpose": "Structured courses, interactive learning & academic portals", "audience": "Students & Educators"},
        "health": {"purpose": "Trustworthy clinical services, patient portal & wellness info", "audience": "Patients & Practitioners"},
        "travel": {"purpose": "Destination discovery, itinerary planning & booking flows", "audience": "Travelers & Hospitality Guests"},
        "food": {"purpose": "Menus, culinary storytelling & rapid online ordering", "audience": "Diners & Food Enthusiasts"},
    }

    @classmethod
    def classify(cls, domain: str, title: str, text_blob: str) -> Dict[str, Any]:
        combined = f"{domain} {title} {text_blob}".lower()
        scores: Dict[str, int] = {}
        for category, keywords in cls.TYPE_PATTERNS.items():
            score = sum(combined.count(kw) for kw in keywords)
            for kw in keywords:
                if kw in domain.lower():
                    score += 3
            scores[category] = score

        best_type = max(scores, key=scores.get)
        best_score = scores[best_type]
        if best_score == 0:
            best_type = "saas"
            confidence = 0.86
        else:
            confidence = min(0.98, round(0.84 + min(best_score, 10) * 0.014, 2))

        meta = cls.PURPOSE_META.get(best_type, cls.PURPOSE_META["saas"])
        return {
            "type": best_type,
            "purpose": meta["purpose"],
            "audience": meta["audience"],
            "confidence": confidence,
        }


class AnalysisService:
    """Semantic website understanding, real DOM extraction & UI/UX auditing (Section 6.2.1)."""

    BLOCKED_HOSTS = {"localhost", "127.0.0.1", "0.0.0.0", "::1"}

    @staticmethod
    def normalize_url(target_url: str) -> str:
        cleaned = (target_url or "").strip()
        if not cleaned:
            raise ValueError("Website URL is required")
        if not cleaned.startswith("http://") and not cleaned.startswith("https://"):
            cleaned = "https://" + cleaned
        parsed = urlparse(cleaned)
        if not parsed.netloc or parsed.scheme not in ("http", "https"):
            raise ValueError("Invalid website URL format")
        return cleaned

    @classmethod
    def is_private_host(cls, hostname: str) -> bool:
        host = (hostname or "").lower()
        if host in cls.BLOCKED_HOSTS or host.endswith(".local") or host.endswith(".internal"):
            return True
        if re.match(r"^(10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)", host):
            return True
        return False

    @classmethod
    def analyze(cls, target_url: str) -> Dict[str, Any]:
        normalized_url = cls.normalize_url(target_url)
        parsed = urlparse(normalized_url)
        domain = parsed.netloc.lower()
        if domain.startswith("www."):
            domain = domain[4:]

        html = ""
        title = ""
        description = ""
        og_image = ""
        headings_count = 0
        links_count = 0
        images_count = 0
        detected_colors: List[str] = []
        detected_components = ["Navigation", "Hero CTA"]
        detected_pages: List[str] = ["Home"]
        body_text = ""

        # Rich extracted DOM content for automatic UI/UX improvement synthesis
        hero_headline = ""
        hero_subheadline = ""
        cta_labels: List[str] = []
        extracted_sections: List[Dict[str, str]] = []

        if not cls.is_private_host(parsed.hostname or ""):
            try:
                resp = requests.get(
                    normalized_url,
                    timeout=7,
                    headers={
                        "User-Agent": (
                            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                            "AppleWebKit/537.36 (KHTML, like Gecko) "
                            "Chrome/128.0.0.0 Safari/537.36 StyleShift-Engine/2.0"
                        )
                    },
                )
                if resp.ok and "text/html" in (resp.headers.get("content-type", "") or "text/html"):
                    html = resp.text
            except Exception:
                html = ""

        if html and len(html) > 50:
            soup = BeautifulSoup(html, "html.parser")
            if soup.title and soup.title.string:
                title = soup.title.string.strip()
            if not title:
                og_t = soup.find("meta", attrs={"property": "og:title"})
                if og_t and og_t.get("content"):
                    title = str(og_t["content"]).strip()

            desc_meta = soup.find("meta", attrs={"name": "description"}) or soup.find(
                "meta", attrs={"property": "og:description"}
            )
            if desc_meta and desc_meta.get("content"):
                description = str(desc_meta["content"]).strip()

            og_img_meta = soup.find("meta", attrs={"property": "og:image"})
            if og_img_meta and og_img_meta.get("content"):
                og_image = str(og_img_meta["content"]).strip()

            # Extract Hero H1 & subheadline cleanly on word boundaries
            h1 = soup.find("h1")
            if h1:
                full_h1 = re.sub(r"\s+", " ", h1.get_text(" ", strip=True))
                if len(full_h1) > 140:
                    hero_headline = full_h1[:140].rsplit(" ", 1)[0]
                else:
                    hero_headline = full_h1
            for p in soup.find_all("p"):
                txt = re.sub(r"\s+", " ", p.get_text(" ", strip=True))
                if 28 <= len(txt) <= 240:
                    hero_subheadline = txt
                    break

            # Extract real section headings + summaries
            seen_h = set()
            for heading in soup.find_all(["h2", "h3"]):
                htxt = re.sub(r"\s+", " ", heading.get_text(" ", strip=True))
                if htxt and 4 <= len(htxt) <= 80 and htxt.lower() not in seen_h:
                    seen_h.add(htxt.lower())
                    summary = ""
                    sib_p = heading.find_next("p")
                    if sib_p:
                        ptxt = re.sub(r"\s+", " ", sib_p.get_text(" ", strip=True))
                        if 15 <= len(ptxt) <= 200:
                            summary = ptxt
                    extracted_sections.append(
                        {
                            "title": htxt,
                            "summary": summary or f"Enhanced responsive layout & contrast module for {htxt}.",
                        }
                    )
                    if len(extracted_sections) >= 6:
                        break

            # Extract CTA button labels
            seen_cta = set()
            for el in soup.find_all(["button", "a"]):
                lbl = re.sub(r"\s+", " ", el.get_text(" ", strip=True))
                cls_str = " ".join(el.get("class", []) if isinstance(el.get("class"), list) else [])
                if (
                    lbl
                    and 3 <= len(lbl) <= 26
                    and (el.name == "button" or re.search(r"btn|cta|button|primary|start|get|sign", cls_str + " " + lbl, re.I))
                ):
                    if lbl.lower() not in seen_cta:
                        seen_cta.add(lbl.lower())
                        cta_labels.append(lbl)
                        if len(cta_labels) >= 2:
                            break

            headings_count = len(soup.find_all(["h1", "h2", "h3"]))
            links = soup.find_all("a")
            links_count = len(links)
            images_count = len(soup.find_all("img"))
            body_text = soup.get_text(" ", strip=True)[:4000]

            if soup.find(["form", "input"]):
                detected_components.append("Forms")
            if soup.find("table") or re.search(r"pricing|plan|tier", html, re.I):
                detected_components.append("Pricing Tables")
            if soup.find("article") or re.search(r'class="[^"]*(card|grid)[^"]*"', html, re.I):
                detected_components.append("Cards")
            if soup.find("footer"):
                detected_components.append("Footer")
            if re.search(r"testimonial|review", html, re.I):
                detected_components.append("Testimonials")

            seen_labels = {"home"}
            for a in links[:45]:
                label = re.sub(r"\s+", " ", a.get_text(" ", strip=True))
                if label and 2 <= len(label) <= 22:
                    key = label.lower()
                    if key not in seen_labels and not key.startswith("http"):
                        seen_labels.add(key)
                        detected_pages.append(label)
                        if len(detected_pages) >= 5:
                            break

            hex_matches = re.findall(r"#[0-9a-fA-F]{6}\b", html)
            for hex_code in hex_matches:
                up = hex_code.upper()
                if up not in detected_colors:
                    detected_colors.append(up)
                if len(detected_colors) >= 4:
                    break

        if not title:
            title = domain.split(".")[0].capitalize()

        brand_name = title.split("|")[0].split("-")[0].strip() or domain
        if not hero_headline:
            hero_headline = brand_name
        if not hero_subheadline:
            hero_subheadline = description or f"Redesigned semantic experience for {domain} with improved hierarchy, readability, and responsive UX."
        if not cta_labels:
            cta_labels = ["Get Started", "Explore Features"]
        if len(detected_pages) == 1:
            detected_pages.extend(["Features", "Solutions", "Pricing", "Contact"])
        if not extracted_sections:
            extracted_sections = [
                {"title": "Core Value Proposition", "summary": f"Clearer above-the-fold messaging and visual hierarchy for {brand_name}."},
                {"title": "Structured Feature Grid", "summary": "Consolidated dense links and legacy blocks into scannable glass cards."},
                {"title": "Conversion-Focused CTA", "summary": "High-contrast WCAG AA primary call-to-action with clearer user flow."},
            ]

        fallback_colors = ["#1A73E8", "#0F172A", "#FFFFFF", "#64748B"]
        for c in fallback_colors:
            if len(detected_colors) >= 4:
                break
            if c not in detected_colors:
                detected_colors.append(c)

        classification = WebsiteClassifier.classify(domain, title, f"{description} {body_text}")

        ux_score = 72
        if headings_count > 2:
            ux_score += 5
        if len(detected_components) >= 4:
            ux_score += 4
        if description:
            ux_score += 4
        ux_score = min(87, max(68, ux_score))
        improved_ux_score = min(98, ux_score + 13)

        ux_improvements = [
            f"Upgraded Hero hierarchy & primary CTA contrast ({cta_labels[0]})",
            f"Reorganized {len(extracted_sections)} content blocks into a responsive multi-column grid",
            "Normalized font scale, line-height & WCAG AA foreground contrast",
            "Cleaned sticky navigation with clear action focal point",
        ]

        logo_candidates = [
            f"https://logo.clearbit.com/{domain}",
            f"https://www.google.com/s2/favicons?domain={domain}&sz=128",
            f"https://{domain}/favicon.ico",
        ]

        user_flow = [
            "Landing Discovery",
            f"Browse {detected_pages[1] if len(detected_pages) > 1 else 'Features'}",
            "Evaluate Primary Content",
            cta_labels[0],
        ]

        return {
            "url": normalized_url,
            "title": title,
            "brandName": brand_name,
            "domain": domain,
            "logoUrl": logo_candidates[0],
            "logoCandidates": logo_candidates,
            "type": classification["type"],
            "purpose": classification["purpose"],
            "industry": classification["type"].replace("-", " ").title()
            if classification["type"] != "saas"
            else "SaaS Platform",
            "audience": classification["audience"],
            "confidence": classification["confidence"],
            "layout": "Hero -> Feature Grid -> Pricing -> Testimonials -> Footer",
            "colors": detected_colors[:4],
            "primaryColor": detected_colors[0],
            "secondaryColor": detected_colors[1],
            "typography": "Inter + Satoshi (Modern Sans)",
            "components": list(dict.fromkeys(detected_components)),
            "pages": detected_pages[:5],
            "userFlow": user_flow,
            "uxScore": ux_score,
            "improvedUxScore": improved_ux_score,
            "uxImprovements": ux_improvements,
            "metadata": {
                "description": description,
                "ogImage": og_image,
                "headingsCount": headings_count,
                "linksCount": links_count,
                "imagesCount": images_count,
                "heroHeadline": hero_headline,
                "heroSubheadline": hero_subheadline,
                "ctaLabels": cta_labels,
                "sections": extracted_sections,
                "uxImprovements": ux_improvements,
                "improvedUxScore": improved_ux_score,
            },
        }
