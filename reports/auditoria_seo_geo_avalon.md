# Auditoria Técnica SEO & GEO — `https://www.avalonx.co/`

> **Data do snapshot:** 07/12/2026  
> **Stack detectada:** Front custom Avalon Ecossistema (não WordPress / sem WP-JSON)  
> **Papel no Keep:** Dogfood do motor (3º workspace) — hub Insights ainda inexistente.

---

## 1. Scorecard nas 4 frentes

| Frente | Nota | Leitura |
| --- | --- | --- |
| **SEO Técnico & Canonical** | **58 / 100** | Home responde 200; TTFB ~178 ms; canonical aponta para `avalonecossistema.com.br`. |
| **GEO (IA generativa)** | **42 / 100** | Há JSON-LD `LocalBusiness` + `FAQPage`, mas falta `SoftwareApplication` / Product para App, Dragões, Yara. |
| **Autoridade Temática** | **28 / 100** | Sem `/blog`, `/insights` ou `/artigos` — catálogo Keep = **0 posts**. |
| **Arquitetura Multilíngue** | **20 / 100** | BR-first; sem hreflang editorial (hub ainda não existe). |

---

## 2. Achados prioritários

1. **CRITICAL — Sem hub Insights:** a home vende o kit de marketing com IA, mas não há malha evergreen product-led. Sem isso, Radar/GEO ficam sem combustível.
2. **HIGH — Schema incompleto para produto:** LocalBusiness/FAQ não conectam entidades App Avalon, Dragões, Studio e Yara.
3. **HIGH — Canonical cross-domain:** `avalonx.co` → canonical `avalonecossistema.com.br` dilui autoridade.
4. **MEDIUM — Funil editorial vazio:** CTAs existem; faltam artigos citáveis de topo/meio com CTA para produto.
5. **MEDIUM — Multilíngue depois:** MVP Hermes em PT-BR; EN só após o hub existir.

---

## 3. Telemetria leve (home)

| Métrica | Valor |
| --- | --- |
| HTTP | 200 |
| TTFB | ~178 ms |
| HTML | ~122 KB |
| H1 | Um kit de marketing com inteligência artificial para empresas e pessoas. |
| Meta description | Presente (kit de marketing / IA / varejo e enterprise) |
| Blog/Insights links | Não encontrados |

---

## 4. Sugestão editorial dezembro/2026 (Keep)

1. **Meio do mês:** Time de 5, carteira de 10 — App Avalon + Dragões + Studio  
2. **Final do mês:** Leads que não dormem — Yara + Funil Infinito  

Template: [`templates/hermes-avalon-insights.md`](../templates/hermes-avalon-insights.md)  
Seed: [`data/avalon_workspace.json`](../data/avalon_workspace.json)

---

## 5. Próximo passo de engenharia

- Publicar `/insights` (ou equivalente) com contrato Hermes PT-BR.
- Injetar `Organization` + `SoftwareApplication` na home e nos artigos.
- Unificar domínio canônico em `avalonx.co`.
