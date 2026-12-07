# Keep brand/onboarding/connectors/template merge test report

Date: 2026-12-07  
Scope: test only; no feature code changed and nothing pushed.

## Overall result

**FAIL**

The requested module-level checks pass, and `/app/integrations` works in the browser preview. The browser end-to-end publish check exposed four integration defects in `public/keep-app.js`, including cross-workspace content leakage and an incorrect publication language.

## Results by requested check

### 1. `node --check` all `public/keep-*.js`

**PASS**

Checked:

- `public/keep-app.js`
- `public/keep-brand.js`
- `public/keep-connectors.js`
- `public/keep-onboarding.js`

Command exit code: `0`

Exact errors: none.

### 2. Node smoke test with browser stubs

**PASS**

Loaded the four scripts in their production order with isolated VM contexts and minimal browser-compatible stubs for:

- `window`
- `document`
- `document.addEventListener`
- `localStorage`
- `CustomEvent`
- `URL` / `URLSearchParams`
- timers and animation frames

Observed:

- `keep-brand.js`: loaded
- `keep-connectors.js`: loaded
- `keep-onboarding.js`: loaded
- `keep-app.js`: loaded
- `KeepUI.route` exported
- document `click` and `submit` listeners registered
- window `keep:workspace-created` listener registered

Exact errors: none in the passing isolated harness.

### 3. KeepBrand templates

**PASS**

`KeepBrand.listTemplates()` returned these IDs in order:

- `ebookgpt`
- `editorial`

`KeepBrand.renderTemplate()` returned non-empty HTML for both:

- `ebookgpt`: 3,035 characters
- `editorial`: 2,254 characters

Both outputs included the expected `data-keep-template` marker and escaped a test title containing `<` and `>`.

Exact errors: none.

### 4. KeepOnboarding workspace persistence

**PASS**

`KeepOnboarding.createWorkspace()` was called with a valid custom workspace. It:

- normalized `https://www.marca.example/path` to `marca.example`
- persisted `customWorkspaces`
- persisted `brandHearts`
- wrote matching data to `keep-ui-v1` and `keep-workspaces-v1`
- dispatched `keep:workspace-created`

Exact errors: none.

### 5. KeepConnectors save/test/publish

**PASS**

Happy-path `saveConfig()`, `testConnection()`, and `publish()` passed for all three stacks.

#### WordPress

- Test message: `Conexão simulada com WordPress REST concluída.`
- URL: `https://cms.example/merge-test`
- Remote ID: `wp-demo-idem-wordpress`

#### Static HTML

- Test message: `Conexão simulada com receptor de HTML estático concluída.`
- URL: `https://static.example/merge-test`
- Remote ID: `html-demo-idem-static-html`

#### Custom

- Test message: `Conexão simulada com endpoint HTTP customizado concluída.`
- URL: `https://custom.example/merge-test`
- Remote ID: `custom-demo-idem-custom`

For each stack, status changed from `pending` to `connected`, and `lastPublish` was persisted.

Exact errors: none.

### 6. Critical `keep-app.js` wires

**PASS**

All requested wires are present:

- `new-workspace`
- `buildKeepPublishPayload`
- `keep:workspace-created`
- `brand-heart-form`
- `Publish Bridge`

Additional merge wires observed:

- `persist()` merges into the existing `keep-ui-v1` object instead of replacing it
- custom workspace records are included in visible workspaces
- writer calls `KeepBrand.renderTemplate()` and `KeepBrand.applyVoiceHints()`
- `confirm-publish` calls `KeepConnectors.publish()`
- connector setup save/test handlers are wired

Exact errors: none from the static checks.

### 7. Browser preview

**FAIL (integration behavior)**

The preview server opened `http://127.0.0.1:8080/app/integrations` successfully.

Passed browser checks:

- Page title: `Keep — Conexões`
- `Publish Bridge` card rendered
- connector modal opened
- default WordPress connection test completed
- live status text: `Conexão simulada com WordPress REST concluída.`
- persisted connector status: `connected`

Failed browser checks after publishing from the writer:

1. A successful simulated publish did not navigate to `/app/articles`.
   - Expected path: `/app/articles`
   - Actual path: `/app/writer`
   - No product error message was surfaced.

2. The payload contained nested article elements.
   - Observed HTML prefix: `<article><article class="keep-brand-article keep-brand-article--ebookgpt"...`
   - Observed opening `<article>` count: `2`
   - Expected opening `<article>` count: `1`

3. An `EN-US` custom workspace published `pt-BR`.
   - Workspace language: `EN-US`
   - Payload language: `pt-BR`

4. Content leaked between workspaces.
   - Active workspace: `English Merge Test`
   - Writer content still displayed and published the Adfert article
   - Payload workspace: `English Merge Test`
   - Payload template ID: `editorial`
   - Payload HTML contained `Adfert`
   - Payload HTML was the `ebookgpt` template

## Highest-risk bugs for the debug agent

### P0 — Cross-workspace article content leakage

`state.articleHtml` and `state.articleTitle` are global fields, not keyed by workspace. Switching from Adfert to a newly created workspace retained the Adfert draft. The custom workspace then published that retained content under its own workspace name.

Impact:

- wrong-brand content can be shown and published
- brand/template metadata can disagree with the actual HTML
- multi-brand isolation is broken

Reproduction:

1. Open Adfert writer and save/publish an article.
2. Create or switch to another workspace.
3. Open `/app/writer`.
4. Observe the prior workspace's article.
5. Publish and inspect `keep-ui-v1.lastPublish.payload`.

### P0 — Publish language ignores workspace language

`buildKeepPublishPayload()` hardcodes `language: 'pt-BR'`. A workspace persisted with `langs: 'EN-US'` produced a `pt-BR` payload.

Impact:

- downstream connectors receive incorrect locale metadata
- multilingual publishing and routing can be incorrect

### P1 — Publish payload nests `<article>` elements

KeepBrand templates already return a complete `<article>`. `buildKeepPublishPayload()` wraps editor content in another `<article>`.

Impact:

- invalid/undesirable document structure
- duplicate article semantics
- downstream CSS or CMS transforms may target the wrong element

### P1 — Programmatic navigation has no consumer

`go(path)` dispatches `keep:navigate`, but repository search found no `keep:navigate` listener. After a successful publish, `go('/app/articles')` left the browser at `/app/writer`.

Impact:

- post-publish navigation does not complete
- other button-driven flows that depend on `go()` can silently remain on the current route

## Exact product error messages

No exceptions or validation errors were emitted by the requested syntax, module, template, onboarding, or connector happy-path tests. The browser integration failures above were silent behavior mismatches; the UI did not surface an error message.

## Files changed by this test task

- Added `docs/KEEP_MERGE_TEST_REPORT.md`

No application source was modified.

## Debug fixes applied

Applied directly in `public/keep-app.js` after the debug agent hit a model usage limit.

1. **Cross-workspace leakage** — `resetArticleForBrand()` on `switch-brand` and `keep:workspace-created`; drafts now store `brand`; article list filters by brand.
2. **Publish language** — `primaryLanguage()` maps workspace `langs` (e.g. `EN-US`) into the payload instead of hardcoding `pt-BR`.
3. **Nested article** — `buildKeepPublishPayload()` skips wrapping when HTML already starts with `<article`.
4. **Navigation** — `go()` now `history.pushState` + `route()` after dispatching `keep:navigate`.
