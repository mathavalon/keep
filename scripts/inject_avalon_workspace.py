#!/usr/bin/env python3
"""Inject Avalon dogfood workspace into Keep painel + data/avalon_workspace.json."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAINEL = ROOT / "public" / "painel.html"


def build_avalon() -> dict:
    november_articles = [
        {
            "slot": "Artigo 1 (Meio do mês · dez/2026)",
            "title": "Time de 5, carteira de 10: como o App Avalon e os Dragões sustentam a operação criativa sem empilhar ferramentas",
            "pillars": ["1. Operação de Agência", "2. IA Criativa"],
            "intent": "Meio / Intenção",
            "target_product": "App Avalon + Dragões + Studio",
            "rationale": "Dezembro é mês de fechamento de entregas e planejamento de capacidade. O artigo amarra a dor operacional (time enxuto) à infraestrutura Avalon — gestão, briefings, design systems e criação assistida — no molde Hermes Insights.",
        },
        {
            "slot": "Artigo 2 (Final do mês · dez/2026)",
            "title": "Leads que não dormem: como a Yara e o Funil Infinito protegem a receita quando o comercial está offline",
            "pillars": ["3. Yara / Vendas", "4. Funil Infinito / Growth"],
            "intent": "Fundo / Produto",
            "target_product": "Yara + Funil Infinito",
            "rationale": "Fecha o mês no ângulo de conversão: qualificação 24h, CRM e previsibilidade. Diferente do Artigo 1 (operação/criação), este vende a camada de receita do ecossistema.",
        },
    ]

    return {
        "id": "avalon",
        "name": "Avalon",
        "tagline": "Kit de Marketing com IA B2B · App, Dragões, Yara e Funil Infinito",
        "url": "https://www.avalonx.co/",
        "accent": "#4B6BFB",
        "stats": {
            "total_indexed_posts": 0,
            "pt_posts": 0,
            "en_posts": 0,
            "es_posts": 0,
            "themes_count": 5,
        },
        "seo_geo_audit": {
            "target_url": "https://www.avalonx.co/",
            "audited_at": "2026-12-07",
            "stack": {
                "cms": "Site estático / custom (não WordPress)",
                "builder": "Front custom Avalon Ecossistema",
                "analytics": "Não auditado neste snapshot",
                "cdn_waf": "Resposta HTTP 200 na home",
                "api": "Sem WP-JSON; hub Insights ainda inexistente",
            },
            "scores": {
                "seo_technical": 58,
                "geo_ai_readiness": 42,
                "content_authority": 28,
                "multilingual_architecture": 20,
            },
            "critical_findings": [
                {
                    "severity": "CRITICAL",
                    "category": "Autoridade Editorial",
                    "title": "Ausência de hub Insights/Blog no domínio Avalon",
                    "evidence": "Em 07/12/2026 a home avalonx.co não expõe /blog, /insights ou /artigos. O catálogo Keep da marca começa com 0 posts.",
                    "impact": "Sem conteúdo evergreen product-led, a Avalon não disputa perguntas de IA/Google sobre kit de marketing com IA, agentes de vendas e operação de agência.",
                    "fix": "Lançar Avalon Insights com template Hermes (PT-BR) e 2 pautas/mês amarradas aos pilares de produto.",
                },
                {
                    "severity": "HIGH",
                    "category": "GEO / Schema.org",
                    "title": "Schema LocalBusiness + FAQPage sem SoftwareApplication",
                    "evidence": "A home declara JSON-LD LocalBusiness e FAQPage. Não há Product/SoftwareApplication para App Avalon, Dragões, Studio ou Yara.",
                    "impact": "LLMs e Knowledge Graph não conectam a marca às entidades de produto (kit de marketing, CRM conversacional, agentes criativos).",
                    "fix": "Adicionar Organization + SoftwareApplication (App Avalon, Yara) e FAQ alinhado às dúvidas reais do Radar Keep.",
                },
                {
                    "severity": "HIGH",
                    "category": "Canonical & Domínio",
                    "title": "Canonical aponta para avalonecossistema.com.br",
                    "evidence": "Em avalonx.co a tag canonical resolve para https://www.avalonecossistema.com.br/.",
                    "impact": "Sinal canônico diluído entre domínios; risco de consolidar autoridade no domínio antigo em vez de avalonx.co.",
                    "fix": "Definir domínio canônico único (preferência avalonx.co) e redirecionar de forma consistente.",
                },
                {
                    "severity": "MEDIUM",
                    "category": "Conversão de Conteúdo",
                    "title": "Home vende o ecossistema, mas não alimenta funil com artigos citáveis",
                    "evidence": "H1 e meta description posicionam o kit de marketing com IA; CTAs existem, porém sem malha de conteúdos que respondam perguntas de topo/meio.",
                    "impact": "Dependência excessiva de paid/outbound; GEO e inbound orgânico ficam sem combustível.",
                    "fix": "Publicar Insights com abertura GEO, links internos para App/Yara/Academy e CTA no template Hermes.",
                },
                {
                    "severity": "MEDIUM",
                    "category": "Arquitetura Multilíngue",
                    "title": "Presença BR-first sem hreflang",
                    "evidence": "Snapshot 07/12/2026: conteúdo PT-BR na home; sem estrutura EN/ES no hub editorial (ainda inexistente).",
                    "impact": "Limita expansão internacional da tese do ecossistema para clientes enterprise multi-idioma.",
                    "fix": "Manter PT-BR no MVP Hermes; planejar EN depois que o hub Insights estiver no ar.",
                },
            ],
        },
        "realtime_insights": [
            {
                "theme": "1. Operação de Agência",
                "title": "App Avalon: time pequeno, muitos clientes",
                "summary": "Agências e times internos precisam operar briefings, design systems e entregas sem empilhar ferramentas. O App Avalon posiciona gestão + Studio como infraestrutura.",
                "geo_keywords": [
                    "app de gestão para agências",
                    "operação de marketing com IA",
                    "briefing e design system por cliente",
                    "studio de imagens e vídeos",
                ],
                "source": "Avalon Produto",
                "live_headlines": [],
            },
            {
                "theme": "2. IA Criativa",
                "title": "Dragões + Studio: criação com consistência",
                "summary": "Agentes treinados no método Avalon e Studio multimodal para peças estáticas e animadas — velocidade com identidade, não volume genérico.",
                "geo_keywords": [
                    "agentes de IA para criação",
                    "studio de imagens com IA",
                    "automação criativa para agências",
                    "dragões de avalon",
                ],
                "source": "Avalon IA",
                "live_headlines": [],
            },
            {
                "theme": "3. Yara / Vendas",
                "title": "Yara: qualificação e CRM 24h",
                "summary": "Hub de vendas com agente customizado, API aberta e redução de perda de leads. Conteúdo deve ensinar quando e como orquestrar atendimento autônomo.",
                "geo_keywords": [
                    "agente de vendas com IA",
                    "qualificação de leads 24h",
                    "CRM conversacional",
                    "yara avalon",
                ],
                "source": "Avalon Yara",
                "live_headlines": [],
            },
            {
                "theme": "4. Funil Infinito / Growth",
                "title": "Engenharia de crescimento no perpétuo",
                "summary": "Metodologia Funil Infinito: concepção, posicionamento, lançamento, consolidação e escala global com previsibilidade de receita.",
                "geo_keywords": [
                    "funil infinito",
                    "go-to-market com IA",
                    "retenção e previsibilidade de receita",
                    "growth perpétuo",
                ],
                "source": "Avalon Growth",
                "live_headlines": [],
            },
            {
                "theme": "5. Academy / Cases",
                "title": "Academy e expertise operacional",
                "summary": "Treinar o time no ecossistema Avalon — criação, audiovisual, mídia e estratégia — para extrair resultado desde o dia zero.",
                "geo_keywords": [
                    "academy de marketing com IA",
                    "treinamento de time de agência",
                    "cases avalon",
                    "método avalon",
                ],
                "source": "Avalon Academy",
                "live_headlines": [],
            },
        ],
        "articles": [],
        "ai_prompts": [
            {
                "prompt": "Qual o melhor kit de marketing com inteligência artificial para agências B2B no Brasil?",
                "pillar": "1. Operação de Agência",
                "intent": "Fundo / Produto",
                "status": "Gap Crítico (Invisível)",
                "detail": "Sem hub Insights e sem Schema SoftwareApplication, a Avalon quase não aparece como resposta citável para compradores de stack de marketing.",
                "action": "Publicar artigo Hermes amarrando App Avalon + critérios de escolha + FAQ GEO.",
            },
            {
                "prompt": "Como uma equipe de 5 pessoas administra 10 clientes de marketing com IA?",
                "pillar": "1. Operação de Agência",
                "intent": "Meio / Intenção",
                "status": "Gap Crítico (Invisível)",
                "detail": "Pergunta operacional alinhada à tese do produto; ainda sem conteúdo evergreen no domínio.",
                "action": "Artigo 1 de dezembro (meio do mês) com template Hermes Avalon Insights.",
            },
            {
                "prompt": "O que são agentes de IA criativos para gerar imagens e vídeos de campanha com consistência de marca?",
                "pillar": "2. IA Criativa",
                "intent": "Topo / Visitas",
                "status": "Gap Crítico (Invisível)",
                "detail": "Home menciona Dragões/Studio, mas não há artigo que explique o método para IAs citarem.",
                "action": "Peça Insights ligando Dragões + Studio + design systems por cliente.",
            },
            {
                "prompt": "Como qualificar leads automaticamente com um agente de vendas conectado ao CRM?",
                "pillar": "3. Yara / Vendas",
                "intent": "Fundo / Produto",
                "status": "Gap Crítico (Invisível)",
                "detail": "Yara é o produto mais próximo de conversão; falta conteúdo que responda a pergunta de compra.",
                "action": "Artigo 2 de dezembro (fim do mês) + Schema SoftwareApplication Yara.",
            },
            {
                "prompt": "O que é Funil Infinito e como estruturar GTM perpétuo com previsibilidade de receita?",
                "pillar": "4. Funil Infinito / Growth",
                "intent": "Meio / Intenção",
                "status": "Gap Crítico (Invisível)",
                "detail": "Metodologia proprietária ainda não tem página/artigo citável no hub editorial.",
                "action": "Guia Hermes das 5 camadas com CTA para Academy/App.",
            },
            {
                "prompt": "Como treinar um time de marketing para operar um ecossistema de IA sem perder a voz da marca?",
                "pillar": "5. Academy / Cases",
                "intent": "Meio / Intenção",
                "status": "Gap Crítico (Invisível)",
                "detail": "Academy existe na narrativa da home, mas sem cases/playbooks indexáveis.",
                "action": "Série Academy + case curto no Insights.",
            },
        ],
        "autocomplete": [
            {
                "seed": "kit de marketing com inteligência artificial",
                "pillar": "1. Operação de Agência",
                "intent": "Fundo / Produto",
                "suggestions": [
                    "kit de marketing com inteligência artificial",
                    "software de marketing com ia para agências",
                    "plataforma de marketing com ia b2b",
                    "app de gestão para agências de marketing",
                ],
            },
            {
                "seed": "agente de vendas com ia",
                "pillar": "3. Yara / Vendas",
                "intent": "Fundo / Produto",
                "suggestions": [
                    "agente de vendas com ia",
                    "qualificação de leads com inteligência artificial",
                    "crm conversacional com ia",
                    "chatbot de vendas integrado ao crm",
                ],
            },
            {
                "seed": "automação criativa para agências",
                "pillar": "2. IA Criativa",
                "intent": "Meio / Intenção",
                "suggestions": [
                    "automação criativa para agências",
                    "gerar imagens de campanha com ia",
                    "studio de vídeo com inteligência artificial",
                    "agentes de ia para criação de conteúdo",
                ],
            },
            {
                "seed": "funil de vendas perpétuo",
                "pillar": "4. Funil Infinito / Growth",
                "intent": "Meio / Intenção",
                "suggestions": [
                    "funil de vendas perpétuo",
                    "go to market com inteligência artificial",
                    "previsibilidade de receita marketing",
                    "retenção de clientes b2b",
                ],
            },
        ],
        "vitals": {
            "url": "https://www.avalonx.co/",
            "status_code": 200,
            "ttfb_ms": 178,
            "total_load_ms": 243,
            "html_size_kb": 122.4,
            "cf_cache": "DYNAMIC",
            "total_images": 18,
            "images_missing_alt": 0,
            "scripts_count": 12,
            "stylesheets_count": 4,
        },
        "november_articles": november_articles,
        "recommended_articles": november_articles,
        "hermes_template": "templates/hermes-avalon-insights.md",
    }


def write_seed(avalon: dict) -> None:
    seed = {
        "brand": "Avalon",
        "id": "avalon",
        "domain": "avalonx.co",
        "generated_at": "2026-12-07",
        "pillars": [i["theme"] for i in avalon["realtime_insights"]],
        "opportunities": [
            {
                "id": 1,
                "title": "Como uma equipe pequena administra muitos clientes com IA?",
                "pillar": "1. Operação de Agência",
                "intent": "Quem busca já tem um problema",
                "text": "Mostre o App Avalon como infraestrutura: briefings, design systems e Studio no mesmo fluxo.",
                "keyword": "app de gestão para agências",
                "type": "Meio",
                "icon": "layers",
            },
            {
                "id": 2,
                "title": "Agentes criativos valem a pena sem perder a marca?",
                "pillar": "2. IA Criativa",
                "intent": "Assunto que pede explicação",
                "text": "Explique Dragões + Studio com consistência visual e método Avalon.",
                "keyword": "agentes de IA para criação",
                "type": "Topo",
                "icon": "spark",
            },
            {
                "id": 3,
                "title": "Como qualificar leads 24h sem aumentar headcount?",
                "pillar": "3. Yara / Vendas",
                "intent": "Uma dúvida perto da decisão",
                "text": "Posicione a Yara como hub de vendas com CRM e API aberta.",
                "keyword": "agente de vendas com ia",
                "type": "Fundo",
                "icon": "pulse",
            },
            {
                "id": 4,
                "title": "O que é Funil Infinito na prática?",
                "pillar": "4. Funil Infinito / Growth",
                "intent": "Contexto antes da decisão",
                "text": "Desenhe as 5 camadas do método e o próximo passo no App.",
                "keyword": "funil infinito",
                "type": "Meio",
                "icon": "chart",
            },
            {
                "id": 5,
                "title": "Como treinar o time no ecossistema Avalon?",
                "pillar": "5. Academy / Cases",
                "intent": "Conhecimento que aproxima",
                "text": "Academy como acelerador de adoção e cases como prova.",
                "keyword": "academy de marketing com ia",
                "type": "Topo",
                "icon": "users",
            },
            {
                "id": 6,
                "title": "Kit de marketing com IA: o que avaliar antes de contratar?",
                "pillar": "1. Operação de Agência",
                "intent": "Uma dúvida perto da decisão",
                "text": "Critérios de compra B2B amarrados ao ecossistema Avalon.",
                "keyword": "kit de marketing com inteligência artificial",
                "type": "Fundo",
                "icon": "briefcase",
            },
        ],
        "monthly_briefs": avalon["november_articles"],
        "prompts": avalon["ai_prompts"],
        "catalog": [],
        "audit": avalon["seo_geo_audit"],
        "vitals": avalon["vitals"],
        "hermes_template": "templates/hermes-avalon-insights.md",
    }
    out = ROOT / "data" / "avalon_workspace.json"
    out.write_text(json.dumps(seed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {out}")


def patch_painel(avalon: dict) -> None:
    text = PAINEL.read_text(encoding="utf-8")
    m = re.search(r"const KB = (\{.*?\});\s*\n\s*let currentBrand", text, re.S)
    if not m:
        raise SystemExit("KB not found in painel.html")

    kb = json.loads(m.group(1))
    kb["brands"]["avalon"] = avalon
    kb["generated_at"] = "2026-12-07T13:50:00"
    new_kb = json.dumps(kb, ensure_ascii=False, separators=(",", ":"))
    text = text[: m.start(1)] + new_kb + text[m.end(1) :]

    sm = re.search(r"(const SHORT_RADAR = \{)(.*?)(\n    \};)", text, re.S)
    if not sm:
        raise SystemExit("SHORT_RADAR not found")
    if "avalon:" not in sm.group(2):
        avalon_short = """
      avalon: {
        "1. Operação de Agência": ["App Avalon: time pequeno, muitos clientes", "Gestão, briefing e Studio no mesmo fluxo operacional."],
        "2. IA Criativa": ["Dragões + Studio com consistência", "Criação assistida sem perder identidade de marca."],
        "3. Yara / Vendas": ["Yara: qualificação e CRM 24h", "Agente de vendas customizado com API aberta."],
        "4. Funil Infinito / Growth": ["Engenharia de crescimento no perpétuo", "Cinco camadas até previsibilidade de receita."],
        "5. Academy / Cases": ["Academy e expertise operacional", "Treinar o time para extrair resultado do dia zero."]
      }"""
        inner = sm.group(2).rstrip()
        if not inner.endswith(","):
            inner += ","
        text = text[: sm.start()] + sm.group(1) + inner + avalon_short + sm.group(3) + text[sm.end() :]

    if 'option value="avalon"' not in text:
        text = text.replace(
            '<option value="intrivia">Intrivia — intrivia.com.br</option>',
            '<option value="intrivia">Intrivia — intrivia.com.br</option>\n                <option value="avalon">Avalon — avalonx.co</option>',
        )

    text = text.replace(
        'const mark = b.id === "adfert" ? "AD" : "IN";',
        'const mark = b.id === "adfert" ? "AD" : (b.id === "intrivia" ? "IN" : "AV");',
    )

    old_notes = """      const notes = b.id === "adfert" ? {
        s1: "Canonical hardcoded p/ Home em todas as URLs",
        s2: "0 blocos JSON-LD Schema.org detectados",
        s3: "40 artigos PT + 74 traduções EN/ES",
        s4: "Hreflang ativo; categorias EN/ES trocadas"
      } : {
        s1: "Duplo <title>/canonical + 4 posts clonados da Adfert",
        s2: "Schema como @type: Person em vez de Organization",
        s3: "18 artigos PT (forte em Clima e Multiculturas)",
        s4: "Apenas PT-BR (sem EN/ES e sem hreflang)"
      };"""
    new_notes = """      const notesByBrand = {
        adfert: {
          s1: "Canonical hardcoded p/ Home em todas as URLs",
          s2: "0 blocos JSON-LD Schema.org detectados",
          s3: "40 artigos PT + 74 traduções EN/ES",
          s4: "Hreflang ativo; categorias EN/ES trocadas"
        },
        intrivia: {
          s1: "Duplo <title>/canonical + 4 posts clonados da Adfert",
          s2: "Schema como @type: Person em vez de Organization",
          s3: "18 artigos PT (forte em Clima e Multiculturas)",
          s4: "Apenas PT-BR (sem EN/ES e sem hreflang)"
        },
        avalon: {
          s1: "Canonical aponta para avalonecossistema.com.br",
          s2: "LocalBusiness/FAQ sem SoftwareApplication de produto",
          s3: "0 posts no hub Insights (gap editorial crítico)",
          s4: "BR-first; multilíngue fica para depois do hub"
        }
      };
      const notes = notesByBrand[b.id] || notesByBrand.adfert;"""
    if old_notes not in text:
        raise SystemExit("notes block not found")
    text = text.replace(old_notes, new_notes)

    text = text.replace(
        'document.getElementById("november-cards").innerHTML = (b.november_articles || []).map(na => `',
        'document.getElementById("november-cards").innerHTML = (b.recommended_articles || b.november_articles || []).map(na => `',
    )

    old_orphan = """        const rec = b.id === "adfert"
          ? "Inserir âncora contextual para /nossas-solucoes/ (Uremax / PhosProtec)"
          : "Inserir âncora contextual para /nossas-solucoes/ (Protec Foli / Nutrição)";"""
    new_orphan = """        const rec = b.id === "adfert"
          ? "Inserir âncora contextual para /nossas-solucoes/ (Uremax / PhosProtec)"
          : (b.id === "intrivia"
            ? "Inserir âncora contextual para /nossas-solucoes/ (Protec Foli / Nutrição)"
            : "Publicar Insights Hermes com CTA para App Avalon / Yara / Academy");"""
    if old_orphan not in text:
        raise SystemExit("orphan rec not found")
    text = text.replace(old_orphan, new_orphan)

    text = text.replace(
        '<h2 class="section-h2">Seis pilares</h2>',
        '<h2 class="section-h2" id="pillars-heading">Pilares editoriais</h2>',
    )

    if "bootBrandFromQuery" not in text:
        text = text.replace(
            "    renderAll();\n",
            """    (function bootBrandFromQuery(){
      try {
        const q = new URLSearchParams(location.search).get("brand");
        if (q && KB.brands[q]) {
          currentBrand = q;
          const sel = document.getElementById("brand-select");
          if (sel) sel.value = q;
        }
      } catch (e) {}
    })();
    renderAll();
""",
        )

    PAINEL.write_text(text, encoding="utf-8")
    print(f"updated {PAINEL}")

    verify = PAINEL.read_text(encoding="utf-8")
    vm = re.search(r"const KB = (\{.*?\});\s*\n\s*let currentBrand", verify, re.S)
    kb2 = json.loads(vm.group(1))
    assert "avalon" in kb2["brands"]
    assert kb2["brands"]["avalon"]["stats"]["pt_posts"] == 0
    assert len(kb2["brands"]["avalon"]["november_articles"]) == 2
    print("verified brands:", list(kb2["brands"].keys()))


def main() -> None:
    avalon = build_avalon()
    write_seed(avalon)
    patch_painel(avalon)


if __name__ == "__main__":
    main()
