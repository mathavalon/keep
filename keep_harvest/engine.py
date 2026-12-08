#!/usr/bin/env python3
"""Generic Keep Harvest engine.

Pulls the same signals used for Adfert/Intrivia handoff, but for any brand:
- WordPress REST (when available) or HTML fallback
- Page vitals (TTFB, size, images)
- On-page crawl metrics per article
- Market autocomplete seeds
- Radar pack shaped for the Keep SPA
"""
from __future__ import annotations

import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from datetime import datetime, timezone
from html import unescape
from typing import Any

USER_AGENT = "Mozilla/5.0 (compatible; KeepHarvest/1.0; +https://keep.avalonx.co)"
HEADERS = {"User-Agent": USER_AGENT, "Accept": "application/json,text/html,*/*"}

PRODUCT_HINTS = (
    "solucoes",
    "soluções",
    "solutions",
    "produto",
    "product",
    "pricing",
    "preco",
    "preço",
    "contato",
    "contact",
    "demo",
    "trial",
    "buy",
    "comprar",
    "fale-conosco",
    "nossas-solucoes",
    "get-started",
    "signup",
    "sign-up",
    "planos",
    "pricing",
)

PILLAR_ICONS = {
    "produto": "spark",
    "product": "spark",
    "oferta": "spark",
    "conteúdo": "file",
    "content": "file",
    "autoridade": "layers",
    "authority": "layers",
    "decisão": "pulse",
    "compra": "pulse",
    "brand": "radar",
    "marca": "radar",
    "seo": "pulse",
    "geo": "globe",
    "blog": "file",
    "default": "radar",
}

MARKET_AUTOCOMPLETE = {
    "pt": ("pt-BR", "BR"),
    "pt-br": ("pt-BR", "BR"),
    "pt-pt": ("pt-PT", "PT"),
    "en": ("en", "US"),
    "en-us": ("en", "US"),
    "en-gb": ("en-GB", "GB"),
    "de": ("de", "DE"),
    "nl": ("nl", "NL"),
    "fr": ("fr", "FR"),
    "es": ("es", "ES"),
    "it": ("it", "IT"),
}


def _now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def normalize_domain(raw: str) -> str:
    value = (raw or "").strip().lower()
    value = re.sub(r"^https?://", "", value)
    value = value.split("/")[0].split("?")[0].strip(".")
    if value.startswith("www."):
        value = value[4:]
    return value


def absolute_url(domain: str, path: str = "/") -> str:
    domain = normalize_domain(domain)
    path = path if path.startswith("/") else f"/{path}"
    return f"https://{domain}{path}"


def fetch_bytes(url: str, timeout: int = 18) -> tuple[int, bytes, dict[str, str]]:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.status, resp.read(), {k.lower(): v for k, v in dict(resp.info()).items()}


def fetch_json(url: str, timeout: int = 18) -> Any:
    status, body, _ = fetch_bytes(url, timeout=timeout)
    if status >= 400:
        raise urllib.error.HTTPError(url, status, "bad status", hdrs=None, fp=None)
    return json.loads(body.decode("utf-8", errors="ignore"))


def fetch_text(url: str, timeout: int = 18) -> tuple[int, str, dict[str, str]]:
    status, body, headers = fetch_bytes(url, timeout=timeout)
    return status, body.decode("utf-8", errors="ignore"), headers


def strip_html(html: str) -> str:
    text = re.sub(r"(?is)<script[^>]*>.*?</script>", " ", html or "")
    text = re.sub(r"(?is)<style[^>]*>.*?</style>", " ", text)
    text = re.sub(r"<[^>]+>", " ", text)
    text = unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def measure_vitals(url: str) -> dict[str, Any]:
    t0 = time.time()
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=18) as resp:
        first_byte = time.time() - t0
        body = resp.read()
        total = time.time() - t0
        status = resp.status
        headers = {k.lower(): v for k, v in dict(resp.info()).items()}
    html = body.decode("utf-8", errors="ignore")
    imgs = re.findall(r"<img\s+[^>]*>", html, re.I)
    imgs_no_alt = sum(1 for img in imgs if not re.search(r'alt=["\'][^"\']+["\']', img, re.I))
    return {
        "url": url,
        "status_code": status,
        "ttfb_ms": round(first_byte * 1000),
        "total_load_ms": round(total * 1000),
        "html_size_kb": round(len(body) / 1024, 1),
        "cf_cache": headers.get("cf-cache-status", "DYNAMIC"),
        "total_images": len(imgs),
        "images_missing_alt": imgs_no_alt,
        "scripts_count": len(re.findall(r"<script", html, re.I)),
        "stylesheets_count": len(re.findall(r"<link[^>]*rel=[\"']stylesheet[\"']", html, re.I)),
    }


def detect_wp(domain: str) -> dict[str, Any]:
    base = absolute_url(domain, "/")
    candidates = [
        absolute_url(domain, "/wp-json/"),
        absolute_url(domain, "/index.php?rest_route=/"),
        absolute_url(domain, "/wp-json/wp/v2/posts?per_page=1"),
    ]
    for url in candidates:
        try:
            status, body, _ = fetch_bytes(url, timeout=12)
            text = body.decode("utf-8", errors="ignore")
            if status < 400 and ("wp/v2" in text or "namespaces" in text or text.strip().startswith("[")):
                root = absolute_url(domain, "/wp-json")
                if "rest_route" in url:
                    root = absolute_url(domain, "/index.php?rest_route=/")
                return {"available": True, "root": root.rstrip("/"), "probe": url}
        except Exception:
            continue
    # Soft probe via HTML generator meta
    try:
        _, html, _ = fetch_text(base, timeout=12)
        if re.search(r"wordpress|wp-content|wp-includes", html, re.I):
            return {"available": False, "hint": "wordpress-html", "root": None, "probe": base}
    except Exception:
        pass
    return {"available": False, "root": None, "probe": None}


def wp_posts_url(root: str, page: int = 1, per_page: int = 50) -> str:
    if "rest_route" in root:
        return f"{root}/wp/v2/posts&per_page={per_page}&page={page}&_embed=1"
    return f"{root}/wp/v2/posts?per_page={per_page}&page={page}&_embed=1"


def fetch_wp_posts(domain: str, root: str, limit: int = 100) -> list[dict[str, Any]]:
    posts: list[dict[str, Any]] = []
    page = 1
    while len(posts) < limit and page <= 4:
        try:
            batch = fetch_json(wp_posts_url(root, page=page, per_page=min(50, limit - len(posts))))
        except Exception:
            break
        if not isinstance(batch, list) or not batch:
            break
        for item in batch:
            title = unescape(strip_html(item.get("title", {}).get("rendered", "") or ""))
            html = item.get("content", {}).get("rendered", "") or ""
            excerpt = unescape(strip_html(item.get("excerpt", {}).get("rendered", "") or ""))
            link = item.get("link") or absolute_url(domain, f"/{item.get('slug') or ''}")
            lang = "pt"
            class_list = item.get("class_list") or []
            for c in class_list:
                if isinstance(c, str) and c.startswith("lang-"):
                    lang = c.replace("lang-", "")
            posts.append(
                {
                    "id": item.get("id"),
                    "title": title,
                    "slug": item.get("slug") or "",
                    "url": link,
                    "date": (item.get("date") or "")[:10],
                    "lang": lang,
                    "excerpt": excerpt[:280],
                    "html": html,
                    "categories": [],
                }
            )
        if len(batch) < 20:
            break
        page += 1
    return posts[:limit]


def fetch_html_article_candidates(domain: str, limit: int = 24) -> list[dict[str, Any]]:
    paths = ["/", "/blog", "/blog/", "/artigos", "/artigos/", "/insights", "/insights/", "/news", "/news/", "/magazine"]
    seen: set[str] = set()
    found: list[dict[str, Any]] = []
    link_re = re.compile(r'href=["\']([^"\'#]+)["\']', re.I)

    for path in paths:
        url = absolute_url(domain, path)
        try:
            status, html, _ = fetch_text(url, timeout=12)
        except Exception:
            continue
        if status >= 400 or not html:
            continue
        for href in link_re.findall(html):
            full = urllib.parse.urljoin(url, href)
            host = urllib.parse.urlparse(full).netloc.lower().replace("www.", "")
            if host != normalize_domain(domain):
                continue
            path_only = urllib.parse.urlparse(full).path.lower()
            if path_only in seen or path_only in ("/", ""):
                continue
            if not re.search(r"/(blog|artigos|insights|news|posts|magazine|article)/", path_only):
                # keep deep pages with slug-looking paths
                if path_only.count("/") < 2 or len(path_only) < 8:
                    continue
            seen.add(path_only)
            found.append({"url": full, "path": path_only})
            if len(found) >= limit:
                break
        if len(found) >= limit:
            break

    articles: list[dict[str, Any]] = []
    for i, item in enumerate(found[:limit]):
        try:
            status, html, _ = fetch_text(item["url"], timeout=12)
        except Exception:
            continue
        if status >= 400:
            continue
        title_m = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.I | re.S) or re.search(
            r"<title[^>]*>(.*?)</title>", html, re.I | re.S
        )
        title = unescape(strip_html(title_m.group(1) if title_m else item["path"]))
        articles.append(
            {
                "id": i + 1,
                "title": title[:180] or item["path"],
                "slug": item["path"].strip("/").split("/")[-1],
                "url": item["url"],
                "date": "",
                "lang": "und",
                "excerpt": strip_html(html)[:220],
                "html": html,
                "categories": [],
            }
        )
    return articles


def analyze_article(article: dict[str, Any], domain: str) -> dict[str, Any]:
    html = article.get("html") or ""
    text = strip_html(html)
    words = [w for w in text.split() if w.strip()]
    h2s = re.findall(r"<h2[^>]*>(.*?)</h2>", html, re.I | re.S)
    h3s = re.findall(r"<h3[^>]*>(.*?)</h3>", html, re.I | re.S)
    links = re.findall(r'href=["\']([^"\']+)["\']', html, re.I)
    internal = [l for l in links if domain in l or l.startswith("/")]
    product_links = [l for l in internal if any(h in l.lower() for h in PRODUCT_HINTS)]
    imgs = re.findall(r"<img\s+[^>]*>", html, re.I)
    imgs_no_alt = sum(1 for img in imgs if not re.search(r'alt=["\'][^"\']+["\']', img, re.I))

    blob = f"{article.get('title','')} {article.get('excerpt','')} {text[:900]}".lower()
    if any(h in blob for h in PRODUCT_HINTS) or product_links:
        intent = "Fundo / Produto"
    elif any(k in blob for k in ("como", "how to", "guia", "guide", "melhor", "best", "vs", "compar")):
        intent = "Meio / Intenção"
    else:
        intent = "Topo / Visitas"

    score = 50
    if len(words) >= 500:
        score += 15
    elif len(words) >= 300:
        score += 10
    if len(h2s) >= 2:
        score += 10
    if internal:
        score += 8
    if product_links:
        score += 7
    if imgs_no_alt == 0:
        score += 5

    pillar = guess_pillar(article.get("title") or "", article.get("excerpt") or "", text[:500])
    return {
        "id": article.get("id"),
        "title": article.get("title") or "Sem título",
        "slug": article.get("slug") or "",
        "url": article.get("url") or "",
        "date": article.get("date") or "",
        "lang": article.get("lang") or "und",
        "excerpt": article.get("excerpt") or "",
        "primary_theme": pillar,
        "seo_anomalies": (
            ["Sem link interno comercial (órfão de conversão)"]
            if not product_links and (article.get("lang") or "").startswith(("pt", "en", "und"))
            else []
        ),
        "crawl_metrics": {
            "word_count": len(words),
            "h2_count": len(h2s),
            "h3_count": len(h3s),
            "internal_links": len(internal),
            "product_links": len(product_links),
            "images_count": len(imgs),
            "images_missing_alt": imgs_no_alt,
            "title_len": len(article.get("title") or ""),
            "onpage_score": max(15, min(95, score)),
            "intent": intent,
        },
    }


def guess_pillar(title: str, excerpt: str, body: str) -> str:
    blob = f"{title} {excerpt} {body}".lower()
    rules = [
        (("preço", "pricing", "plano", "plan", "comprar", "buy", "vs ", "alternativa"), "Decisão de compra"),
        (("produto", "product", "feature", "recurso", "integra"), "Produto e oferta"),
        (("como", "how to", "guia", "tutorial", "passo"), "Conteúdo prático"),
        (("seo", "schema", "geo", "citação", "ia ", "ai "), "GEO e descoberta"),
        (("marca", "brand", "voz", "tom", "identidade"), "Presença da marca"),
    ]
    for keys, label in rules:
        if any(k in blob for k in keys):
            return label
    return "Autoridade editorial"


def market_from_langs(langs: str | None) -> tuple[str, str]:
    raw = (langs or "pt-BR").split("·")[0].split(",")[0].strip().lower()
    raw = raw.replace(" ", "")
    return MARKET_AUTOCOMPLETE.get(raw, MARKET_AUTOCOMPLETE.get(raw.split("-")[0], ("en", "US")))


def default_seeds(name: str, domain: str, langs: str | None) -> list[dict[str, str]]:
    brand = name or domain.split(".")[0]
    hl, _ = market_from_langs(langs)
    if hl.startswith("pt"):
        return [
            {"seed": f"o que é {brand}", "pillar": "Presença da marca", "intent": "Topo / Visitas"},
            {"seed": f"{brand} vale a pena", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
            {"seed": f"alternativas a {brand}", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
            {"seed": f"como usar {brand}", "pillar": "Conteúdo prático", "intent": "Meio / Intenção"},
            {"seed": f"{brand} vs", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
            {"seed": domain.replace(".", " "), "pillar": "Presença da marca", "intent": "Topo / Visitas"},
        ]
    if hl.startswith("de"):
        return [
            {"seed": f"was ist {brand}", "pillar": "Presença da marca", "intent": "Topo / Visitas"},
            {"seed": f"{brand} erfahrungen", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
            {"seed": f"{brand} alternative", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
            {"seed": f"{brand} test", "pillar": "Decisão de compra", "intent": "Meio / Intenção"},
        ]
    return [
        {"seed": f"what is {brand}", "pillar": "Presença da marca", "intent": "Topo / Visitas"},
        {"seed": f"{brand} review", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
        {"seed": f"{brand} alternatives", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
        {"seed": f"how to use {brand}", "pillar": "Conteúdo prático", "intent": "Meio / Intenção"},
        {"seed": f"best {brand}", "pillar": "Decisão de compra", "intent": "Fundo / Produto"},
    ]


def harvest_autocomplete(seeds: list[dict[str, str]], langs: str | None = None) -> list[dict[str, Any]]:
    hl, gl = market_from_langs(langs)
    results = []
    for seed_obj in seeds:
        q = seed_obj["seed"]
        url = (
            "https://suggestqueries.google.com/complete/search"
            f"?client=firefox&hl={urllib.parse.quote(hl)}&gl={urllib.parse.quote(gl)}&q={urllib.parse.quote(q)}"
        )
        try:
            data = fetch_json(url, timeout=10)
            suggestions = data[1] if isinstance(data, list) and len(data) > 1 else []
        except Exception:
            suggestions = []
        results.append(
            {
                "seed": q,
                "pillar": seed_obj.get("pillar") or "Presença da marca",
                "intent": seed_obj.get("intent") or "Meio / Intenção",
                "suggestions": suggestions[:8],
            }
        )
    return results


def score_geo(articles: list[dict[str, Any]], vitals: dict[str, Any], wp: dict[str, Any]) -> dict[str, int]:
    if not articles:
        structure = 35 if vitals.get("status_code") == 200 else 15
        return {
            "seo_technical": structure,
            "geo_ai_readiness": 20,
            "content_authority": 10,
            "multilingual_architecture": 15,
        }
    avg = sum((a.get("crawl_metrics") or {}).get("onpage_score", 50) for a in articles) / max(1, len(articles))
    orphans = sum(1 for a in articles if (a.get("crawl_metrics") or {}).get("product_links", 0) == 0)
    orphan_ratio = orphans / max(1, len(articles))
    langs = {str(a.get("lang") or "und").split("-")[0] for a in articles}
    structure = int(max(25, min(92, avg - 5)))
    geo = int(max(18, min(88, avg - (20 if orphan_ratio > 0.6 else 8))))
    coverage = int(max(12, min(95, 20 + len(articles) * 2)))
    lang_score = 20 if len(langs) <= 1 else (55 if len(langs) == 2 else 75)
    if wp.get("available"):
        structure = min(95, structure + 6)
    return {
        "seo_technical": structure,
        "geo_ai_readiness": geo,
        "content_authority": coverage,
        "multilingual_architecture": lang_score,
    }


def pillar_icon(name: str) -> str:
    low = (name or "").lower()
    for key, icon in PILLAR_ICONS.items():
        if key in low:
            return icon
    return PILLAR_ICONS["default"]


def build_radar_pack(
    *,
    name: str,
    domain: str,
    langs: str,
    stack: str,
    articles: list[dict[str, Any]],
    autocomplete: list[dict[str, Any]],
    vitals: dict[str, Any],
    scores: dict[str, int],
    wp: dict[str, Any],
) -> dict[str, Any]:
    theme_counts = Counter(a.get("primary_theme") or "Autoridade editorial" for a in articles)
    pillars = [
        {"name": theme, "icon": pillar_icon(theme), "count": count}
        for theme, count in theme_counts.most_common()
    ]
    if not pillars:
        pillars = [
            {"name": "Presença da marca", "icon": "radar", "count": 0},
            {"name": "Produto e oferta", "icon": "spark", "count": 0},
            {"name": "Decisão de compra", "icon": "pulse", "count": 0},
        ]

    opportunities: list[dict[str, Any]] = []
    oid = 1
    for ac in autocomplete:
        for sug in (ac.get("suggestions") or [ac.get("seed")])[:2]:
            if not sug:
                continue
            opportunities.append(
                {
                    "id": oid,
                    "title": str(sug)[0].upper() + str(sug)[1:],
                    "pillar": ac.get("pillar") or pillars[0]["name"],
                    "intent": ac.get("intent") or "Busca real do mercado",
                    "text": f"Autocomplete ({langs}) · seed “{ac.get('seed')}”. Gap de citação para {name}.",
                    "keyword": str(sug).lower(),
                    "type": "Meio" if "Meio" in (ac.get("intent") or "") else "Fundo",
                    "icon": pillar_icon(ac.get("pillar") or ""),
                }
            )
            oid += 1
            if oid > 10:
                break
        if oid > 10:
            break

    for art in articles:
        if oid > 14:
            break
        cm = art.get("crawl_metrics") or {}
        if cm.get("product_links", 1) != 0:
            continue
        opportunities.append(
            {
                "id": oid,
                "title": art.get("title") or "Artigo sem próximo passo",
                "pillar": art.get("primary_theme") or pillars[0]["name"],
                "intent": "Órfão de conversão",
                "text": "Harvest Keep: conteúdo sem link comercial claro. Vale reforçar CTA / solução.",
                "keyword": (art.get("slug") or art.get("title") or "").replace("-", " ").lower(),
                "type": "Meio",
                "icon": pillar_icon(art.get("primary_theme") or ""),
            }
        )
        oid += 1

    if not opportunities:
        opportunities = [
            {
                "id": 1,
                "title": f"Como {name} responde às perguntas do mercado?",
                "pillar": pillars[0]["name"],
                "intent": "Primeira pauta do workspace",
                "text": "Harvest não encontrou catálogo denso ainda. Comece por uma pergunta de compra com Brand Heart.",
                "keyword": name.lower(),
                "type": "Meio",
                "icon": "radar",
            }
        ]

    catalog = []
    for art in articles[:30]:
        cm = art.get("crawl_metrics") or {}
        lang = art.get("lang") or "und"
        lang_label = {"pt": "PT-BR", "en": "EN", "es": "ES", "de": "DE", "nl": "NL", "fr": "FR", "it": "IT"}.get(
            str(lang).split("-")[0], str(lang).upper()
        )
        catalog.append(
            {
                "title": art.get("title") or "Sem título",
                "pillar": art.get("primary_theme") or "Autoridade editorial",
                "words": cm.get("word_count") or 0,
                "score": cm.get("onpage_score") or 0,
                "links": cm.get("product_links") or 0,
                "lang": lang_label,
                "date": art.get("date") or "",
                "status": "Publicado",
            }
        )

    prompts = []
    engines = ["ChatGPT", "Perplexity", "Gemini", "Claude", "Copilot"]
    for i, ac in enumerate(autocomplete):
        sug = (ac.get("suggestions") or [ac.get("seed") or ""])[0]
        if not sug:
            continue
        prompts.append(
            {
                "q": str(sug),
                "engine": engines[i % 3],
                "status": "Invisível",
                "pillar": ac.get("pillar") or pillars[0]["name"],
                "gap": f"Harvest Keep · seed “{ac.get('seed')}”. Produza resposta citável com Brand Heart de {name}.",
            }
        )

    pt = sum(1 for a in articles if str(a.get("lang") or "").startswith("pt"))
    orphans = sum(1 for a in articles if (a.get("crawl_metrics") or {}).get("product_links", 0) == 0)
    with_links = sum(1 for a in articles if (a.get("crawl_metrics") or {}).get("product_links", 0) > 0)

    return {
        "brandData": {
            "pt": pt,
            "total": len(articles),
            "intents": len(prompts) or len(opportunities),
            "links": with_links,
            "orphans": orphans,
            "ttfb": vitals.get("ttfb_ms") or 0,
            "geo": scores.get("geo_ai_readiness") or 0,
            "articles": len(articles),
            "langs": langs or "PT-BR",
            "domain": domain,
            "structure": scores.get("seo_technical") or 0,
            "coverage": scores.get("content_authority") or 0,
            "langScore": scores.get("multilingual_architecture") or 0,
        },
        "pillars": pillars,
        "opportunities": opportunities,
        "catalog": catalog,
        "prompts": prompts,
        "monthlyBriefs": [],
        "pageDefault": {
            "title": f"{name}.",
            "description": f"Harvest Keep · inteligência editorial de {domain}.",
        },
        "hermes": False,
        "source": "keep-harvest",
        "harvestMeta": {
            "generated_at": _now(),
            "stack": stack,
            "wp": bool(wp.get("available")),
            "vitals_url": vitals.get("url"),
            "article_count": len(articles),
            "autocomplete_seeds": len(autocomplete),
        },
    }


def harvest_brand(
    *,
    name: str,
    domain: str,
    stack: str | None = None,
    langs: str | None = None,
    seeds: list[dict[str, str]] | None = None,
    limit: int = 80,
) -> dict[str, Any]:
    domain = normalize_domain(domain)
    if not domain or "." not in domain:
        raise ValueError("Domínio inválido.")
    name = (name or domain.split(".")[0]).strip() or domain
    langs = (langs or "PT-BR").strip()
    stack_norm = (stack or "auto").strip().lower()

    wp = detect_wp(domain) if stack_norm in ("auto", "wordpress", "wp") else {"available": False}
    articles_raw: list[dict[str, Any]] = []
    mode = "html"
    if wp.get("available") and wp.get("root"):
        articles_raw = fetch_wp_posts(domain, wp["root"], limit=limit)
        mode = "wordpress"
    if not articles_raw:
        articles_raw = fetch_html_article_candidates(domain, limit=min(limit, 24))
        mode = "html" if articles_raw else mode

    articles = [analyze_article(a, domain) for a in articles_raw]

    vitals_url = absolute_url(domain, "/artigos/" if mode == "wordpress" else "/")
    try:
        vitals = measure_vitals(vitals_url)
    except Exception:
        try:
            vitals = measure_vitals(absolute_url(domain, "/"))
        except Exception as exc:
            vitals = {"url": absolute_url(domain, "/"), "status_code": 0, "ttfb_ms": 0, "error": str(exc)}

    seed_list = seeds or default_seeds(name, domain, langs)
    autocomplete = harvest_autocomplete(seed_list, langs)
    scores = score_geo(articles, vitals, wp)
    pack = build_radar_pack(
        name=name,
        domain=domain,
        langs=langs,
        stack=mode if stack_norm == "auto" else stack_norm,
        articles=articles,
        autocomplete=autocomplete,
        vitals=vitals,
        scores=scores,
        wp=wp,
    )
    return {
        "ok": True,
        "name": name,
        "domain": domain,
        "stack": pack["harvestMeta"]["stack"],
        "radar": pack,
        "articles_indexed": len(articles),
        "vitals": vitals,
        "scores": scores,
        "generated_at": _now(),
    }


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Keep Harvest for any brand")
    parser.add_argument("--name", required=True)
    parser.add_argument("--domain", required=True)
    parser.add_argument("--stack", default="auto")
    parser.add_argument("--langs", default="PT-BR")
    parser.add_argument("--limit", type=int, default=40)
    args = parser.parse_args()
    result = harvest_brand(
        name=args.name, domain=args.domain, stack=args.stack, langs=args.langs, limit=args.limit
    )
    print(json.dumps(result, ensure_ascii=False, indent=2))
