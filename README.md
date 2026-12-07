# 🧩 keep — SEO, GEO & Crawl Intelligence

Projeto separado da Avalon. Abra um **projeto novo no Lovable** a partir de `https://github.com/mathavalon/keep`. Não conecte o Lovable da Avalon e não use o banco dela.

O Lovable cria o Supabase deste repositório e aplica as migrations em `supabase/migrations`. A entrada `/` é a homepage de captura. O login fica em `/login`. Visão geral, radar, editor e as outras telas ficam em `/app` e só abrem com o e-mail confirmado.



Motor e painel unificado inspirado em **OpenSEO** + **CrawlSEO**, com identidade visual **keep**, cobrindo **Adfert**, **Intrivia** e dogfood **Avalon**.

Abrir o painel na Avalon: `/painel.html?brand=avalon`

## 📂 Estrutura da Pasta `Keep`

- `public/keep-app.js` — Homepage, login e telas internas no design system novo (workspaces Adfert / Intrivia / Avalon).
- `public/painel.html` — Radar SEO/GEO operacional com KB embutida (inclui brand `avalon`).
- `src/main.tsx` — Liga o login e a captura de leads ao Supabase deste projeto.
- `supabase/migrations/` — Banco próprio do Keep, incluindo os contatos da homepage.
- `harvest_live_data.py` — Coletor ao vivo (Google Autocomplete Brasil + métricas de TTFB/payload + WP-JSON agro).
- `enrich_kb.py` — Analisador On-Page (palavras, `H2`/`H3`, links de produto, funil e prompts GEO).
- `indexer_cli.py` — Utilitário de linha de comando (`--stats`, `--sync-live`).
- `scripts/inject_avalon_workspace.py` — Reinjeta o seed Avalon no painel.
- `data/avalon_workspace.json` — Seed tipado do workspace Avalon (pilares, pautas, prompts, audit).
- `data/knowledge_base.json` & `data/seo_geo_agro.db` — Base consolidada Multi-Cliente.
- `templates/hermes-avalon-insights.md` — Contrato Hermes (template de blog) da Avalon.
- `reports/` — Auditorias Adfert, Intrivia e Avalon.
