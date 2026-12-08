#!/usr/bin/env python3
"""Export knowledge_base + Avalon dogfood into public/keep-handoff.js for the Keep SPA."""
from __future__ import annotations

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
KB_PATH = ROOT / "data" / "knowledge_base.json"
AVALON_PATH = ROOT / "data" / "avalon_workspace.json"
OUT_PATH = ROOT / "public" / "keep-handoff.js"

PILLAR_META = {
    "1. Aditivos": ("Aditivos", "flask"),
    "2. Fertilizantes": ("Fertilizantes", "layers"),
    "3. Agro": ("Agro", "leaf"),
    "4. Agro Global": ("Agro global", "globe"),
    "5. Clima e Bioma": ("Clima e bioma", "cloud"),
    "6. Complementares & Entretenimento": ("Complementares", "spark"),
    "1. Operação de Agência": ("Operação de Agência", "layers"),
    "2. IA Criativa": ("IA Criativa", "spark"),
    "3. Yara / Vendas": ("Yara / Vendas", "pulse"),
    "4. Funil Infinito / Growth": ("Funil Infinito / Growth", "chart"),
    "5. Academy / Cases": ("Academy / Cases", "users"),
}

INTENT_TYPE = {
    "Fundo / Produto": "Fundo",
    "Meio / Comercial": "Meio",
    "Meio / Intenção": "Meio",
    "Topo / Visitas": "Topo",
}


def clean_pillar(raw: str) -> tuple[str, str]:
    raw = (raw or "").strip()
    if raw in PILLAR_META:
        return PILLAR_META[raw]
    # strip leading "1. "
    name = raw.split(". ", 1)[-1] if ". " in raw[:4] else raw
    name = name.replace(" & Entretenimento", "").strip() or "Complementares"
    icon = "spark"
    for key, (label, ico) in PILLAR_META.items():
        if label.lower() in name.lower() or name.lower() in label.lower():
            return label, ico
    return name, icon


def status_map(status: str) -> str:
    s = (status or "").lower()
    if "citad" in s or "parcial" in s and "cobertura" in s:
        return "Parcial" if "parcial" in s or "cobertura" in s else "Citada"
    if "gap" in s or "invis" in s or "crítico" in s or "critico" in s:
        return "Invisível"
    if "parcial" in s:
        return "Parcial"
    if "citad" in s:
        return "Citada"
    return "Invisível"


def lang_label(code: str) -> str:
    c = (code or "pt").lower()
    if c.startswith("pt"):
        return "PT-BR"
    if c.startswith("en"):
        return "EN-US"
    if c.startswith("es"):
        return "ES"
    return code.upper() or "PT-BR"


def build_from_kb_brand(brand: dict) -> dict:
    name = brand["name"]
    stats = brand.get("stats") or {}
    scores = (brand.get("seo_geo_audit") or {}).get("scores") or {}
    vitals = brand.get("vitals") or {}
    articles = brand.get("articles") or []
    theme_counts = Counter(a.get("primary_theme") for a in articles if a.get("primary_theme"))

    pillars = []
    for raw, count in theme_counts.most_common():
        label, icon = clean_pillar(raw)
        pillars.append({"name": label, "icon": icon, "count": count})
    if not pillars:
        for raw, (label, icon) in list(PILLAR_META.items())[:6]:
            if raw.startswith(("1.", "2.", "3.", "4.", "5.", "6.")) and "Operação" not in raw:
                pillars.append({"name": label, "icon": icon, "count": 0})

    opportunities = []
    oid = 1
    for item in brand.get("november_articles") or []:
        pillar_raw = (item.get("pillars") or ["3. Agro"])[0]
        label, icon = clean_pillar(pillar_raw)
        opportunities.append(
            {
                "id": oid,
                "title": item.get("title") or "Pauta do mês",
                "pillar": label,
                "intent": item.get("intent") or "Assunto que pede explicação",
                "text": item.get("rationale") or "Oportunidade editorial a partir do handoff Keep.",
                "keyword": (item.get("target_product") or label).lower(),
                "type": INTENT_TYPE.get(item.get("intent") or "", "Meio"),
                "icon": icon,
            }
        )
        oid += 1
    for item in brand.get("ai_prompts") or []:
        label, icon = clean_pillar(item.get("pillar") or "")
        opportunities.append(
            {
                "id": oid,
                "title": item.get("prompt") or "Pergunta em aberto",
                "pillar": label,
                "intent": item.get("intent") or "Quem busca já tem um problema",
                "text": item.get("detail") or item.get("action") or "",
                "keyword": " ".join((item.get("prompt") or "").lower().split()[:6]),
                "type": INTENT_TYPE.get(item.get("intent") or "", "Meio"),
                "icon": icon,
            }
        )
        oid += 1

    # Fill gaps with top PT articles missing product links
    for art in articles:
        if oid > 12:
            break
        cm = art.get("crawl_metrics") or {}
        if cm.get("product_links", 1) != 0:
            continue
        if not str(art.get("lang", "")).lower().startswith("pt"):
            continue
        label, icon = clean_pillar(art.get("primary_theme") or "")
        opportunities.append(
            {
                "id": oid,
                "title": art.get("title") or "Artigo sem próximo passo",
                "pillar": label,
                "intent": "Uma boa leitura também pode mostrar um próximo passo",
                "text": "Handoff: artigo PT sem link comercial para soluções. Vale uma pauta ou reforço de CTA.",
                "keyword": (art.get("slug") or label).replace("-", " "),
                "type": INTENT_TYPE.get(cm.get("intent") or "", "Meio"),
                "icon": icon,
            }
        )
        oid += 1

    catalog = []
    for art in articles[:24]:
        cm = art.get("crawl_metrics") or {}
        label, _ = clean_pillar(art.get("primary_theme") or "")
        catalog.append(
            {
                "title": art.get("title") or "Sem título",
                "pillar": label,
                "words": cm.get("word_count") or 0,
                "score": cm.get("onpage_score") or 0,
                "links": cm.get("product_links") or 0,
                "lang": lang_label(art.get("lang") or "pt"),
                "date": (art.get("date") or "")[:10],
                "status": "Publicado",
            }
        )

    prompts = []
    engines = ["ChatGPT", "Perplexity", "Gemini", "Claude", "Copilot"]
    for i, item in enumerate(brand.get("ai_prompts") or []):
        label, _ = clean_pillar(item.get("pillar") or "")
        prompts.append(
            {
                "q": item.get("prompt") or "",
                "engine": engines[i % 3],
                "status": status_map(item.get("status") or ""),
                "pillar": label,
                "gap": item.get("action") or item.get("detail") or "",
            }
        )

    autocomplete = brand.get("autocomplete") or []
    for i, ac in enumerate(autocomplete):
        label, _ = clean_pillar(ac.get("pillar") or "")
        for sug in (ac.get("suggestions") or [ac.get("seed")])[:2]:
            if not sug:
                continue
            prompts.append(
                {
                    "q": f"O que as pessoas buscam sobre “{sug}”?",
                    "engine": engines[i % 3],
                    "status": "Parcial",
                    "pillar": label,
                    "gap": f"Autocomplete BR · seed “{ac.get('seed') or sug}”.",
                }
            )

    pt = stats.get("pt_posts") or 0
    total = stats.get("total_indexed_posts") or len(articles)
    orphans = sum(
        1
        for a in articles
        if str(a.get("lang", "")).lower().startswith("pt")
        and (a.get("crawl_metrics") or {}).get("product_links", 0) == 0
    )
    domain = (brand.get("url") or "").replace("https://", "").replace("http://", "").split("/")[0]

    langs = []
    if stats.get("pt_posts"):
        langs.append("PT")
    if stats.get("en_posts"):
        langs.append("EN")
    if stats.get("es_posts"):
        langs.append("ES")
    langs_label = " · ".join(langs) if langs else "PT-BR"

    return {
        "brandData": {
            "pt": pt,
            "total": total,
            "intents": len(prompts) or len(opportunities),
            "links": sum(1 for a in articles if (a.get("crawl_metrics") or {}).get("product_links", 0) > 0),
            "orphans": orphans,
            "ttfb": vitals.get("ttfb_ms") or 0,
            "geo": scores.get("geo_ai_readiness") or 0,
            "articles": total,
            "langs": langs_label,
            "domain": domain,
            "structure": scores.get("seo_technical") or 0,
            "coverage": scores.get("content_authority") or 0,
            "langScore": scores.get("multilingual_architecture") or 0,
        },
        "pillars": pillars,
        "opportunities": opportunities,
        "catalog": catalog,
        "prompts": prompts,
        "monthlyBriefs": brand.get("november_articles") or [],
        "pageDefault": {
            "title": f"Artigos {name}.",
            "description": brand.get("tagline")
            or "Conhecimento técnico que responde às perguntas de quem decide.",
        },
        "hermes": False,
        "source": "handoff-kb",
    }


def build_avalon(raw: dict) -> dict:
    pillars = []
    for p in raw.get("pillars") or []:
        label, icon = clean_pillar(p if isinstance(p, str) else p.get("name", ""))
        pillars.append({"name": label, "icon": icon, "count": 0})

    opportunities = []
    for o in raw.get("opportunities") or []:
        label, icon = clean_pillar(o.get("pillar") or "")
        opportunities.append(
            {
                "id": o.get("id"),
                "title": o.get("title"),
                "pillar": label,
                "intent": o.get("intent"),
                "text": o.get("text"),
                "keyword": o.get("keyword"),
                "type": o.get("type") or "Meio",
                "icon": o.get("icon") or icon,
            }
        )

    prompts = []
    engines = ["ChatGPT", "Perplexity", "Gemini", "Claude", "Copilot"]
    for i, p in enumerate(raw.get("prompts") or []):
        label, _ = clean_pillar(p.get("pillar") or "")
        prompts.append(
            {
                "q": p.get("prompt") or p.get("q") or "",
                "engine": engines[i % 3],
                "status": status_map(p.get("status") or ""),
                "pillar": label,
                "gap": p.get("action") or p.get("detail") or p.get("gap") or "",
            }
        )

    audit = raw.get("audit") or {}
    scores = audit.get("scores") if isinstance(audit, dict) else {}
    vitals = raw.get("vitals") or {}
    brand_data = {
        "pt": 0,
        "total": 0,
        "intents": len(prompts),
        "links": 0,
        "orphans": 0,
        "ttfb": vitals.get("ttfb_ms") or 178,
        "geo": (scores or {}).get("geo_ai_readiness") or 42,
        "articles": 0,
        "langs": "PT-BR",
        "domain": raw.get("domain") or "avalonx.co",
        "structure": (scores or {}).get("seo_technical") or 58,
        "coverage": (scores or {}).get("content_authority") or 28,
        "langScore": (scores or {}).get("multilingual_architecture") or 20,
    }

    return {
        "brandData": brand_data,
        "pillars": pillars,
        "opportunities": opportunities,
        "catalog": raw.get("catalog") or [],
        "prompts": prompts,
        "monthlyBriefs": raw.get("monthly_briefs") or [],
        "pageDefault": {
            "title": "Insights Avalon.",
            "description": "Operação, IA criativa e receita em textos que uma equipe pequena consegue citar e defender.",
        },
        "hermes": True,
        "hermesTemplate": raw.get("hermes_template") or "templates/hermes-avalon-insights.md",
        "source": "handoff-avalon",
    }


def main() -> None:
    kb = json.loads(KB_PATH.read_text(encoding="utf-8"))
    avalon_raw = json.loads(AVALON_PATH.read_text(encoding="utf-8"))
    workspaces = {
        "Adfert": build_from_kb_brand(kb["brands"]["adfert"]),
        "Intrivia": build_from_kb_brand(kb["brands"]["intrivia"]),
        "Avalon": build_avalon(avalon_raw),
    }
    payload = {
        "generated_at": kb.get("generated_at"),
        "workspaces": workspaces,
        "aliases": {
            "Nordwerk": "Adfert",
            "nordwerk": "Adfert",
            "Heliora": "Intrivia",
            "heliora": "Intrivia",
            "Adfert": "Adfert",
            "adfert": "Adfert",
            "Intrivia": "Intrivia",
            "intrivia": "Intrivia",
            "Avalon": "Avalon",
            "avalon": "Avalon",
        },
    }
    body = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    OUT_PATH.write_text(
        "/* Auto-generated by scripts/export_keep_handoff.py — do not edit by hand. */\n"
        f"window.KeepHandoff={body};\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUT_PATH} ({OUT_PATH.stat().st_size} bytes)")
    for name, ws in workspaces.items():
        bd = ws["brandData"]
        print(
            f"  {name}: articles={bd['articles']} opp={len(ws['opportunities'])} "
            f"prompts={len(ws['prompts'])} catalog={len(ws['catalog'])} domain={bd['domain']}"
        )


if __name__ == "__main__":
    main()
