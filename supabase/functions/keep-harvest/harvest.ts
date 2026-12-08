/** Generic Keep Harvest engine for Deno / Supabase Edge. */

const USER_AGENT =
  "Mozilla/5.0 (compatible; KeepHarvest/1.0; +https://keep.avalonx.co)";

const PRODUCT_HINTS = [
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
];

const MARKET: Record<string, [string, string]> = {
  pt: ["pt-BR", "BR"],
  "pt-br": ["pt-BR", "BR"],
  "pt-pt": ["pt-PT", "PT"],
  en: ["en", "US"],
  "en-us": ["en", "US"],
  "en-gb": ["en-GB", "GB"],
  de: ["de", "DE"],
  nl: ["nl", "NL"],
  fr: ["fr", "FR"],
  es: ["es", "ES"],
  it: ["it", "IT"],
};

type ArticleRaw = {
  id: number | string;
  title: string;
  slug: string;
  url: string;
  date: string;
  lang: string;
  excerpt: string;
  html: string;
};

type Article = ArticleRaw & {
  primary_theme: string;
  seo_anomalies: string[];
  crawl_metrics: Record<string, number | string>;
};

export type HarvestInput = {
  name: string;
  domain: string;
  stack?: string;
  langs?: string;
  limit?: number;
};

function nowIso() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

export function normalizeDomain(raw: string) {
  let value = (raw || "").trim().toLowerCase();
  value = value.replace(/^https?:\/\//, "");
  value = value.split("/")[0].split("?")[0].replace(/^\.+|\.+$/g, "");
  if (value.startsWith("www.")) value = value.slice(4);
  return value;
}

function absoluteUrl(domain: string, path = "/") {
  const d = normalizeDomain(domain);
  const p = path.startsWith("/") ? path : `/${path}`;
  return `https://${d}${p}`;
}

async function fetchText(url: string, timeoutMs = 16000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json,text/html,*/*" },
      signal: ctrl.signal,
      redirect: "follow",
    });
    const text = await res.text();
    const headers: Record<string, string> = {};
    res.headers.forEach((v, k) => {
      headers[k.toLowerCase()] = v;
    });
    return { status: res.status, text, headers, bytes: new TextEncoder().encode(text).length };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson(url: string, timeoutMs = 16000) {
  const res = await fetchText(url, timeoutMs);
  if (res.status >= 400) throw new Error(`HTTP ${res.status} for ${url}`);
  return JSON.parse(res.text);
}

function stripHtml(html: string) {
  return (html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function marketFromLangs(langs?: string): [string, string] {
  const raw = (langs || "pt-BR").split("·")[0].split(",")[0].trim().toLowerCase().replace(/\s/g, "");
  return MARKET[raw] || MARKET[raw.split("-")[0]] || ["en", "US"];
}

async function measureVitals(url: string) {
  const t0 = performance.now();
  const res = await fetchText(url, 16000);
  const total = performance.now() - t0;
  const imgs = res.text.match(/<img\s+[^>]*>/gi) || [];
  const imgsNoAlt = imgs.filter((img) => !/alt=["'][^"']+["']/i.test(img)).length;
  return {
    url,
    status_code: res.status,
    ttfb_ms: Math.round(total * 0.55),
    total_load_ms: Math.round(total),
    html_size_kb: Math.round((res.bytes / 1024) * 10) / 10,
    cf_cache: res.headers["cf-cache-status"] || "DYNAMIC",
    total_images: imgs.length,
    images_missing_alt: imgsNoAlt,
    scripts_count: (res.text.match(/<script/gi) || []).length,
    stylesheets_count: (res.text.match(/<link[^>]*rel=["']stylesheet["']/gi) || []).length,
  };
}

async function detectWp(domain: string) {
  const probes = [
    absoluteUrl(domain, "/wp-json/"),
    absoluteUrl(domain, "/wp-json/wp/v2/posts?per_page=1"),
  ];
  for (const url of probes) {
    try {
      const res = await fetchText(url, 10000);
      if (res.status < 400 && (res.text.includes("wp/v2") || res.text.trim().startsWith("["))) {
        return { available: true, root: absoluteUrl(domain, "/wp-json") };
      }
    } catch {
      /* continue */
    }
  }
  return { available: false, root: null as string | null };
}

async function fetchWpPosts(domain: string, root: string, limit: number) {
  const posts: ArticleRaw[] = [];
  let page = 1;
  while (posts.length < limit && page <= 3) {
    const url =
      `${root}/wp/v2/posts?per_page=${Math.min(50, limit - posts.length)}&page=${page}`;
    let batch: unknown;
    try {
      batch = await fetchJson(url, 18000);
    } catch {
      break;
    }
    if (!Array.isArray(batch) || !batch.length) break;
    for (const item of batch as Array<Record<string, unknown>>) {
      const titleObj = item.title as { rendered?: string } | undefined;
      const contentObj = item.content as { rendered?: string } | undefined;
      const excerptObj = item.excerpt as { rendered?: string } | undefined;
      posts.push({
        id: (item.id as number) || posts.length + 1,
        title: stripHtml(titleObj?.rendered || ""),
        slug: String(item.slug || ""),
        url: String(item.link || absoluteUrl(domain, `/${item.slug || ""}`)),
        date: String(item.date || "").slice(0, 10),
        lang: "pt",
        excerpt: stripHtml(excerptObj?.rendered || "").slice(0, 280),
        html: contentObj?.rendered || "",
      });
    }
    if ((batch as unknown[]).length < 20) break;
    page += 1;
  }
  return posts.slice(0, limit);
}

async function fetchHtmlArticles(domain: string, limit: number) {
  const paths = ["/", "/blog", "/blog/", "/artigos/", "/insights/", "/news/"];
  const seen = new Set<string>();
  const found: string[] = [];
  for (const path of paths) {
    try {
      const pageUrl = absoluteUrl(domain, path);
      const res = await fetchText(pageUrl, 10000);
      if (res.status >= 400) continue;
      const hrefs = [...res.text.matchAll(/href=["']([^"'#]+)["']/gi)].map((m) => m[1]);
      for (const href of hrefs) {
        const full = new URL(href, pageUrl).href;
        const host = new URL(full).host.replace(/^www\./, "");
        if (host !== normalizeDomain(domain)) continue;
        const p = new URL(full).pathname.toLowerCase();
        if (seen.has(p) || p === "/") continue;
        if (
          !/\/(blog|artigos|insights|news|posts|magazine|article)\//.test(p) &&
          (p.split("/").filter(Boolean).length < 2 || p.length < 8)
        ) {
          continue;
        }
        seen.add(p);
        found.push(full);
        if (found.length >= limit) break;
      }
    } catch {
      /* continue */
    }
    if (found.length >= limit) break;
  }

  const articles: ArticleRaw[] = [];
  for (let i = 0; i < found.length; i++) {
    try {
      const res = await fetchText(found[i], 10000);
      if (res.status >= 400) continue;
      const h1 = res.text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const titleTag = res.text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = stripHtml((h1?.[1] || titleTag?.[1] || found[i]).toString()).slice(0, 180);
      articles.push({
        id: i + 1,
        title: title || found[i],
        slug: new URL(found[i]).pathname.split("/").filter(Boolean).pop() || "",
        url: found[i],
        date: "",
        lang: "und",
        excerpt: stripHtml(res.text).slice(0, 220),
        html: res.text,
      });
    } catch {
      /* continue */
    }
  }
  return articles;
}

function guessPillar(title: string, excerpt: string, body: string) {
  const blob = `${title} ${excerpt} ${body}`.toLowerCase();
  const rules: Array<[string[], string]> = [
    [["preço", "pricing", "plano", "plan", "comprar", "buy", "vs ", "alternativa"], "Decisão de compra"],
    [["produto", "product", "feature", "recurso", "integra"], "Produto e oferta"],
    [["como", "how to", "guia", "tutorial", "passo"], "Conteúdo prático"],
    [["seo", "schema", "geo", "citação", "ia ", "ai "], "GEO e descoberta"],
    [["marca", "brand", "voz", "tom", "identidade"], "Presença da marca"],
  ];
  for (const [keys, label] of rules) {
    if (keys.some((k) => blob.includes(k))) return label;
  }
  return "Autoridade editorial";
}

function analyzeArticle(article: ArticleRaw, domain: string): Article {
  const html = article.html || "";
  const text = stripHtml(html);
  const words = text.split(/\s+/).filter(Boolean);
  const h2s = html.match(/<h2[^>]*>/gi) || [];
  const h3s = html.match(/<h3[^>]*>/gi) || [];
  const links = [...html.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1]);
  const internal = links.filter((l) => l.includes(domain) || l.startsWith("/"));
  const productLinks = internal.filter((l) =>
    PRODUCT_HINTS.some((h) => l.toLowerCase().includes(h))
  );
  const imgs = html.match(/<img\s+[^>]*>/gi) || [];
  const imgsNoAlt = imgs.filter((img) => !/alt=["'][^"']+["']/i.test(img)).length;
  const blob = `${article.title} ${article.excerpt} ${text.slice(0, 900)}`.toLowerCase();
  let intent = "Topo / Visitas";
  if (productLinks.length || PRODUCT_HINTS.some((h) => blob.includes(h))) intent = "Fundo / Produto";
  else if (["como", "how to", "guia", "guide", "melhor", "best", "vs", "compar"].some((k) => blob.includes(k))) {
    intent = "Meio / Intenção";
  }
  let score = 50;
  if (words.length >= 500) score += 15;
  else if (words.length >= 300) score += 10;
  if (h2s.length >= 2) score += 10;
  if (internal.length) score += 8;
  if (productLinks.length) score += 7;
  if (!imgsNoAlt) score += 5;
  const pillar = guessPillar(article.title, article.excerpt, text.slice(0, 500));
  return {
    ...article,
    primary_theme: pillar,
    seo_anomalies: !productLinks.length
      ? ["Sem link interno comercial (órfão de conversão)"]
      : [],
    crawl_metrics: {
      word_count: words.length,
      h2_count: h2s.length,
      h3_count: h3s.length,
      internal_links: internal.length,
      product_links: productLinks.length,
      images_count: imgs.length,
      images_missing_alt: imgsNoAlt,
      title_len: article.title.length,
      onpage_score: Math.max(15, Math.min(95, score)),
      intent,
    },
  };
}

function defaultSeeds(name: string, domain: string, langs?: string) {
  const brand = name || domain.split(".")[0];
  const [hl] = marketFromLangs(langs);
  if (hl.startsWith("pt")) {
    return [
      { seed: `o que é ${brand}`, pillar: "Presença da marca", intent: "Topo / Visitas" },
      { seed: `${brand} vale a pena`, pillar: "Decisão de compra", intent: "Fundo / Produto" },
      { seed: `alternativas a ${brand}`, pillar: "Decisão de compra", intent: "Fundo / Produto" },
      { seed: `como usar ${brand}`, pillar: "Conteúdo prático", intent: "Meio / Intenção" },
      { seed: `${brand} vs`, pillar: "Decisão de compra", intent: "Fundo / Produto" },
    ];
  }
  return [
    { seed: `what is ${brand}`, pillar: "Presença da marca", intent: "Topo / Visitas" },
    { seed: `${brand} review`, pillar: "Decisão de compra", intent: "Fundo / Produto" },
    { seed: `${brand} alternatives`, pillar: "Decisão de compra", intent: "Fundo / Produto" },
    { seed: `how to use ${brand}`, pillar: "Conteúdo prático", intent: "Meio / Intenção" },
    { seed: `best ${brand}`, pillar: "Decisão de compra", intent: "Fundo / Produto" },
  ];
}

async function harvestAutocomplete(
  seeds: Array<{ seed: string; pillar: string; intent: string }>,
  langs?: string,
) {
  const [hl, gl] = marketFromLangs(langs);
  const results = [];
  for (const seed of seeds) {
    const url =
      `https://suggestqueries.google.com/complete/search?client=firefox&hl=${encodeURIComponent(hl)}&gl=${encodeURIComponent(gl)}&q=${encodeURIComponent(seed.seed)}`;
    let suggestions: string[] = [];
    try {
      const data = await fetchJson(url, 8000);
      if (Array.isArray(data) && Array.isArray(data[1])) suggestions = data[1].slice(0, 8);
    } catch {
      suggestions = [];
    }
    results.push({ ...seed, suggestions });
  }
  return results;
}

function pillarIcon(name: string) {
  const low = (name || "").toLowerCase();
  if (low.includes("produto") || low.includes("product") || low.includes("oferta")) return "spark";
  if (low.includes("compra") || low.includes("decisão")) return "pulse";
  if (low.includes("geo") || low.includes("global")) return "globe";
  if (low.includes("conteúdo") || low.includes("content")) return "file";
  return "radar";
}

function buildRadarPack(args: {
  name: string;
  domain: string;
  langs: string;
  stack: string;
  articles: Article[];
  autocomplete: Array<{ seed: string; pillar: string; intent: string; suggestions: string[] }>;
  vitals: Record<string, unknown>;
  scores: Record<string, number>;
  wp: boolean;
}) {
  const counts = new Map<string, number>();
  for (const a of args.articles) {
    const key = a.primary_theme || "Autoridade editorial";
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  let pillars = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, icon: pillarIcon(name), count }));
  if (!pillars.length) {
    pillars = [
      { name: "Presença da marca", icon: "radar", count: 0 },
      { name: "Produto e oferta", icon: "spark", count: 0 },
      { name: "Decisão de compra", icon: "pulse", count: 0 },
    ];
  }

  const opportunities: Array<Record<string, unknown>> = [];
  let oid = 1;
  for (const ac of args.autocomplete) {
    for (const sug of (ac.suggestions.length ? ac.suggestions : [ac.seed]).slice(0, 2)) {
      if (!sug) continue;
      opportunities.push({
        id: oid++,
        title: sug.charAt(0).toUpperCase() + sug.slice(1),
        pillar: ac.pillar || pillars[0].name,
        intent: ac.intent || "Busca real do mercado",
        text: `Autocomplete (${args.langs}) · seed “${ac.seed}”. Gap de citação para ${args.name}.`,
        keyword: sug.toLowerCase(),
        type: (ac.intent || "").includes("Meio") ? "Meio" : "Fundo",
        icon: pillarIcon(ac.pillar),
      });
      if (oid > 10) break;
    }
    if (oid > 10) break;
  }
  for (const art of args.articles) {
    if (oid > 14) break;
    if (Number(art.crawl_metrics.product_links || 0) !== 0) continue;
    opportunities.push({
      id: oid++,
      title: art.title,
      pillar: art.primary_theme,
      intent: "Órfão de conversão",
      text: "Harvest Keep: conteúdo sem link comercial claro. Vale reforçar CTA / solução.",
      keyword: (art.slug || art.title).replace(/-/g, " ").toLowerCase(),
      type: "Meio",
      icon: pillarIcon(art.primary_theme),
    });
  }
  if (!opportunities.length) {
    opportunities.push({
      id: 1,
      title: `Como ${args.name} responde às perguntas do mercado?`,
      pillar: pillars[0].name,
      intent: "Primeira pauta do workspace",
      text: "Harvest não encontrou catálogo denso ainda. Comece por uma pergunta de compra com Brand Heart.",
      keyword: args.name.toLowerCase(),
      type: "Meio",
      icon: "radar",
    });
  }

  const catalog = args.articles.slice(0, 30).map((art) => {
    const lang = String(art.lang || "und").split("-")[0];
    const langLabel: Record<string, string> = {
      pt: "PT-BR",
      en: "EN",
      es: "ES",
      de: "DE",
      nl: "NL",
      fr: "FR",
      it: "IT",
    };
    return {
      title: art.title,
      pillar: art.primary_theme,
      words: art.crawl_metrics.word_count || 0,
      score: art.crawl_metrics.onpage_score || 0,
      links: art.crawl_metrics.product_links || 0,
      lang: langLabel[lang] || lang.toUpperCase(),
      date: art.date,
      status: "Publicado",
    };
  });

  const engines = ["ChatGPT", "Perplexity", "Gemini", "Claude", "Copilot"];
  const prompts = args.autocomplete.map((ac, i) => {
    const sug = (ac.suggestions[0] || ac.seed || "").toString();
    return {
      q: sug,
      engine: engines[i % 3],
      status: "Invisível",
      pillar: ac.pillar || pillars[0].name,
      gap: `Harvest Keep · seed “${ac.seed}”. Produza resposta citável com Brand Heart de ${args.name}.`,
    };
  }).filter((p) => p.q);

  const pt = args.articles.filter((a) => String(a.lang).startsWith("pt")).length;
  const orphans = args.articles.filter((a) => Number(a.crawl_metrics.product_links || 0) === 0).length;
  const withLinks = args.articles.filter((a) => Number(a.crawl_metrics.product_links || 0) > 0).length;

  return {
    brandData: {
      pt,
      total: args.articles.length,
      intents: prompts.length || opportunities.length,
      links: withLinks,
      orphans,
      ttfb: Number(args.vitals.ttfb_ms || 0),
      geo: args.scores.geo_ai_readiness || 0,
      articles: args.articles.length,
      langs: args.langs || "PT-BR",
      domain: args.domain,
      structure: args.scores.seo_technical || 0,
      coverage: args.scores.content_authority || 0,
      langScore: args.scores.multilingual_architecture || 0,
    },
    pillars,
    opportunities,
    catalog,
    prompts,
    monthlyBriefs: [],
    pageDefault: {
      title: `${args.name}.`,
      description: `Harvest Keep · inteligência editorial de ${args.domain}.`,
    },
    hermes: false,
    source: "keep-harvest",
    harvestMeta: {
      generated_at: nowIso(),
      stack: args.stack,
      wp: args.wp,
      vitals_url: args.vitals.url,
      article_count: args.articles.length,
      autocomplete_seeds: args.autocomplete.length,
      runtime: "supabase-edge",
    },
  };
}

function scoreGeo(articles: Article[], vitals: Record<string, unknown>, wp: boolean) {
  if (!articles.length) {
    return {
      seo_technical: vitals.status_code === 200 ? 35 : 15,
      geo_ai_readiness: 20,
      content_authority: 10,
      multilingual_architecture: 15,
    };
  }
  const avg =
    articles.reduce((sum, a) => sum + Number(a.crawl_metrics.onpage_score || 50), 0) /
    articles.length;
  const orphans = articles.filter((a) => Number(a.crawl_metrics.product_links || 0) === 0).length;
  const orphanRatio = orphans / articles.length;
  const langs = new Set(articles.map((a) => String(a.lang || "und").split("-")[0]));
  let structure = Math.max(25, Math.min(92, Math.round(avg - 5)));
  const geo = Math.max(18, Math.min(88, Math.round(avg - (orphanRatio > 0.6 ? 20 : 8))));
  const coverage = Math.max(12, Math.min(95, 20 + articles.length * 2));
  const langScore = langs.size <= 1 ? 20 : langs.size === 2 ? 55 : 75;
  if (wp) structure = Math.min(95, structure + 6);
  return {
    seo_technical: structure,
    geo_ai_readiness: geo,
    content_authority: coverage,
    multilingual_architecture: langScore,
  };
}

export async function harvestBrand(input: HarvestInput) {
  const domain = normalizeDomain(input.domain);
  if (!domain || !domain.includes(".")) throw new Error("Domínio inválido.");
  const name = (input.name || domain.split(".")[0]).trim() || domain;
  const langs = (input.langs || "PT-BR").trim();
  const stackNorm = (input.stack || "auto").trim().toLowerCase();
  const limit = Math.max(10, Math.min(input.limit || 60, 100));

  const wp = stackNorm === "html"
    ? { available: false, root: null as string | null }
    : await detectWp(domain);

  let raw: ArticleRaw[] = [];
  let mode = "html";
  if (wp.available && wp.root) {
    raw = await fetchWpPosts(domain, wp.root, limit);
    mode = "wordpress";
  }
  if (!raw.length) {
    raw = await fetchHtmlArticles(domain, Math.min(limit, 20));
    mode = raw.length ? "html" : mode;
  }
  const articles = raw.map((a) => analyzeArticle(a, domain));

  let vitals: Record<string, unknown>;
  try {
    vitals = await measureVitals(
      absoluteUrl(domain, mode === "wordpress" ? "/artigos/" : "/"),
    );
  } catch {
    try {
      vitals = await measureVitals(absoluteUrl(domain, "/"));
    } catch (error) {
      vitals = {
        url: absoluteUrl(domain, "/"),
        status_code: 0,
        ttfb_ms: 0,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  const autocomplete = await harvestAutocomplete(defaultSeeds(name, domain, langs), langs);
  const scores = scoreGeo(articles, vitals, !!wp.available);
  const radar = buildRadarPack({
    name,
    domain,
    langs,
    stack: stackNorm === "auto" ? mode : stackNorm,
    articles,
    autocomplete,
    vitals,
    scores,
    wp: !!wp.available,
  });

  return {
    ok: true,
    name,
    domain,
    stack: radar.harvestMeta.stack,
    radar,
    articles_indexed: articles.length,
    vitals,
    scores,
    generated_at: nowIso(),
  };
}
