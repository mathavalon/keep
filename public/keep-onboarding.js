(function () {
  'use strict';

  var UI_STORAGE_KEY = 'keep-ui-v1';
  var WORKSPACES_STORAGE_KEY = 'keep-workspaces-v1';
  var STACKS = ['wordpress', 'static-html', 'custom'];
  var TEMPLATES = ['digest', 'editorial'];
  var LANGUAGES = ['PT-PT', 'EN-US', 'DE', 'NL', 'FR'];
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
        imageryStyle: 'editorial clean'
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
    if (name.length < 2) throw new Error('Informe um nome de marca com pelo menos 2 caracteres.');
    if (domain.length < 3 || domain.indexOf('.') === -1 || /\s/.test(domain)) {
      throw new Error('Informe um domínio válido, como marca.pt.');
    }
    if (STACKS.indexOf(data.stack) === -1) throw new Error('Escolha uma stack válida.');
    if (LANGUAGES.indexOf(data.langs) === -1) throw new Error('Escolha um idioma válido.');
    if (TEMPLATES.indexOf(data.templateId) === -1) throw new Error('Escolha um template válido.');
    if (!String(data.tone || '').trim()) throw new Error('Descreva o tom de voz da marca.');
    if (!String(data.imageryStyle || '').trim()) throw new Error('Escolha um estilo de imagem.');
    return Object.assign({}, data, { name: name, domain: domain });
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
    var heart = buildHeart(data);
    var customWorkspaces = setOwnEntry(currentWorkspaces, workspace.name, workspace);
    var currentHearts = Object.assign(
      {},
      parallelState.brandHearts || {},
      uiState.brandHearts || {}
    );
    var brandHearts = setOwnEntry(currentHearts, workspace.name, heart);

    try {
      localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(Object.assign({}, uiState, {
        customWorkspaces: customWorkspaces,
        brandHearts: brandHearts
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
    window.dispatchEvent(new CustomEvent('keep:workspace-created', { detail: result }));
    return result;
  }

  function icon(name) {
    var paths = {
      close: 'M6 6l12 12M18 6L6 18',
      back: 'M19 12H5m6-6-6 6 6 6',
      arrow: 'M5 12h14m-6-6 6 6-6 6',
      check: 'M5 12l4 4L19 6'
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

  function stepMarkup() {
    var data = wizard.data;
    if (wizard.step === 1) {
      return '<div class="ko-heading"><span>01 / NOVA MARCA</span><h2>Onde essa marca mora?</h2><p>Comece pelo nome e pelo endereço principal do site.</p></div>' +
        '<form class="ko-form" data-ko-step="1">' +
        field('Nome da marca', 'name', data.name, { placeholder: 'Ex.: Minha Marca', maxlength: 70, autofocus: true }) +
        field('Domínio', 'domain', data.domain, { placeholder: 'minhamarca.pt', maxlength: 160 }) +
        '<p class="ko-note">Nenhuma conexão será feita. Os dados ficam somente neste navegador.</p>' +
        actions('Continuar') + '</form>';
    }
    if (wizard.step === 2) {
      return '<div class="ko-heading"><span>02 / STACK DO SITE</span><h2>Como o site é construído?</h2><p>Essa escolha prepara a conexão certa para uma etapa futura.</p></div>' +
        '<form class="ko-form" data-ko-step="2"><div class="ko-option-grid">' +
        optionCard('stack', 'wordpress', 'WordPress', 'Site com painel e plugins.', data.stack) +
        optionCard('stack', 'static-html', 'HTML estático', 'Ficheiros publicados sem CMS.', data.stack) +
        optionCard('stack', 'custom', 'Custom', 'Stack própria ou integração HTTP.', data.stack) +
        '</div>' + actions('Continuar') + '</form>';
    }
    if (wizard.step === 3) {
      return '<div class="ko-heading"><span>03 / CONTEÚDO</span><h2>Qual é o ponto de partida editorial?</h2><p>Defina o idioma principal e o formato preferido para novos artigos.</p></div>' +
        '<form class="ko-form" data-ko-step="3"><label class="ko-field"><span>Idioma principal</span><select name="langs" required>' +
        [['PT-BR', 'Português (Brasil)'], ['PT-PT', 'Português (Portugal)'], ['EN-GB', 'English (UK)'], ['EN-US', 'English (US)'], ['DE', 'Deutsch'], ['NL', 'Nederlands'], ['FR', 'Français'], ['ES', 'Español'], ['IT', 'Italiano']].map(function (language) {
          return '<option value="' + language[0] + '"' + (data.langs === language[0] ? ' selected' : '') + '>' + language[1] + '</option>';
        }).join('') + '</select></label><div class="ko-field"><span>Template preferido</span><div class="ko-option-grid ko-option-grid-two">' +
        optionCard('templateId', 'digest', 'Digest', 'Leitura leve, escaneável e objetiva.', data.templateId) +
        optionCard('templateId', 'editorial', 'Editorial', 'Leitura completa com detalhes e contexto.', data.templateId) +
        '</div></div>' + actions('Continuar') + '</form>';
    }
    if (wizard.step === 4) {
      return '<div class="ko-heading"><span>04 / BRAND HEART</span><h2>Como essa marca fala e aparece?</h2><p>Uma direção curta já ajuda a manter voz e imagem consistentes.</p></div>' +
        '<form class="ko-form" data-ko-step="4"><label class="ko-field"><span>Tom de voz curto</span><textarea name="tone" maxlength="180" placeholder="Ex.: direto, técnico e acolhedor" autofocus required>' +
        escapeHtml(data.tone) + '</textarea><small>Use poucas palavras. Você poderá aprofundar depois.</small></label>' +
        '<label class="ko-field"><span>Estilo de imagem</span><select name="imageryStyle" required>' +
        ['editorial clean', 'foto real', 'produto em destaque', 'ilustração contemporânea'].map(function (style) {
          return '<option value="' + style + '"' + (data.imageryStyle === style ? ' selected' : '') + '>' +
            style.charAt(0).toUpperCase() + style.slice(1) + '</option>';
        }).join('') + '</select></label>' + actions('Revisar') + '</form>';
    }
    return '<div class="ko-heading"><span>05 / REVISÃO</span><h2>Pronto para criar o workspace?</h2><p>Confira a base da marca. Tudo poderá ser ajustado depois.</p></div>' +
      '<form class="ko-form" data-ko-step="5"><div class="ko-review">' +
      reviewRow('Marca', data.name) +
      reviewRow('Domínio', data.domain) +
      reviewRow('Stack', { wordpress: 'WordPress', 'static-html': 'HTML estático', custom: 'Custom' }[data.stack]) +
      reviewRow('Idioma', data.langs) +
      reviewRow('Template', data.templateId === 'editorial' ? 'Editorial · Leitura completa' : 'Digest · Leitura leve') +
      reviewRow('Tom de voz', data.tone) +
      reviewRow('Imagem', data.imageryStyle) +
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
      var target = root.querySelector('[autofocus], input:not([type="radio"]), select, button');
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
    wizard.data = Object.assign({}, wizard.data, values);
    return true;
  }

  document.addEventListener('click', function (event) {
    if (!root) return;
    var action = event.target.closest('[data-ko-action]');
    if (action) {
      event.preventDefault();
      if (action.dataset.koAction === 'close') closeWizard();
      if (action.dataset.koAction === 'back') renderStep(wizard.step - 1);
      return;
    }
    if (event.target.matches('[data-ko-backdrop]')) closeWizard();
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
    var focusable = Array.from(root.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'));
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

  function deleteWorkspace(name) {
    var key = String(name || '').trim();
    if (!key) throw new TypeError('Informe o nome do workspace.');
    var uiState = readObject(UI_STORAGE_KEY);
    var parallelState = readObject(WORKSPACES_STORAGE_KEY);
    var currentWorkspaces = Object.assign(
      {},
      parallelState.customWorkspaces || {},
      uiState.customWorkspaces || {}
    );
    if (!Object.prototype.hasOwnProperty.call(currentWorkspaces, key)) {
      throw new Error('Workspace não encontrado.');
    }
    delete currentWorkspaces[key];
    var currentHearts = Object.assign(
      {},
      parallelState.brandHearts || {},
      uiState.brandHearts || {}
    );
    delete currentHearts[key];
    try {
      localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(Object.assign({}, uiState, {
        customWorkspaces: currentWorkspaces,
        brandHearts: currentHearts,
        brand: uiState.brand === key ? undefined : uiState.brand
      })));
      localStorage.setItem(WORKSPACES_STORAGE_KEY, JSON.stringify({
        customWorkspaces: currentWorkspaces,
        brandHearts: currentHearts
      }));
    } catch (error) {
      throw new Error('O navegador não permitiu excluir este workspace.');
    }
    window.dispatchEvent(new CustomEvent('keep:workspace-deleted', { detail: { name: key } }));
    return true;
  }

  window.KeepOnboarding = Object.freeze({
    openWizard: openWizard,
    renderStep: renderStep,
    createWorkspace: createWorkspace,
    deleteWorkspace: deleteWorkspace,
    closeWizard: closeWizard
  });
})();
