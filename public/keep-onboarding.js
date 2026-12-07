(function () {
  'use strict';

  var UI_STORAGE_KEY = 'keep-ui-v1';
  var WORKSPACES_STORAGE_KEY = 'keep-workspaces-v1';
  var STACKS = ['wordpress', 'static-html', 'custom'];
  var TEMPLATES = ['digest', 'editorial'];
  var LANGUAGES = ['PT-BR', 'PT-PT', 'EN-GB', 'EN-US', 'DE', 'NL', 'FR', 'ES', 'IT'];
  var TONE_MIN = 80;
  var IMAGE_MIN = 80;
  var root = null;
  var previousFocus = null;
  var previousOverflow = '';
  var wizard = freshWizard();

  function freshWizard(initialData) {
    return {
      step: 1,
      complete: false,
      error: '',
      data: Object.assign({
        name: '',
        domain: '',
        stack: 'wordpress',
        langs: 'PT-PT',
        templateId: 'digest',
        tone: '',
        imageryStyle: '',
        styleRef: ''
      }, initialData || {})
    };
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function readObject(key) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch (error) {
      return {};
    }
  }

  function normalizeName(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  function normalizeDomain(value) {
    var candidate = String(value || '').trim().toLowerCase();
    if (!candidate) return '';
    try {
      var url = new URL(candidate.indexOf('://') === -1 ? 'https://' + candidate : candidate);
      return url.hostname.replace(/^www\./, '');
    } catch (error) {
      return candidate
        .replace(/^[a-z]+:\/\//i, '')
        .split('/')[0]
        .replace(/^www\./, '')
        .replace(/\/+$/, '');
    }
  }

  function validateData(data) {
    var name = normalizeName(data.name);
    var domain = normalizeDomain(data.domain);
    var tone = String(data.tone || '').trim();
    var imageryStyle = String(data.imageryStyle || '').trim();
    if (name.length < 2) throw new Error('Informe um nome de marca com pelo menos 2 caracteres.');
    if (domain.length < 3 || domain.indexOf('.') === -1 || /\s/.test(domain)) {
      throw new Error('Informe um domínio válido, como marca.pt.');
    }
    if (STACKS.indexOf(data.stack) === -1) throw new Error('Escolha o tipo de site da marca.');
    if (LANGUAGES.indexOf(data.langs) === -1) throw new Error('Escolha um idioma válido.');
    if (TEMPLATES.indexOf(data.templateId) === -1) throw new Error('Escolha um template válido.');
    if (tone.length < TONE_MIN) {
      throw new Error('Escreva o prompt mestre do tom de voz com pelo menos ' + TONE_MIN + ' caracteres.');
    }
    if (imageryStyle.length < IMAGE_MIN) {
      throw new Error('Escreva o sistema visual de imagem com pelo menos ' + IMAGE_MIN + ' caracteres.');
    }
    return Object.assign({}, data, {
      name: name,
      domain: domain,
      tone: tone,
      imageryStyle: imageryStyle,
      styleRef: String(data.styleRef || '').trim()
    });
  }

  function buildHeart(data) {
    return {
      voice: {
        tone: String(data.tone).trim(),
        person: 'tu',
        forbidden: ['travessão longo', 'promessas milagrosas'],
        cta: 'próximo passo concreto'
      },
      imagery: {
        style: String(data.imageryStyle).trim(),
        styleRef: String(data.styleRef || '').trim(),
        ratio: '16:9',
        palette: ['#221C7A', '#4B6BFB', '#F6F7FB']
      },
      templateId: data.templateId
    };
  }

  function setOwnEntry(source, key, value) {
    var entries = Object.entries(source || {}).filter(function (entry) {
      return entry[0] !== key;
    });
    entries.push([key, value]);
    return Object.fromEntries(entries);
  }

  function createWorkspace(input) {
    var data = validateData(input || {});
    var uiState = readObject(UI_STORAGE_KEY);
    var parallelState = readObject(WORKSPACES_STORAGE_KEY);
    var currentWorkspaces = Object.assign(
      {},
      parallelState.customWorkspaces || {},
      uiState.customWorkspaces || {}
    );
    var duplicate = Object.keys(currentWorkspaces).find(function (name) {
      return name.toLocaleLowerCase('pt-PT') === data.name.toLocaleLowerCase('pt-PT');
    });
    if (duplicate) throw new Error('Já existe um workspace com esse nome.');

    var workspace = {
      name: data.name,
      domain: data.domain,
      stack: data.stack,
      langs: data.langs,
      templateId: data.templateId,
      createdAt: new Date().toISOString()
    };
    if (typeof window !== 'undefined' && window.KeepRadarBootstrap) {
      try { workspace.radar = window.KeepRadarBootstrap(workspace); } catch (e) {}
    }
    var heart = buildHeart(data);
    var customWorkspaces = setOwnEntry(currentWorkspaces, workspace.name, workspace);
    var currentHearts = Object.assign(
      {},
      parallelState.brandHearts || {},
      uiState.brandHearts || {}
    );
    var brandHearts = setOwnEntry(currentHearts, workspace.name, heart);
    var disabled = Array.isArray(uiState.disabledWorkspaces) ? uiState.disabledWorkspaces.filter(function (n) {
      return n !== workspace.name;
    }) : [];

    try {
      localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(Object.assign({}, uiState, {
        customWorkspaces: customWorkspaces,
        brandHearts: brandHearts,
        disabledWorkspaces: disabled
      })));
      localStorage.setItem(WORKSPACES_STORAGE_KEY, JSON.stringify({
        customWorkspaces: customWorkspaces,
        brandHearts: brandHearts
      }));
    } catch (error) {
      throw new Error('O navegador não permitiu salvar este workspace.');
    }

    if (window.KeepBrand && typeof window.KeepBrand.saveHeart === 'function') {
      try {
        window.KeepBrand.saveHeart(workspace.name, heart);
      } catch (error) {
        // The local copy above remains the demo-safe source of truth.
      }
    }

    var result = { workspace: workspace, heart: heart };
    try {
      window.dispatchEvent(new CustomEvent('keep:workspace-created', { detail: result }));
    } catch (error) {
      // Demo hosts without CustomEvent still keep the local workspace.
    }
    return result;
  }

  function icon(name) {
    var paths = {
      close: 'M6 6l12 12M18 6L6 18',
      back: 'M19 12H5m6-6-6 6 6 6',
      arrow: 'M5 12h14m-6-6 6 6-6 6',
      check: 'M5 12l4 4L19 6',
      image: 'M4 7h16v12H4zM8 11l2.5 3 2-2.5L16 16H8zM9 9.5a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z'
    };
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + paths[name] + '"/></svg>';
  }

  function progressMarkup() {
    return '<div class="ko-progress" aria-label="Etapa ' + wizard.step + ' de 5">' +
      [1, 2, 3, 4, 5].map(function (step) {
        var state = step < wizard.step ? ' done' : step === wizard.step ? ' active' : '';
        return '<span class="ko-progress-step' + state + '"><i>' +
          (step < wizard.step ? icon('check') : step) +
          '</i><small>' + ['Marca', 'Site', 'Conteúdo', 'Identidade', 'Revisão'][step - 1] + '</small></span>';
      }).join('') +
      '</div>';
  }

  function field(label, name, value, options) {
    options = options || {};
    return '<label class="ko-field"><span>' + label + '</span><input name="' + name + '" value="' +
      escapeHtml(value) + '" ' + (options.type ? 'type="' + options.type + '" ' : '') +
      (options.placeholder ? 'placeholder="' + escapeHtml(options.placeholder) + '" ' : '') +
      (options.maxlength ? 'maxlength="' + options.maxlength + '" ' : '') +
      (options.autofocus ? 'autofocus ' : '') + 'required></label>';
  }

  function optionCard(name, value, title, description, selected) {
    return '<label class="ko-option"><input type="radio" name="' + name + '" value="' + value + '"' +
      (selected === value ? ' checked' : '') + '><span><strong>' + title + '</strong><small>' +
      description + '</small></span></label>';
  }

  function actions(nextLabel) {
    return '<div class="ko-actions">' +
      (wizard.step > 1 ? '<button class="ko-button ko-button-secondary" type="button" data-ko-action="back">' + icon('back') + ' Voltar</button>' : '<span></span>') +
      '<button class="ko-button" type="submit">' + nextLabel + ' ' + icon('arrow') + '</button>' +
      '</div>';
  }

  function reviewRow(label, value) {
    return '<div class="ko-review-row"><span>' + label + '</span><strong>' + escapeHtml(value) + '</strong></div>';
  }

  function shortPreview(text, max) {
    var value = String(text || '').trim().replace(/\s+/g, ' ');
    if (value.length <= max) return value;
    return value.slice(0, max - 1) + '…';
  }

  function styleRefPreview() {
    var src = String(wizard.data.styleRef || '');
    if (src) {
      return '<div class="ko-attach-preview"><img src="' + escapeHtml(src) + '" alt="Referência visual"><button type="button" class="ko-icon-button" data-ko-action="clear-style-ref" aria-label="Remover referência">' + icon('close') + '</button></div>';
    }
    return '<div class="ko-attach-empty">' + icon('image') + '<span>Nenhuma referência ainda</span></div>';
  }

  function stepMarkup() {
    var data = wizard.data;
    if (wizard.step === 1) {
      return '<div class="ko-heading"><span>01 / NOVA MARCA</span><h2>Onde essa marca mora?</h2><p>Comece pelo nome e pelo endereço principal do site.</p></div>' +
        '<form class="ko-form" data-ko-step="1">' +
        field('Nome da marca', 'name', data.name, { placeholder: 'Ex.: Minha Marca', maxlength: 70, autofocus: true }) +
        field('Domínio', 'domain', data.domain, { placeholder: 'minhamarca.pt', maxlength: 160 }) +
        '<p class="ko-note">Nenhuma conexão será feita agora. Os dados ficam somente neste navegador.</p>' +
        actions('Continuar') + '</form>';
    }
    if (wizard.step === 2) {
      return '<div class="ko-heading"><span>02 / COMO O SITE FUNCIONA</span><h2>Como a equipa publica conteúdo hoje?</h2><p>Não precisa de termo técnico. Escolha a opção que parece com o dia a dia do site. Isso só prepara a ligação certa depois — nada será ligado nesta etapa.</p></div>' +
        '<form class="ko-form" data-ko-step="2"><div class="ko-option-grid ko-option-grid-stack">' +
        optionCard('stack', 'wordpress', 'WordPress', 'Há um painel de administração (muitas vezes chamado wp-admin) onde alguém entra para escrever posts, páginas e mexer em plugins. É o caso mais comum em sites de empresa.', data.stack) +
        optionCard('stack', 'static-html', 'Site em páginas fixas', 'O site é um conjunto de páginas publicadas, sem painel para criar posts. Costuma ser feito sob medida ou com um gerador de páginas estáticas.', data.stack) +
        optionCard('stack', 'custom', 'Outra plataforma', 'Webflow, Shopify, headless, API própria ou outro sistema. Quando chegar a hora, o Keep liga por integração — não precisa configurar nada agora.', data.stack) +
        '</div><p class="ko-note">Em dúvida? Se alguém da equipa “entra no WordPress para publicar”, escolha WordPress. Se só atualizam ficheiros ou usam outra ferramenta, escolha a opção correspondente.</p>' +
        actions('Continuar') + '</form>';
    }
    if (wizard.step === 3) {
      return '<div class="ko-heading"><span>03 / CONTEÚDO</span><h2>Qual é o ponto de partida editorial?</h2><p>Defina o idioma principal e o formato preferido para novos artigos. Sem miniaturas — só a escolha editorial.</p></div>' +
        '<form class="ko-form" data-ko-step="3"><label class="ko-field"><span>Idioma principal</span><select name="langs" required>' +
        [['PT-BR', 'Português (Brasil)'], ['PT-PT', 'Português (Portugal)'], ['EN-GB', 'English (UK)'], ['EN-US', 'English (US)'], ['DE', 'Deutsch'], ['NL', 'Nederlands'], ['FR', 'Français'], ['ES', 'Español'], ['IT', 'Italiano']].map(function (language) {
          return '<option value="' + language[0] + '"' + (data.langs === language[0] ? ' selected' : '') + '>' + language[1] + '</option>';
        }).join('') + '</select></label><div class="ko-field"><span>Template preferido</span><div class="ko-option-grid ko-option-grid-two">' +
        optionCard('templateId', 'digest', 'Digest', 'Leitura leve e escaneável: pergunta, resposta útil e próximo passo. Ideal para ritmo editorial frequente.', data.templateId) +
        optionCard('templateId', 'editorial', 'Editorial', 'Leitura completa com contexto, critérios e profundidade. Ideal quando a marca precisa de matéria séria.', data.templateId) +
        '</div></div>' + actions('Continuar') + '</form>';
    }
    if (wizard.step === 4) {
      return '<div class="ko-heading"><span>04 / BRAND HEART</span><h2>Como essa marca fala e aparece?</h2><p>Aqui fica o contrato editorial: o prompt mestre da voz e o sistema visual das imagens. Quanto mais específico, menos genérico fica o conteúdo.</p></div>' +
        '<form class="ko-form" data-ko-step="4">' +
        '<label class="ko-field"><span>Prompt mestre · tom de voz</span>' +
        '<textarea name="tone" rows="9" maxlength="2400" placeholder="Ex.: Escreve como especialista de campo que fala com gestores sem jargão. Usa 2ª pessoa (tu/você conforme o mercado). Frases curtas. Explica o porquê antes do como. Evita hype, superlativos e promessas milagrosas. Preferir exemplos concretos, números e situações reais. CTAs devem apontar um próximo passo prático, nunca “fale conosco” vazio. Nunca usar travessão longo." autofocus required>' +
        escapeHtml(data.tone) + '</textarea>' +
        '<small>Mínimo ' + TONE_MIN + ' caracteres. Isto vira a regra de escrita dos artigos desta marca.</small></label>' +
        '<label class="ko-field"><span>Sistema visual · estilo de imagem</span>' +
        '<textarea name="imageryStyle" rows="9" maxlength="2400" placeholder="Ex.: Article cover system, 16:9. Soft daylight from camera-left, gentle fill. Subject world: real operations / product-in-context, never stock-handshake. Palette anchored in deep indigo #221C7A with clean neutrals. Lens: 35–50mm feel, shallow but readable depth. Consistent series across articles. No text, logos, watermarks or UI chrome in the frame. Avoid purple glow, surreal mashups and generic AI look." required>' +
        escapeHtml(data.imageryStyle) + '</textarea>' +
        '<small>Mínimo ' + IMAGE_MIN + ' caracteres. Em inglês para o gerador: luz, assunto, paleta, lente e o que é proibido.</small></label>' +
        '<div class="ko-field"><span>Referência visual (opcional)</span><p class="ko-help">Anexe uma imagem que ancora o look da série — capa real, moodboard ou frame aprovado.</p>' +
        '<div class="ko-attach-row">' + styleRefPreview() +
        '<div class="ko-attach-actions"><button type="button" class="ko-button ko-button-secondary" data-ko-action="pick-style-ref">Anexar referência ' + icon('image') + '</button>' +
        '<input type="hidden" name="styleRef" id="ko-style-ref" value="' + escapeHtml(data.styleRef || '') + '">' +
        '<input type="file" id="ko-style-file" accept="image/*" hidden></div></div></div>' +
        actions('Revisar') + '</form>';
    }
    return '<div class="ko-heading"><span>05 / REVISÃO</span><h2>Pronto para criar o workspace?</h2><p>Confira a base da marca. Tudo poderá ser ajustado depois no Brand Heart.</p></div>' +
      '<form class="ko-form" data-ko-step="5"><div class="ko-review">' +
      reviewRow('Marca', data.name) +
      reviewRow('Domínio', data.domain) +
      reviewRow('Site', { wordpress: 'WordPress', 'static-html': 'Páginas fixas', custom: 'Outra plataforma' }[data.stack]) +
      reviewRow('Idioma', data.langs) +
      reviewRow('Template', data.templateId === 'editorial' ? 'Editorial · leitura completa' : 'Digest · leitura leve') +
      reviewRow('Tom de voz', shortPreview(data.tone, 140)) +
      reviewRow('Imagem', shortPreview(data.imageryStyle, 140)) +
      reviewRow('Referência', data.styleRef ? 'Anexada' : 'Sem anexo') +
      '</div>' + (wizard.error ? '<p class="ko-error" role="alert">' + escapeHtml(wizard.error) + '</p>' : '') +
      '<p class="ko-note">Criação demonstrativa. Nenhum site, conta ou serviço externo será acessado.</p>' +
      '<div class="ko-actions"><button class="ko-button ko-button-secondary" type="button" data-ko-action="back">' +
      icon('back') + ' Voltar</button><button class="ko-button" type="submit">Criar workspace ' + icon('check') +
      '</button></div></form>';
  }

  function successMarkup(result) {
    return '<div class="ko-success" role="status"><span class="ko-success-icon">' + icon('check') +
      '</span><span class="ko-kicker">WORKSPACE CRIADO</span><h2>' + escapeHtml(result.workspace.name) +
      ' já tem seu espaço.</h2><p>A base editorial e o Brand Heart foram salvos neste navegador.</p>' +
      '<button class="ko-button" type="button" data-ko-action="close">Ir para o workspace ' + icon('arrow') +
      '</button></div>';
  }

  function paint() {
    if (!root) return '';
    root.innerHTML = '<div class="keep-onboarding-overlay" data-ko-backdrop="true">' +
      '<section class="keep-onboarding-dialog" role="dialog" aria-modal="true" aria-labelledby="keep-onboarding-title">' +
      '<header class="ko-topbar"><div><strong>Nova marca</strong><small>Configuração do workspace</small></div>' +
      '<button class="ko-icon-button" type="button" data-ko-action="close" aria-label="Fechar">' + icon('close') +
      '</button></header>' + (wizard.complete ? '' : progressMarkup()) +
      '<div class="ko-body">' + (wizard.complete ? successMarkup(wizard.result) : stepMarkup()) + '</div>' +
      '</section></div>';
    requestAnimationFrame(function () {
      var target = root.querySelector('[autofocus], textarea, input:not([type="radio"]):not([type="hidden"]):not([type="file"]), select, button');
      if (target) target.focus();
    });
    return root.innerHTML;
  }

  function renderStep(step, nextData) {
    var parsedStep = Number(step);
    if (Number.isFinite(parsedStep)) wizard.step = Math.max(1, Math.min(5, parsedStep));
    if (nextData && typeof nextData === 'object') {
      wizard.data = Object.assign({}, wizard.data, nextData);
    }
    wizard.error = '';
    wizard.complete = false;
    if (root) return paint();
    return stepMarkup();
  }

  function isAuthenticatedApp() {
    return /^\/app(?:\/|$)/.test(window.location.pathname) || Boolean(document.querySelector('.app-layout'));
  }

  function openWizard(initialData) {
    if (!isAuthenticatedApp()) return false;
    if (root) closeWizard();
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    wizard = freshWizard(initialData);
    root = document.createElement('div');
    root.id = 'keep-onboarding-root';
    document.body.appendChild(root);
    document.body.style.overflow = 'hidden';
    paint();
    return true;
  }

  function closeWizard() {
    if (!root) return;
    root.remove();
    root = null;
    document.body.style.overflow = previousOverflow;
    if (previousFocus && previousFocus.isConnected) previousFocus.focus();
  }

  function captureStep(form) {
    var values = Object.fromEntries(new FormData(form).entries());
    if (wizard.step === 1) {
      values.name = normalizeName(values.name);
      values.domain = normalizeDomain(values.domain);
      if (values.name.length < 2) {
        form.elements.name.setCustomValidity('Informe pelo menos 2 caracteres.');
      } else {
        form.elements.name.setCustomValidity('');
      }
      if (values.domain.length < 3 || values.domain.indexOf('.') === -1 || /\s/.test(values.domain)) {
        form.elements.domain.setCustomValidity('Informe um domínio válido, como marca.pt.');
      } else {
        form.elements.domain.setCustomValidity('');
      }
      if (!form.reportValidity()) return false;
    }
    if (wizard.step === 4) {
      var tone = String(values.tone || '').trim();
      var imagery = String(values.imageryStyle || '').trim();
      if (form.elements.tone) {
        form.elements.tone.setCustomValidity(tone.length < TONE_MIN ? ('Escreva pelo menos ' + TONE_MIN + ' caracteres no prompt mestre.') : '');
      }
      if (form.elements.imageryStyle) {
        form.elements.imageryStyle.setCustomValidity(imagery.length < IMAGE_MIN ? ('Escreva pelo menos ' + IMAGE_MIN + ' caracteres no sistema visual.') : '');
      }
      if (!form.reportValidity()) return false;
      values.styleRef = String(wizard.data.styleRef || values.styleRef || '');
    }
    wizard.data = Object.assign({}, wizard.data, values);
    return true;
  }

  function readStyleFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file) return reject(new Error('Escolha um ficheiro de imagem.'));
      if (!/^image\//.test(file.type || '')) return reject(new Error('Envie uma imagem (PNG, JPG ou WebP).'));
      if (file.size > 4.5 * 1024 * 1024) return reject(new Error('A imagem deve ter no máximo 4,5 MB.'));
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(new Error('Não foi possível ler a imagem.')); };
      reader.readAsDataURL(file);
    });
  }

  document.addEventListener('click', function (event) {
    if (!root) return;
    var action = event.target.closest('[data-ko-action]');
    if (action) {
      event.preventDefault();
      if (action.dataset.koAction === 'close') closeWizard();
      if (action.dataset.koAction === 'back') {
        var form = root.querySelector('form[data-ko-step]');
        if (form) captureStep(form);
        renderStep(wizard.step - 1);
      }
      if (action.dataset.koAction === 'pick-style-ref') {
        var fileInput = root.querySelector('#ko-style-file');
        if (fileInput) fileInput.click();
      }
      if (action.dataset.koAction === 'clear-style-ref') {
        wizard.data.styleRef = '';
        paint();
      }
      return;
    }
    if (event.target.matches('[data-ko-backdrop]')) closeWizard();
  });

  document.addEventListener('change', function (event) {
    if (!root || event.target.id !== 'ko-style-file') return;
    var input = event.target;
    var file = input.files && input.files[0];
    readStyleFile(file).then(function (dataUrl) {
      wizard.data.styleRef = dataUrl;
      var hidden = root.querySelector('#ko-style-ref');
      if (hidden) hidden.value = dataUrl;
      paint();
    }).catch(function (error) {
      wizard.error = error.message || 'Falha no upload.';
      paint();
    }).finally(function () {
      input.value = '';
    });
  });

  document.addEventListener('submit', function (event) {
    if (!root || !event.target.matches('[data-ko-step]')) return;
    event.preventDefault();
    var form = event.target;
    if (!captureStep(form)) return;
    if (wizard.step < 5) {
      renderStep(wizard.step + 1);
      return;
    }
    var submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    submit.textContent = 'Criando workspace...';
    try {
      wizard.result = createWorkspace(wizard.data);
      wizard.complete = true;
      wizard.error = '';
      paint();
      try {
        window.dispatchEvent(new CustomEvent('keep:workspace-created', {
          detail: {
            name: wizard.result && wizard.result.name,
            domain: wizard.data.domain,
            stack: wizard.data.stack,
            langs: wizard.data.langs
          }
        }));
      } catch (e) {}
      if (window.KeepHarvest && typeof window.KeepHarvest.run === 'function' && wizard.data.domain) {
        window.KeepHarvest.run({
          name: wizard.data.name,
          domain: wizard.data.domain,
          stack: wizard.data.stack || 'auto',
          langs: wizard.data.langs || 'PT-BR'
        }).then(function (result) {
          if (!result || !result.radar) return;
          window.KeepHarvest.applyToCustomWorkspace(wizard.data.name, result.radar);
          if (window.KeepHarvest.persistRemote) {
            window.KeepHarvest.persistRemote(wizard.data.name, result);
          }
          window.dispatchEvent(new CustomEvent('keep:harvest-complete', {
            detail: { name: wizard.data.name, result: result }
          }));
        }).catch(function () {
          window.dispatchEvent(new CustomEvent('keep:harvest-failed', {
            detail: { name: wizard.data.name, domain: wizard.data.domain }
          }));
        });
      }
    } catch (error) {
      wizard.error = error.message || 'Não foi possível criar o workspace.';
      paint();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (!root) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeWizard();
      return;
    }
    if (event.key !== 'Tab') return;
    var focusable = Array.from(root.querySelectorAll('button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])'));
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  function setWorkspaceActive(name, active) {
    var key = String(name || '').trim();
    if (!key) throw new TypeError('Informe o nome do workspace.');
    var uiState = readObject(UI_STORAGE_KEY);
    var disabled = Array.isArray(uiState.disabledWorkspaces) ? uiState.disabledWorkspaces.slice() : [];
    disabled = disabled.filter(function (n) { return n !== key; });
    if (!active) disabled.push(key);
    try {
      localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(Object.assign({}, uiState, {
        disabledWorkspaces: disabled
      })));
    } catch (error) {
      throw new Error('O navegador não permitiu atualizar este workspace.');
    }
    window.dispatchEvent(new CustomEvent('keep:workspace-toggled', { detail: { name: key, active: !!active } }));
    return true;
  }

  window.KeepOnboarding = Object.freeze({
    openWizard: openWizard,
    renderStep: renderStep,
    createWorkspace: createWorkspace,
    setWorkspaceActive: setWorkspaceActive,
    closeWizard: closeWizard
  });
})();
