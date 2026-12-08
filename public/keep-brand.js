(function (root) {
  'use strict';

  const STORAGE_KEY = 'keep-ui-v1';
  const TEMPLATE_IDS = new Set(['digest', 'editorial']);
  const TEMPLATES = Object.freeze([
    Object.freeze({
      id: 'digest',
      name: 'Digest · Leitura leve',
      blurb: 'Leitura rápida e escaneável: guia curto com evidência, insight e próximo passo. Consome 10 créditos.',
      credits: 10
    }),
    Object.freeze({
      id: 'editorial',
      name: 'Editorial · Leitura completa',
      blurb: 'Matéria completa: fatos, pontos-chave, detalhes longos, caminho à frente e FAQ. Consome 10 créditos (mesmo preço do Digest, provisório).',
      credits: 10
    })
  ]);
  function normalizeTemplateId(value) {
    if (value === 'ebookgpt') return 'digest';
    return TEMPLATE_IDS.has(value) ? value : 'digest';
  }
  function brandImagePrompt(spec) {
    const colors = Array.isArray(spec.palette) ? spec.palette : [];
    const ink = colors[0] || '#221C7A';
    const accent = colors[1] || '#4B6BFB';
    const paper = colors[2] || '#F6F7FB';
    return [
      spec.series,
      spec.light,
      spec.subject,
      'Color grade locked to this brand: ink ' + ink + ', accent ' + accent + ', paper ' + paper + '.',
      spec.craft,
      'No text, letters, logos, watermarks, or readable UI in the frame.',
      spec.lens
    ].filter(Boolean).join('\n');
  }

  function shortImageDirection(style) {
    const raw = String(style || '').trim().replace(/\s+/g, ' ');
    if (!raw) return 'editorial clean';
    const firstLine = raw.split(/\n/)[0].trim();
    if (firstLine.length <= 96) return firstLine;
    return firstLine.slice(0, 93).trim() + '…';
  }

  function expandLegacyImageStyle(rawStyle, seedStyle) {
    const raw = String(rawStyle || '').trim();
    if (!raw) return seedStyle;
    const legacyShort = raw.length < 90 && /\//.test(raw) && raw.indexOf('\n') === -1;
    if (!legacyShort) return raw;
    return String(seedStyle || raw) + '\nLegacy shorthand to honor: ' + raw + '.';
  }

  const NORDWERK_PALETTE = Object.freeze(['#221C7A', '#4B6BFB', '#F6F7FB']);
  const HELIORA_PALETTE = Object.freeze(['#1F4D3A', '#4B6BFB', '#F3F7F4']);
  const AVALON_PALETTE = Object.freeze(['#221C7A', '#4B6BFB', '#F6F7FB']);

  const BASE_HEART = Object.freeze({
    voice: Object.freeze({
      tone: 'direto, técnico, sem jargão vazio',
      person: 'tu',
      authorName: '',
      authorPhoto: '',
      forbidden: Object.freeze(['travessão longo', 'promessas milagrosas']),
      cta: 'próximo passo concreto'
    }),
    imagery: Object.freeze({
      style: brandImagePrompt({
        palette: NORDWERK_PALETTE,
        series: 'Adfert article cover system, 16:9 landscape, one continuous industrial-editorial series.',
        light: 'Cool controlled studio light, soft falloff, matte surfaces, no harsh glare.',
        subject: 'Subject from industrial additives / materials world: granule, coating, silo detail or lab sample — one clear hero object with crop room.',
        craft: 'Photoreal, precise, technical calm. No rustic farm cliché, no glossy ad look, no busy backgrounds.',
        lens: 'Series lens: ~50mm, locked framing language, quiet negative space, premium restraint.'
      }),
      styleRef: '',
      ratio: '16:9',
      palette: NORDWERK_PALETTE
    }),
      templateId: 'digest',
      languages: Object.freeze(['pt-BR', 'en-US', 'es-ES'])
  });

  const SEED_BY_WORKSPACE = Object.freeze({
    Adfert: BASE_HEART,
    Intrivia: Object.freeze({
      voice: Object.freeze({
        tone: 'técnico, próximo do campo, sem exagero',
        person: 'tu',
        authorName: '',
        authorPhoto: '',
        forbidden: Object.freeze(['travessão longo', 'promessas milagrosas']),
        cta: 'próximo passo concreto'
      }),
      imagery: Object.freeze({
        style: brandImagePrompt({
          palette: HELIORA_PALETTE,
          series: 'Intrivia article cover system, 16:9 landscape, field-to-product editorial series.',
          light: 'Honest daylight or soft overcast, natural color, gentle contrast.',
          subject: 'Subject from crop nutrition / field practice: leaf, soil texture, application detail or product in real context — one clear focus.',
          craft: 'Documentary-editorial, close to the field without romantic rural cliché. Real materials, quiet background.',
          lens: 'Series lens: ~50mm, consistent distance to subject, calm horizons, no stock-handshake tropes.'
        }),
        styleRef: '',
        ratio: '16:9',
        palette: HELIORA_PALETTE
      }),
      templateId: 'editorial',
      languages: Object.freeze(['pt-BR'])
    }),
    Avalon: Object.freeze({
      voice: Object.freeze({
        tone: 'claro, operador, sem hype de IA',
        person: 'tu',
        authorName: '',
        authorPhoto: '',
        forbidden: Object.freeze(['travessão longo', 'jargão de marketing vazio']),
        cta: 'abrir o App Avalon'
      }),
      imagery: Object.freeze({
        style: brandImagePrompt({
          palette: AVALON_PALETTE,
          series: 'Avalon article cover system, 16:9 landscape, product-operator editorial series.',
          light: 'Soft studio daylight, cool paper ground, minimal shadows.',
          subject: 'Subject from operator/product world: desk tool, calm workspace cue or abstract product atmosphere — never fake screens with readable UI text.',
          craft: 'Clean SaaS-adjacent editorial, no purple glow clichés, no robot/AI tropes, no crowded dashboards.',
          lens: 'Series lens: ~50mm, centered calm composition, generous crop, same stillness across articles.'
        }),
        styleRef: '',
        ratio: '16:9',
        palette: AVALON_PALETTE
      }),
      templateId: 'editorial',
      languages: Object.freeze(['pt-BR', 'en-GB'])
    })
  });

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function text(value, fallback) {
    const normalized = typeof value === 'string' ? value.trim() : '';
    return normalized || fallback;
  }

  function stringList(value, fallback) {
    if (!Array.isArray(value)) return fallback.slice();
    return Array.from(new Set(value.map((item) => text(item, '')).filter(Boolean)));
  }

  function templateId(value) {
    return normalizeTemplateId(value);
  }

  function migrateWorkspaceName(workspaceName) {
    if (workspaceName === 'Nordwerk' || workspaceName === 'nordwerk') return 'Adfert';
    if (workspaceName === 'Heliora' || workspaceName === 'heliora') return 'Intrivia';
    return workspaceName;
  }

  function seedHeart(workspaceName) {
    return SEED_BY_WORKSPACE[migrateWorkspaceName(workspaceName)] || BASE_HEART;
  }

  function defaultHeart(partial, workspaceName) {
    const seed = seedHeart(workspaceName || '');
    const source = isObject(partial) ? partial : {};
    const voice = isObject(source.voice) ? source.voice : {};
    const imagery = isObject(source.imagery) ? source.imagery : {};

    return {
      voice: {
        tone: text(voice.tone, seed.voice.tone),
        person: text(voice.person, seed.voice.person),
        authorName: text(voice.authorName, seed.voice.authorName || ''),
        authorPhoto: text(voice.authorPhoto, seed.voice.authorPhoto || ''),
        forbidden: stringList(voice.forbidden, seed.voice.forbidden.slice ? seed.voice.forbidden.slice() : seed.voice.forbidden),
        cta: text(voice.cta, seed.voice.cta)
      },
      imagery: (function () {
        const palette = stringList(imagery.palette, seed.imagery.palette.slice ? seed.imagery.palette.slice() : seed.imagery.palette);
        return {
          style: expandLegacyImageStyle(text(imagery.style, seed.imagery.style), seed.imagery.style),
          styleRef: text(imagery.styleRef, seed.imagery.styleRef || ''),
          ratio: text(imagery.ratio, seed.imagery.ratio),
          palette: palette
        };
      }()),
      templateId: templateId(source.templateId || seed.templateId),
      languages: (function () {
        const seedLangs = seed.languages && seed.languages.slice ? seed.languages.slice() : ['pt-BR'];
        const fromSource = stringList(source.languages, []);
        return fromSource.length ? fromSource : seedLangs.slice();
      }())
    };
  }

  function readDocument() {
    try {
      const parsed = JSON.parse(root.localStorage.getItem(STORAGE_KEY) || '{}');
      return isObject(parsed) ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function workspaceKey(workspaceName) {
    const key = migrateWorkspaceName(text(workspaceName, ''));
    if (!key) throw new TypeError('workspaceName precisa ser um texto não vazio.');
    return key;
  }

  function getHeart(workspaceName) {
    const key = workspaceKey(workspaceName);
    const document = readDocument();
    const hearts = isObject(document.brandHearts) ? document.brandHearts : {};
    const legacy = key === 'Adfert' ? (hearts.Adfert || hearts.Nordwerk) : key === 'Intrivia' ? (hearts.Intrivia || hearts.Heliora) : null;
    return defaultHeart(hearts[key] || legacy, key);
  }

  function saveHeart(workspaceName, heart) {
    const key = workspaceKey(workspaceName);
    const document = readDocument();
    const normalized = defaultHeart(heart, key);
    document.brandHearts = isObject(document.brandHearts) ? document.brandHearts : {};
    document.brandHearts[key] = normalized;

    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(document));
    } catch (error) {
      throw new Error('Não foi possível salvar o Brand Heart neste navegador.');
    }

    return defaultHeart(normalized, key);
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  function safeColor(value, fallback) {
    return /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value || '') ? value : fallback;
  }

  function articleContext(ctx) {
    const source = isObject(ctx) ? ctx : {};
    const heart = defaultHeart(source.heart);
    const title = text(source.title, 'Título do artigo');
    const brand = text(source.brand, 'Sua marca');
    const topic = text(source.topic, title);
    const palette = heart.imagery.palette;

    return {
      title: escapeHtml(title),
      brand: escapeHtml(brand),
      topic: escapeHtml(topic),
      tone: escapeHtml(heart.voice.tone),
      person: escapeHtml(heart.voice.person),
      cta: escapeHtml(heart.voice.cta),
      imageStyle: escapeHtml(shortImageDirection(heart.imagery.style)),
      imageRatio: escapeHtml(heart.imagery.ratio),
      accent: safeColor(palette[1], '#4B6BFB'),
      ink: safeColor(palette[0], '#221C7A'),
      paper: safeColor(palette[2], '#F6F7FB')
    };
  }

  function articleOpen(data, id) {
    return '<article class="keep-brand-article keep-brand-article--' + id +
      '" data-keep-template="' + id + '" style="--keep-brand-accent:' + data.accent +
      ';--keep-brand-ink:' + data.ink + ';--keep-brand-paper:' + data.paper + '">';
  }

  function renderDigest(data) {
    return articleOpen(data, 'digest') +
      '<header class="keep-brand-article__header">' +
        '<p class="keep-brand-kicker">' + data.brand + ' · Digest · Leitura leve</p>' +
        '<h1>' + data.title + '</h1>' +
        '<p class="keep-brand-dek">Uma resposta direta sobre ' + data.topic + ', em poucos minutos de leitura.</p>' +
      '</header>' +
      '<div class="keep-brand-lead">' +
        '<p>' + data.topic + ' exige uma resposta clara antes de qualquer recomendação. Comece pelo que muda a decisão do leitor.</p>' +
        '<p><strong>O ponto central é simples: evidência, contexto e ação precisam aparecer na mesma página.</strong></p>' +
      '</div>' +
      '<figure class="keep-brand-media keep-brand-media--placeholder">' +
        '<div role="img" aria-label="Espaço para imagem de capa">Capa leve · ' + data.imageRatio + '</div>' +
        '<figcaption>Direção visual: ' + data.imageStyle + '.</figcaption>' +
      '</figure>' +
      '<section>' +
        '<h2>O essencial</h2>' +
        '<p>Explique o cenário sem rodeios. Use um dado verificável e mostre por que o assunto merece atenção agora.</p>' +
        '<blockquote>Uma boa citação sustenta o argumento sem alongar a leitura.</blockquote>' +
      '</section>' +
      '<section>' +
        '<h2>Como agir</h2>' +
        '<ul><li>Confirme o diagnóstico com uma fonte confiável.</li><li>Priorize a mudança de maior impacto.</li><li>Defina o próximo passo concreto.</li></ul>' +
      '</section>' +
      '<p class="keep-brand-insight"><em>Insight: a melhor recomendação reduz a distância entre entender e fazer.</em></p>' +
      '<blockquote class="keep-brand-callout"><strong>Leve uma decisão adiante</strong><span>Resuma o argumento em uma escolha que o leitor consiga defender.</span></blockquote>' +
      '<section>' +
        '<h2>O próximo passo</h2>' +
        '<p>Feche com ' + data.cta + '. Diga o que fazer e por que fazer agora.</p>' +
      '</section>' +
    '</article>';
  }

  function renderEditorial(data) {
    return articleOpen(data, 'editorial') +
      '<header class="keep-brand-article__header keep-brand-article__header--news">' +
        '<p class="keep-brand-kicker">' + data.brand + ' · Editorial · Leitura completa</p>' +
        '<h1>' + data.title + '</h1>' +
        '<p class="keep-brand-dek">' + data.topic + ' com fatos, contexto profundo e caminho à frente — para quem precisa decidir com segurança.</p>' +
      '</header>' +
      '<section class="keep-brand-news-section">' +
        '<h2>As notícias</h2>' +
        '<p>Comece pelo fato novo. Diga o que aconteceu, quem é afetado e por que isso importa agora.</p>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-key-details">' +
        '<h2>Os pontos-chave</h2>' +
        '<ul><li>O que mudou em uma frase objetiva.</li><li>O impacto mais provável para o público.</li><li>O dado que ainda precisa de confirmação.</li></ul>' +
      '</section>' +
      '<figure class="keep-brand-media keep-brand-media--placeholder">' +
        '<div role="img" aria-label="Espaço para imagem editorial">Imagem editorial · ' + data.imageRatio + '</div>' +
        '<figcaption>Direção visual: ' + data.imageStyle + '.</figcaption>' +
      '</figure>' +
      '<section class="keep-brand-news-section keep-brand-finer-details">' +
        '<h2>Os detalhes</h2>' +
        '<p>Agora aprofunde a história. Organize antecedentes, números, comparações e declarações. Cada bloco deve acrescentar contexto, não repetir o lead.</p>' +
        '<p>Explique limites e contrapontos. Se houver incerteza, nomeie o que ainda não se sabe e indique quando uma atualização será necessária.</p>' +
        '<blockquote>Use uma fala ou evidência que ajude o leitor a interpretar o fato, não apenas a repeti-lo.</blockquote>' +
        '<div class="keep-brand-table-wrap"><table><thead><tr><th>Item</th><th>Valor</th></tr></thead><tbody><tr><td>Indicador principal</td><td>Validar dado</td></tr><tr><td>Referência de comparação</td><td>Validar dado</td></tr></tbody></table></div>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-road-ahead">' +
        '<h2>O caminho à frente</h2>' +
        '<p>Mostre o próximo marco, a decisão esperada e o sinal que merece acompanhamento. Termine com ' + data.cta + '.</p>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-optional">' +
        '<h2>Perguntas frequentes</h2>' +
        '<details><summary>Qual é a principal mudança?</summary><p>Responda em duas ou três frases, sem repetir o título.</p></details>' +
        '<details><summary>Quando ela começa a valer?</summary><p>Informe a data confirmada ou diga que o cronograma ainda não foi divulgado.</p></details>' +
        '<details><summary>O que monitorar depois?</summary><p>Liste o sinal que indica sucesso ou necessidade de revisão.</p></details>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-optional">' +
        '<h2>Ficha completa</h2>' +
        '<dl><div><dt>Disponibilidade</dt><dd>A confirmar</dd></div><div><dt>Preço ou investimento</dt><dd>A confirmar</dd></div><div><dt>Fonte</dt><dd>Documento oficial</dd></div></dl>' +
      '</section>' +
      '<section><h3>Continue lendo</h3><ul><li><a href="#">Próximo conteúdo relacionado</a></li></ul></section>' +
      '<section><h3>Referências</h3><ul><li><a href="#">Fonte oficial consultada</a></li></ul></section>' +
    '</article>';
  }

  function renderTemplate(id, ctx) {
    const normalized = normalizeTemplateId(id);
    if (!TEMPLATE_IDS.has(normalized)) {
      throw new RangeError('Template desconhecido: ' + id);
    }
    const data = articleContext(ctx);
    return normalized === 'digest' ? renderDigest(data) : renderEditorial(data);
  }

  function applyVoiceHints(heart) {
    const normalized = defaultHeart(heart);
    const forbidden = normalized.voice.forbidden.length
      ? normalized.voice.forbidden.map(escapeHtml).join(', ')
      : 'nenhuma restrição cadastrada';

    return '<section class="keep-brand-voice-hints">' +
      '<h3>Guia rápido da voz</h3>' +
      '<ul>' +
        '<li><strong>Tom:</strong> ' + escapeHtml(normalized.voice.tone) + '</li>' +
        '<li><strong>Autor:</strong> ' + escapeHtml(normalized.voice.authorName || 'ainda sem nome') + '</li>' +
        '<li><strong>Pessoa gramatical:</strong> ' + escapeHtml(normalized.voice.person) + '</li>' +
        '<li><strong>Evite:</strong> ' + forbidden + '</li>' +
        '<li><strong>Feche com:</strong> ' + escapeHtml(normalized.voice.cta) + '</li>' +
      '</ul>' +
    '</section>';
  }

  function listTemplates() {
    return TEMPLATES.map((template) => ({
      id: template.id,
      name: template.name,
      blurb: template.blurb
    }));
  }

  root.KeepBrand = Object.freeze({
    listTemplates,
    getHeart,
    saveHeart,
    defaultHeart,
    renderTemplate,
    applyVoiceHints,
    shortImageDirection: shortImageDirection
  });
})(window);
