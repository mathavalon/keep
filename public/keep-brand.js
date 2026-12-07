(function (root) {
  'use strict';

  const STORAGE_KEY = 'keep-ui-v1';
  const TEMPLATE_IDS = new Set(['ebookgpt', 'editorial']);
  const TEMPLATES = Object.freeze([
    Object.freeze({
      id: 'ebookgpt',
      name: 'EbookGPT',
      blurb: 'Narrativa Hermes com evidências, insight, callout e fechamento orientado a ação.'
    }),
    Object.freeze({
      id: 'editorial',
      name: 'Editorial',
      blurb: 'Ritmo de notícia com resumo, pontos-chave, contexto e caminho à frente.'
    })
  ]);
  const BASE_HEART = Object.freeze({
    voice: Object.freeze({
      tone: 'direto, técnico, sem jargão vazio',
      person: 'você',
      authorName: '',
      authorPhoto: '',
      forbidden: Object.freeze(['travessão longo', 'promessas milagrosas']),
      cta: 'próximo passo concreto'
    }),
    imagery: Object.freeze({
      style: 'foto real / produto / editorial clean',
      styleRef: '',
      ratio: '16:9',
      palette: Object.freeze(['#221C7A', '#4B6BFB', '#F6F7FB'])
    }),
    templateId: 'ebookgpt'
  });

  const SEED_BY_WORKSPACE = Object.freeze({
    Adfert: BASE_HEART,
    Intrivia: Object.freeze({
      voice: Object.freeze({
        tone: 'técnico, próximo do campo, sem exagero',
        person: 'você',
        authorName: '',
        authorPhoto: '',
        forbidden: Object.freeze(['travessão longo', 'promessas milagrosas']),
        cta: 'próximo passo concreto'
      }),
      imagery: Object.freeze({
        style: 'foto de lavoura / produto / luz natural',
        styleRef: '',
        ratio: '16:9',
        palette: Object.freeze(['#1F4D3A', '#4B6BFB', '#F3F7F4'])
      }),
      templateId: 'editorial'
    }),
    Avalon: Object.freeze({
      voice: Object.freeze({
        tone: 'claro, operador, sem hype de IA',
        person: 'você',
        authorName: '',
        authorPhoto: '',
        forbidden: Object.freeze(['travessão longo', 'jargão de marketing vazio']),
        cta: 'abrir o App Avalon'
      }),
      imagery: Object.freeze({
        style: 'UI produto / editorial clean / studio Avalon',
        styleRef: '',
        ratio: '16:9',
        palette: Object.freeze(['#221C7A', '#4B6BFB', '#F6F7FB'])
      }),
      templateId: 'ebookgpt'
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
    return TEMPLATE_IDS.has(value) ? value : BASE_HEART.templateId;
  }

  function seedHeart(workspaceName) {
    return SEED_BY_WORKSPACE[workspaceName] || BASE_HEART;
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
      imagery: {
        style: text(imagery.style, seed.imagery.style),
        styleRef: text(imagery.styleRef, seed.imagery.styleRef || ''),
        ratio: text(imagery.ratio, seed.imagery.ratio),
        palette: stringList(imagery.palette, seed.imagery.palette.slice ? seed.imagery.palette.slice() : seed.imagery.palette)
      },
      templateId: templateId(source.templateId || seed.templateId)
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
    const key = text(workspaceName, '');
    if (!key) throw new TypeError('workspaceName precisa ser um texto não vazio.');
    return key;
  }

  function getHeart(workspaceName) {
    const key = workspaceKey(workspaceName);
    const document = readDocument();
    const hearts = isObject(document.brandHearts) ? document.brandHearts : {};
    return defaultHeart(hearts[key], key);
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
      imageStyle: escapeHtml(heart.imagery.style),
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

  function renderEbookGpt(data) {
    return articleOpen(data, 'ebookgpt') +
      '<header class="keep-brand-article__header">' +
        '<p class="keep-brand-kicker">' + data.brand + ' · Guia editorial</p>' +
        '<h1>' + data.title + '</h1>' +
        '<p class="keep-brand-dek">Uma resposta direta sobre ' + data.topic + ', com contexto para decidir o próximo passo.</p>' +
      '</header>' +
      '<div class="keep-brand-lead">' +
        '<p>' + data.topic + ' exige uma resposta clara antes de qualquer recomendação. Comece pelo que muda a decisão do leitor.</p>' +
        '<p><strong>O ponto central é simples: evidência, contexto e ação precisam aparecer na mesma página.</strong></p>' +
      '</div>' +
      '<figure class="keep-brand-media keep-brand-media--placeholder">' +
        '<div role="img" aria-label="Espaço para GIF relacionado ao tema">GIF relacionado ao tema</div>' +
        '<figcaption>Uma cena curta que torna o problema visível.</figcaption>' +
      '</figure>' +
      '<section>' +
        '<h2>O que está mudando agora</h2>' +
        '<p>Explique o cenário sem rodeios. Use dados verificáveis, defina os termos necessários e mostre por que o assunto merece atenção.</p>' +
        '<blockquote>Uma boa citação sustenta o argumento e acrescenta algo que apenas este tema poderia dizer.</blockquote>' +
      '</section>' +
      '<section>' +
        '<h2>Os números que orientam a decisão</h2>' +
        '<div class="keep-brand-table-wrap"><table><thead><tr><th>Item</th><th>Valor</th></tr></thead><tbody><tr><td>Indicador principal</td><td>Validar dado</td></tr><tr><td>Referência de comparação</td><td>Validar dado</td></tr></tbody></table></div>' +
        '<p class="keep-brand-note"><em>Nota: identifique a fonte e sinalize claramente qualquer número ilustrativo.</em></p>' +
      '</section>' +
      '<section>' +
        '<h2>Como transformar leitura em ação</h2>' +
        '<ul><li>Confirme o diagnóstico com uma fonte confiável.</li><li>Priorize a mudança de maior impacto.</li><li>Defina responsável, prazo e critério de sucesso.</li></ul>' +
      '</section>' +
      '<figure class="keep-brand-media keep-brand-media--placeholder">' +
        '<div role="img" aria-label="Espaço para imagem editorial">Imagem editorial · ' + data.imageRatio + '</div>' +
        '<figcaption>Direção visual: ' + data.imageStyle + '.</figcaption>' +
      '</figure>' +
      '<p class="keep-brand-insight"><em>Insight: a melhor recomendação reduz a distância entre entender e fazer.</em></p>' +
      '<blockquote class="keep-brand-callout"><strong>Leve uma decisão para a próxima reunião</strong><span>Resuma o argumento em uma escolha que o leitor consiga defender.</span></blockquote>' +
      '<section>' +
        '<h2>O próximo passo</h2>' +
        '<p>Feche com ' + data.cta + '. Diga o que fazer, por que fazer agora e como reconhecer um bom resultado.</p>' +
      '</section>' +
      '<section class="keep-brand-aftercare">' +
        '<h2>Depois de publicar</h2>' +
        '<ul><li>Revise título e descrição com a busca principal.</li><li>Inclua links internos úteis e pelo menos uma fonte oficial.</li><li>Confirme texto alternativo, legenda e nome do arquivo.</li></ul>' +
      '</section>' +
      '<section><h3>Continue lendo</h3><ul><li><a href="#">Próximo conteúdo relacionado</a></li></ul></section>' +
      '<section><h3>Referências</h3><ul><li><a href="#">Fonte oficial consultada</a></li></ul></section>' +
    '</article>';
  }

  function renderEditorial(data) {
    return articleOpen(data, 'editorial') +
      '<header class="keep-brand-article__header keep-brand-article__header--news">' +
        '<p class="keep-brand-kicker">' + data.brand + ' · Atualização</p>' +
        '<h1>' + data.title + '</h1>' +
        '<p class="keep-brand-dek">' + data.topic + ' em linguagem direta, com os fatos primeiro e o contexto logo depois.</p>' +
      '</header>' +
      '<section class="keep-brand-news-section">' +
        '<h2>As notícias</h2>' +
        '<p>Comece pelo fato novo. Diga o que aconteceu, quem é afetado e por que isso importa agora.</p>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-key-details">' +
        '<h2>Os pontos-chave</h2>' +
        '<ul><li>O que mudou em uma frase objetiva.</li><li>O impacto mais provável para o público.</li><li>O dado que ainda precisa de confirmação.</li></ul>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-finer-details">' +
        '<h2>Os detalhes</h2>' +
        '<p>Agora aprofunde a história. Organize antecedentes, números, comparações e declarações em parágrafos curtos. Cada bloco deve acrescentar contexto, não repetir o lead.</p>' +
        '<p>Explique limites e contrapontos. Se houver incerteza, nomeie o que ainda não se sabe e indique quando uma atualização será necessária.</p>' +
        '<blockquote>Use uma fala ou evidência que ajude o leitor a interpretar o fato, não apenas a repeti-lo.</blockquote>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-road-ahead">' +
        '<h2>O caminho à frente</h2>' +
        '<p>Mostre o próximo marco, a decisão esperada e o sinal que merece acompanhamento. Termine com ' + data.cta + '.</p>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-optional">' +
        '<h2>Perguntas rápidas</h2>' +
        '<details><summary>Qual é a principal mudança?</summary><p>Responda em duas ou três frases, sem repetir o título.</p></details>' +
        '<details><summary>Quando ela começa a valer?</summary><p>Informe a data confirmada ou diga que o cronograma ainda não foi divulgado.</p></details>' +
      '</section>' +
      '<section class="keep-brand-news-section keep-brand-optional">' +
        '<h2>Ficha rápida</h2>' +
        '<dl><div><dt>Disponibilidade</dt><dd>A confirmar</dd></div><div><dt>Preço ou investimento</dt><dd>A confirmar</dd></div><div><dt>Fonte</dt><dd>Documento oficial</dd></div></dl>' +
      '</section>' +
    '</article>';
  }

  function renderTemplate(id, ctx) {
    if (!TEMPLATE_IDS.has(id)) {
      throw new RangeError('Template desconhecido: ' + id);
    }
    const data = articleContext(ctx);
    return id === 'ebookgpt' ? renderEbookGpt(data) : renderEditorial(data);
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
    applyVoiceHints
  });
})(window);
