# Keep — Brand · Publish · Templates (contrato compartilhado)

## Objetivos
1. Onboarding de **nova marca/workspace** dentro do painel.
2. Bridge simples Keep ↔ site (WordPress, HTML estático, custom HTTP) para publicar artigo.
3. **Brand Heart** (voz + imagem + template) por marca; templates de artigo 1 e 2.

## Persistência (protótipo)
- `localStorage` chave `keep-ui-v1` (já existe) + extensão:
  - `customWorkspaces: { [name]: WorkspaceRecord }`
  - `brandHearts: { [name]: BrandHeart }`
  - `connectors: { [name]: ConnectorConfig }`

## WorkspaceRecord
```json
{
  "name": "Marca",
  "domain": "marca.com",
  "stack": "wordpress|static-html|custom",
  "langs": "PT-BR",
  "templateId": "ebookgpt|editorial",
  "createdAt": "ISO"
}
```

## BrandHeart (“coração de copy / design system editorial”)
```json
{
  "voice": {
    "tone": "direto, técnico, sem jargão vazio",
    "person": "você",
    "forbidden": ["travessão longo", "promessas milagrosas"],
    "cta": "próximo passo concreto"
  },
  "imagery": {
    "style": "foto real / produto / editorial clean",
    "ratio": "16:9",
    "palette": ["#221C7A", "#4B6BFB", "#F6F7FB"]
  },
  "templateId": "ebookgpt"
}
```

## ConnectorConfig (Keep Bridge)
```json
{
  "stack": "wordpress|static-html|custom",
  "endpoint": "https://marca.com/wp-json/keep/v1/publish",
  "siteKey": "demo-key",
  "mode": "draft|publish",
  "status": "connected|pending|error"
}
```

### Payload de publish (`KeepPublishPayload`)
```json
{
  "v": 1,
  "workspace": "Marca",
  "slug": "titulo-do-artigo",
  "title": "...",
  "excerpt": "...",
  "html": "<article>...</article>",
  "templateId": "ebookgpt",
  "language": "pt-BR",
  "mode": "draft",
  "idempotencyKey": "uuid"
}
```

Resposta esperada: `{ ok: true, url?: string, remoteId?: string, error?: string }`

No protótipo: simular publish local (toast + status no draft). Documentar bridge real em `docs/keep-bridge-stub.md`.

## Templates
### Template 1 — `ebookgpt` (ordem Hermes/EbookGPT)
Abertura (2 p) → GIF+legenda → H2 → blockquote → H2+tabela → H2+lista → imagem → insight → callout → H2 fecho → H2 SEO → H3 continue → H3 refs.

### Template 2 — `editorial` (Carsales-like)
Dek/lead → **The News** → **The Key Details** (bullets) → **The Finer Details** (corpo longo) → **The Road Ahead** → FAQ curto opcional → preço/specs se houver.

## APIs window (scripts clássicos, sem bundler)
- `window.KeepOnboarding` — wizard UI + `createWorkspace(data)`
- `window.KeepConnectors` — `getConfig`, `saveConfig`, `testConnection`, `publish(payload)`
- `window.KeepBrand` — `getHeart`, `saveHeart`, `renderTemplate(id, ctx)`, `listTemplates()`

## Wire em keep-app.js (orquestrador, após módulos)
- Botão “Nova marca” no modal de workspace
- Tela Conexões usa KeepConnectors
- Writer usa KeepBrand para montar HTML e Publish chama KeepConnectors
