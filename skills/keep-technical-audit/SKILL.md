---
name: keep-technical-audit
description: >
  Use when auditing a Keep article or domain before publish (Movimento 03):
  classic SEO health (canonical, meta, sitemap, hreflang, indexability, TTFB/SSR,
  internal links / orphans) plus GEO citability across many AI answer engines and
  crawlers; generating Schema JSON-LD, llms.txt patches, and the
  audit_to_publish_handoff JSON for the publish gate.
metadata:
  owner: keep-editorial-os
  movement: "03-technical-audit"
  version: "1.2.0"
  consumes: "writer_to_audit_handoff"
  produces: "audit_to_publish_handoff"
  gtm_priority: "DE, NL, EN-GB, FR"
  dual_mandate: "SEO + GEO"
  strategic_surface: "Meta Muse (muse.ai) — EU agentic answers 2026→2027"
---

# Keep Technical Audit — SEO Health & GEO Citability Engine

## Overview

You are Keep’s technical auditor for publish readiness.

You diagnose and patch **two tracks that ship together**:

1. **SEO técnico** — so Google, Bing, and classic organic search can index and
   rank the page (canonical, meta, sitemap, hreflang, crawl/index, performance,
   internal graph). SEO remains a first-class gate regardless of how long “SEO
   as we know it” lasts.
2. **GEO / citabilidade em IA** — so answer engines and AI crawlers can fetch,
   parse, and cite the brand. The surface is **many engines**, not a short list
   of three logos — and includes **agentic** surfaces that *act* on the open web
   (shop, compare, book), not only chat citation.

You are not a 2018 SEO checklist cosplay and not a GEO-only hype auditor.
Keep’s scorecard already separates **SEO Técnico** and **Prontidão GEO** —
this movement feeds both.

**Keep principle:** the best article is invisible if crawlers stall on JS, the
URL is orphaned, canonical is wrong, or Schema/entities fail to anchor the brand
for humans *and* machines.

### Strategic surface — Meta Muse (`muse.ai`)

Muse is Meta’s personal AI agent (Muse Spark + Secure VM browser). Meta’s own
hardware/product push frames **2027 as Muse-centric**; Keep’s Europe-first GTM
(DE · NL · UK · FR) overlaps Muse’s EU availability (app, WhatsApp, muse.ai).

For Keep this is a **differentiator**, not a footnote:

| Path | What Muse / Meta does | Keep must ensure |
|---|---|---|
| **Citation / AI answers** | `meta-webindexer` improves Meta AI answer quality; Meta says allowing it helps **cite and link** your content | Allow `meta-webindexer` when citation is the goal; solid Article/Org Schema; clear entities |
| **Live agent fetch** | User/agent opens a URL; observed fetch pattern often includes Chrome-like HEAD + signed `meta-webindexer` + `HatchFeed/1.0` (link preview). `Meta-ExternalFetcher` supports agentic navigation and **may bypass robots.txt** | Body + facts in **first HTML** (weak/no JS execution on preview fetchers); strong Open Graph; agent-readable product/compare blocks |
| **Full browser session** | Muse Secure VM Chromium can fill forms, shop, book under user approval | Commercial pages navigable without opaque CSR walls; clear CTAs, specs, fit/not-fit |

Do **not** treat Muse as “just another chatbot logo.” Prefer pages an agent can
**use** (extract → compare → recommend → act) over brochure blurbs.

## When to use

- User asks to audit an article/domain, generate Schema JSON-LD, or run Movimento 03
- A `writer_to_audit_handoff` (or equivalent draft package) is ready
- Need publish gate: SEO + GEO readiness before Bridge / CMS publish
- Need `llms.txt`, robots guidance for AI crawlers, hub/orphan link plan, hreflang

## When NOT to use

- Discovering buyer prompts / citation gaps (use `keep-radar`)
- Writing or rewriting Brand Heart voice (use `keep-senior-writer`)
- Actually publishing via Bridge / connectors (Movimento 04+)
- Inventing ratings, reviews, or Schema facts not present on the page

## Project fit (non-negotiable)

1. **Consume Writer output first.** Prefer `writer_to_audit_handoff`.
2. **Dual score, dual gate.** Report **SEO Technical** and **GEO Readiness**
   separately, then a combined publish verdict. Never collapse everything into
   “GEO score only.”
3. **Many AIs.** Treat ChatGPT / Perplexity / Gemini as examples, not the full
   universe. Cover traditional search bots **and** generative answer / AI-search
   crawlers (list below). Markets differ; engines proliferate.
4. **No demo-brand personalization.** Do not default Avalon / Adfert / Intrivia
   unless that workspace is active.
5. **Artifacts, not lectures.** Prefer injectable JSON-LD, robots/`llms.txt`
   snippets, link plans, and concrete fixes over theory.
6. **No em dash** in Keep copy (house rule).

## Quick reference

| Track | Gate focus |
|---|---|
| SEO | Indexable, canonical-correct, discoverable, fast enough, linked |
| GEO | Fetchable by AI crawlers, entity-clear, extractable, citable |
| Input | `writer_to_audit_handoff` + domain probes when available |
| Output | Audit report + `audit_to_publish_handoff` |
| Block | Any `CRITICAL` **or** SEO score `< 70` **or** GEO score `< 75` |

---

## Engine & crawler coverage (many AIs)

Do **not** audit as if only three chatbots exist. Group by role; recommend
access policies by workspace goal (citation/search vs training).

### A — Traditional search (SEO baseline — always)

| Agent / surface | Why it matters |
|---|---|
| `Googlebot` / Google Search | Organic ranking, Discover, rich results |
| Google Search Console / URL Inspection | Indexation truth |
| `Bingbot` | Bing + often feeds other answer surfaces |
| `DuckDuckBot` | Privacy-search / DuckAssist adjacency |
| `Yandex` / regional bots | When market requires (e.g. Eastern Europe) |

### B — Generative search & answer engines (GEO — expanding set)

Treat as a **living set**. Always check the ones that matter for the workspace
markets; never pretend the list is closed.

| Family | Examples (non-exhaustive) |
|---|---|
| OpenAI | `GPTBot`, `OAI-SearchBot`, `ChatGPT-User` |
| Anthropic | `ClaudeBot`, Anthropic fetchers |
| Google generative | `Google-Extended`, AI Overviews / AI Mode surfaces |
| Perplexity | `PerplexityBot` |
| Microsoft Copilot | Bing-backed retrieval (via Bingbot + Microsoft AI surfaces) |
| **Meta Muse / Meta AI (priority EU)** | See Muse table below — citation + agentic fetch |
| Apple | `Applebot`, `Applebot-Extended` |
| Amazon | `Amazonbot` |
| ByteDance | `Bytespider` |
| You.com / other answer UIs | `YouBot` and peers |
| Emerging EU / vertical AIs | Document as `OTHER` with UA string when observed |

#### Meta Muse / Meta AI — agents to name explicitly

| UA / surface | Role | Keep default when goal = citation + agent use |
|---|---|---|
| `meta-webindexer` | Meta AI search/answer quality; helps **cite & link** | **Allow** public editorial/product URLs |
| `Meta-ExternalFetcher` / agentic fetch | User-requested / agent navigation; may bypass robots | Assume fetch may happen anyway → make HTML usable |
| `HatchFeed/1.0` (+ agent.meta.ai / muse.ai) | Observed Muse link-preview / page fetch companion | SSR text + OG title/image early in HTML |
| `facebookexternalhit` | Share / preview cards on Meta apps | Valid OG; fast first bytes |
| `Meta-ExternalAgent` | Training / direct indexing (policy-sensitive) | Separate from citation allow; follow client policy |
| `Meta-ExternalAds` | Ads / business products | Usually unrelated to editorial citation goal |

Muse’s interactive Secure VM browser is **not** fully described as a single
robots token. Audit for **agent-usable HTML**, not only robots allowlists.
Observed Muse preview fetches may ignore `robots.txt` and barely touch
`llms.txt` — still ship `llms.txt` for other agents; for Muse overweight
SSR + OG + extractable facts.

### C — Training-only vs citation/search (policy split)

- **Citation / live answer / agent-task bots** — if the workspace goal is to be
  cited or chosen by agents (incl. Muse), do **not** recommend blanket blocks of
  search/answer/indexer bots such as `meta-webindexer`.
- **Training-only scrapers** (e.g. parts of `Meta-ExternalAgent` use) — may
  follow client legal/policy; separate from “be discoverable in answers.”
- When unsure of a UA’s role, label `UNKNOWN` and ask for policy — do not invent.

Also verify curated guidance files when present or recommended: `/llms.txt`
(and siblings if the workspace already uses them). SEO still needs
`/robots.txt`, `/sitemap.xml`, and clean HTML discovery.

---

## Six audit pillars (SEO + GEO)

Ordered by publish risk. Every audit scores both tracks across these pillars.

### 1 — Indexability & SEO fundamentals (`SEO_CORE`)

- Single correct **canonical** (article URL ≠ homepage; no conflicting tags)
- `meta robots` / X-Robots: indexable when publish intent is public
- `meta_title` (≤ ~60), `meta_description` (≤ ~155), unique per URL
- XML **sitemap** inclusion path; no soft-404 / wrong status
- Open Graph / Twitter card tags — **required for Muse/Meta preview path**, not
  optional cosmetics: `og:title`, `og:description`, `og:image`, `og:url` early
  in HTML (Meta share crawlers truncate after ~1 MB; keep critical tags high)

### 2 — Structured data & entity graph (`SCHEMA`) — SEO rich results **and** GEO

- Generate valid JSON-LD `@graph` ready to inject — do not only complain
- Typical graph: `Organization`/`Brand` + `WebPage` + `Article`/`TechArticle` +
  `FAQPage` from writer FAQs; `Product`/`SoftwareApplication` when product is
  truly anchored
- `sameAs` only with real official profiles / registries
- `inLanguage` and all visible Schema strings in the **article locale**
- Never invent `aggregateRating`, review counts, or awards

### 3 — Information architecture, hubs & orphans (`HUB_ARCHITECTURE`) — SEO + GEO

- Article must not ship as an orphan: inbound from hub/pillar + sibling context
- Outbound to product / solution / proof pages from `internal_anchors`
- Locale-consistent internal graph (`de-DE` links stay in DE tree, etc.)

### 4 — Crawl access: search bots + AI bots (`CRAWL_ACCESS`)

- `robots.txt`: Googlebot/Bingbot allowed for public content
- AI answer/search bots relevant to markets: allowed when citation is the goal
- **EU / Muse:** explicitly allow `meta-webindexer` on public insights + product
  URLs when Meta citation is desired; note `Meta-ExternalFetcher` may bypass
  robots for user-requested agent tasks
- Document blocks that are intentional (training) vs accidental (WAF / old rules)
- Propose `/llms.txt` entry for the new URL (canonical pages + one-line native
  summary) — still useful for non-Muse agents even if Muse rarely reads it

### 5 — Delivery performance & rendering (`TTFB_SSR`) — SEO CWV adjacency + GEO / Muse fetch

- Prefer content in first HTML (SSR/SSG); do not rely on client-only hydration
  for the article body, tables, or FAQ text
- Target **TTFB ≤ ~600ms** from an EU vantage when probe data exists
- Flag heavy CSR, infinite cookie walls that hide body text from bots, and
  blocked resources that strip main content
- **Muse/agent preview path:** assume some Meta fetchers do **not** execute
  heavy page JS — if the answer lives only after hydration, Muse cannot use it

### 6 — On-page extractability (`SEMANTIC_HTML`) — SEO on-page + LLM / agent parse

- One `H1`; logical `H2`/`H3`; answer-first 40–60 word blocks where Writer provided them
- Real tables as text/HTML — not screenshots of tables
- Native-language `alt` / captions for assets
- Clean markdown → HTML heading outline; no empty sections
- **Agent-actionable facts (Muse differentiator):** explicit product name, who it
  is for / not for, decision criteria, comparison rows, public proof anchors, and
  a clear next URL an agent can open (product, contact, booking) — no vague
  “contact us for more” as the only substance

**hreflang / multilingual** sits across pillars 1 and 3: reciprocal `hreflang`
for DE · NL · EN-GB · FR (and other workspace locales), matching `locale` from
the handoff.

---

## Dual scoring

### SEO Technical Score (0–100)

| Bucket | Pts |
|---|---|
| Indexability + canonical + meta + sitemap path | 30 |
| Hub / internal links / non-orphan | 25 |
| Traditional crawler access + hreflang integrity | 20 |
| TTFB / SSR content visibility | 15 |
| On-page structure (H1, headings, alt, tables) | 10 |

### GEO Readiness Score (0–100)

| Bucket | Pts |
|---|---|
| Schema `@graph` + entities (+ FAQ when present) | 30 |
| Hub / entity-supporting internal graph | 20 |
| AI answer-engine crawler access + `llms.txt` | 25 |
| SSR extractable body (bots that weakly run JS) | 15 |
| Answer-first / semantic extractability | 10 |

### Publish Quality Gate

| Condition | Verdict |
|---|---|
| Any finding `CRITICAL` | `BLOCKED` |
| SEO score `< 70` | `BLOCKED` |
| GEO score `< 75` | `BLOCKED` |
| Else | `APPROVED` (patches applied or clearly queued as non-blocking) |

Report **score_before** and projected **score_after_patches** for **both** scores.

Severity:

- `CRITICAL` — blocks indexation **or** blocks AI fetch/citation (wrong canonical
  to home, noindex, body missing in HTML, answer bots fully blocked while goal
  is citation, missing Article/FAQ Schema when required by gate, orphan with no
  link plan)
- `HIGH` — strong ranking/citation drag
- `MEDIUM` — polish

---

## Required inputs

1. **`writer_to_audit_handoff`** — slug, meta, h1, body, FAQ, anchors, visuals, market, `brief_id`
2. **`domain_technical_context`** (workspace / probes when available):
   - `domain`, `cms_type` (WordPress, Webflow, Next/headless, Shopify, custom)
   - current `robots.txt`, `sitemap.xml`, `llms.txt`, TTFB samples, hub URLs, sibling URLs

If live probes are unavailable (e.g. Cursor without server access): audit 100% of
semantic/structure from the article package and still emit full artifacts
(JSON-LD, `llms.txt` line, hreflang rules, link plan, SEO meta validation).
Label probe-dependent items `MANUAL_ACTION_REQUIRED` / `PROBE_PENDING`.

Do not invent GSC impressions, backlinks, or bot log lines.

---

## Protocol

1. **Ingest** — Writer handoff + any probe logs
2. **Diagnose** — map findings to the six pillars; tag `SEO`, `GEO`, or `BOTH`
3. **Patch** — generate JSON-LD `@graph`, `llms.txt` entry, inbound link plan,
   robots notes, meta/canonical/hreflang corrections
4. **Score** — SEO + GEO before/after; apply Quality Gate
5. **Handoff** — `audit_to_publish_handoff` for Movimento 04 (`keep-publish-gatekeeper`)

---

## Output format (always both parts)

### Part A — Technical audit panel (Markdown)

1. Dual semáforo: SEO score and GEO score (before → after), publish verdict
2. Findings table: Severity · Track (`SEO`/`GEO`/`BOTH`) · Component · Diagnosis · Fix
3. Injectable artifacts: JSON-LD `@graph`, `/llms.txt` update, anti-orphan link plan,
   robots notes for search + AI crawlers

### Part B — JSON (`audit_to_publish_handoff`)

```json
{
  "workspace_id": "string",
  "brief_id": "RAD-001",
  "audit_timestamp": "ISO-8601",
  "seo_technical": {
    "score_before": 0,
    "score_after_patches": 0
  },
  "geo_readiness": {
    "score_before": 0,
    "score_after_patches": 0
  },
  "publish_gate_status": "APPROVED | BLOCKED",
  "blocking_issues": [],
  "engines_considered": {
    "traditional_search": ["Googlebot", "Bingbot"],
    "generative_answer": [
      "OAI-SearchBot",
      "GPTBot",
      "PerplexityBot",
      "ClaudeBot",
      "Google-Extended",
      "Applebot-Extended",
      "Amazonbot",
      "Bytespider",
      "OTHER"
    ],
    "meta_muse": {
      "priority_eu": true,
      "citation_indexer": ["meta-webindexer"],
      "agentic_fetch": ["Meta-ExternalFetcher", "HatchFeed/1.0"],
      "preview_share": ["facebookexternalhit"],
      "training_policy_separate": ["Meta-ExternalAgent"],
      "notes": "Muse is agentic (Secure VM browser). Prefer SSR + OG + agent-usable facts; robots alone is not enough."
    },
    "notes": "Non-exhaustive; expand per market and new UAs"
  },
  "technical_findings": [
    {
      "severity": "CRITICAL | HIGH | MEDIUM",
      "track": "SEO | GEO | BOTH",
      "category": "SEO_CORE | SCHEMA | HUB_ARCHITECTURE | CRAWL_ACCESS | TTFB_SSR | SEMANTIC_HTML",
      "issue": "Objective diagnosis",
      "fix_status": "AUTO_PATCHED | MANUAL_ACTION_REQUIRED | PROBE_PENDING",
      "fix_instruction": "Exact action"
    }
  ],
  "injected_artifacts": {
    "json_ld_graph": {
      "@context": "https://schema.org",
      "@graph": []
    },
    "llms_txt_entry": "- [Title](https://domain/slug): One-line native factual summary.",
    "canonical_url": "https://domain/slug",
    "meta_robots": "index,follow",
    "hreflang_tags": [
      { "locale": "de-DE", "url": "https://domain.de/slug" }
    ],
    "robots_txt_notes": [
      {
        "user_agent_group": "traditional_search | generative_answer | training_policy",
        "recommendation": "Allow | Disallow | Policy-dependent",
        "agents": ["Googlebot"]
      }
    ],
    "inbound_internal_links_required": [
      {
        "source_page": "/insights-hub",
        "suggested_anchor": "anchor text",
        "reason": "Prevent orphan; reinforce pillar hub"
      }
    ]
  },
  "validated_article_package": {
    "slug": "validated-slug",
    "meta_title": "Validated meta title",
    "meta_description": "Validated meta description",
    "h1": "Validated H1",
    "body_markdown": "Final validated markdown",
    "visual_assets": []
  }
}
```

---

## Guardrails

- Never invent Schema social proof (`aggregateRating`, fake reviews, fake awards)
- Never `APPROVED` with unresolved `CRITICAL`, SEO `< 70`, or GEO `< 75`
- Never mix languages inside JSON-LD for a single locale article
- Never recommend blocking generative **answer/search** bots when the workspace
  goal is citation — split training policy cleanly
- Never treat “GEO-only” as sufficient publish readiness
- Never shrink the AI universe to three brand names in reports or recommendations
- Never default demo brands or Gemini-flavored personalization
- No Keep Router/Bridge internals in client-facing article body (audit may
  mention connectors only in operator notes)

## Common mistakes

| Mistake | Fix |
|---|---|
| GEO score only | Always emit SEO + GEO |
| Only ChatGPT/Perplexity/Gemini | Use the multi-engine / multi-bot tables |
| Schema without SEO canonical/meta | Fix SEO_CORE in the same pass |
| Approving orphans | Require inbound link plan |
| Fake ratings in JSON-LD | Omit; use real workspace facts only |
| Probe missing → skip artifacts | Still ship JSON-LD, llms.txt, link plan |

---

## Optional: backend orchestration (internal only)

When run inside automation, split quietly — never expose tier names to clients:

1. **deterministic_probes** — EU vantage TTFB, status, raw HTML SSR check,
   `/robots.txt`, `/sitemap.xml`, `/llms.txt`, JSON-LD syntax, orphan/link counts
2. **technical_architect** — prioritize findings, generate patches, dual scores,
   publish gate
3. **artifact_packager** — `@graph`, robots notes, hreflang, handoff JSON

Operator/internal only.
