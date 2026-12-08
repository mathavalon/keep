(function (window) {
  'use strict';

  var STORAGE_KEY = 'keep-ui-v1';
  var ADAPTERS = {
    wordpress: {
      label: 'WordPress (CMS)',
      endpointHint: 'https://seusite.com/wp-json/keep/v1/publish',
      validate: function (endpoint) {
        return endpoint.pathname.replace(/\/+$/, '') === '/wp-json/keep/v1/publish'
          ? ''
          : 'No WordPress, use o endpoint /wp-json/keep/v1/publish.';
      },
      guide: [
        'No WordPress, instale (ou peça ao time técnico) o plugin Keep Publish Bridge.',
        'Em Ajustes → Keep Bridge, gere uma chave do site e guarde-a.',
        'O endpoint fica em /wp-json/keep/v1/publish no domínio da marca.',
        'Confirme que o site responde em HTTPS e que o Keep pode chamar esse URL.'
      ]
    },
    'static-html': {
      label: 'HTML estático (sem CMS)',
      endpointHint: 'https://api.seusite.com/keep/publish',
      validate: function () { return ''; },
      guide: [
        'Para sites sem WordPress/CMS: um receptor HTTPS (Worker, função ou API pequena).',
        'O receptor valida o cabeçalho X-Keep-Site-Key e o JSON do Keep.',
        'Ele grava o HTML limpo e dispara o build/publicação do site estático.',
        'Responda com { ok, url, remoteId } e trate idempotencyKey para não duplicar.'
      ]
    },
    custom: {
      label: 'HTTP customizado (sua API)',
      endpointHint: 'https://api.seusite.com/cms/keep-publish',
      validate: function () { return ''; },
      guide: [
        'Quando você já tem CMS ou middleware próprio: exponha um endpoint HTTPS.',
        'Receba POST JSON com X-Keep-Site-Key e o contrato Keep (v, slug, title, html…).',
        'Traduza draft/publish e os campos para o formato interno do seu sistema.',
        'Devolva { ok, url, remoteId } sem mudar o contrato do Keep.'
      ]
    }
  };
  var STACKS = Object.keys(ADAPTERS);
  var MODES = ['draft', 'publish'];
  var STATUSES = ['connected', 'pending', 'error'];
  var DEFAULTS = {
    stack: 'wordpress',
    endpoint: '',
    siteKey: '',
    mode: 'draft',
    status: 'pending'
  };

  function readState() {
    try {
      var value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch (error) {
      return {};
    }
  }

  function writeState(state) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function workspaceKey(workspaceName) {
    var key = String(workspaceName || '').trim();
    if (!key) throw new TypeError('Informe o nome do workspace.');
    return key;
  }

  function copyConfig(config) {
    if (!config || typeof config !== 'object') {
      throw new TypeError('Informe uma configuração de conexão.');
    }

    var normalized = {
      stack: String(config.stack || ''),
      endpoint: String(config.endpoint || '').trim(),
      siteKey: String(config.siteKey || '').trim(),
      mode: String(config.mode || ''),
      status: String(config.status || '')
    };

    if (STACKS.indexOf(normalized.stack) === -1) {
      throw new TypeError('Stack de publicação inválido.');
    }
    if (MODES.indexOf(normalized.mode) === -1) {
      throw new TypeError('Modo de publicação inválido.');
    }
    if (STATUSES.indexOf(normalized.status) === -1) {
      throw new TypeError('Status de conexão inválido.');
    }

    return normalized;
  }

  function getConfig(workspaceName) {
    var key = workspaceKey(workspaceName);
    var state = readState();
    var config = state.connectors && state.connectors[key];
    if (!config) return null;

    try {
      return copyConfig(config);
    } catch (error) {
      return null;
    }
  }

  function clearConfig(workspaceName) {
    var key = workspaceKey(workspaceName);
    var state = readState();
    if (!state.connectors || !Object.prototype.hasOwnProperty.call(state.connectors, key)) return false;
    delete state.connectors[key];
    writeState(state);
    return true;
  }

  function saveConfig(workspaceName, config) {
    var key = workspaceKey(workspaceName);
    var normalized = copyConfig(config);
    var state = readState();
    state.connectors = state.connectors && typeof state.connectors === 'object'
      ? state.connectors
      : {};
    state.connectors[key] = normalized;
    writeState(state);
    return copyConfig(normalized);
  }

  function inspectConfig(config) {
    if (!config) return 'Salve a configuração antes de testar.';
    if (!config.endpoint) return 'Informe o endpoint HTTPS do site.';
    if (!config.siteKey) return 'Informe a chave do site.';

    var endpoint;
    try {
      endpoint = new URL(config.endpoint);
    } catch (error) {
      return 'O endpoint precisa ser uma URL válida.';
    }

    if (endpoint.protocol !== 'https:') {
      return 'Use um endpoint HTTPS para esta conexão.';
    }
    return ADAPTERS[config.stack].validate(endpoint);
  }

  function parseJsonSafe(response) {
    return response.text().then(function (text) {
      if (!text) return {};
      try {
        return JSON.parse(text);
      } catch (error) {
        return { ok: false, error: 'O receptor não devolveu JSON válido.' };
      }
    });
  }

  function postToBridge(config, body) {
    return fetch(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Keep-Site-Key': config.siteKey
      },
      body: JSON.stringify(body)
    });
  }

  function networkErrorMessage(error) {
    var detail = error && error.message ? String(error.message) : '';
    if (/Failed to fetch|NetworkError|Load failed|CORS/i.test(detail)) {
      return 'Não foi possível alcançar o endpoint. Confira HTTPS, se o bridge está ativo e se o site permite a origem do Keep (CORS).';
    }
    return detail || 'Falha de rede ao falar com o bridge.';
  }

  async function testConnection(workspaceName) {
    var key = workspaceKey(workspaceName);
    var config = getConfig(key);
    var problem = inspectConfig(config);
    if (problem) {
      if (config) saveConfig(key, Object.assign({}, config, { status: 'error' }));
      return { ok: false, message: problem };
    }

    try {
      // Probe: versão inválida. 401 = chave errada; 400/ok = receptor alcançado.
      var response = await postToBridge(config, { v: 0, probe: true, workspace: key });
      if (response.status === 401 || response.status === 403) {
        saveConfig(key, Object.assign({}, config, { status: 'error' }));
        return { ok: false, message: 'Chave do site rejeitada pelo receptor.' };
      }
      if (response.status >= 500) {
        saveConfig(key, Object.assign({}, config, { status: 'error' }));
        return { ok: false, message: 'O receptor respondeu com erro de servidor (' + response.status + ').' };
      }
      saveConfig(key, Object.assign({}, config, { status: 'connected' }));
      return {
        ok: true,
        message: 'Conexão confirmada com ' + ADAPTERS[config.stack].label + '.'
      };
    } catch (error) {
      saveConfig(key, Object.assign({}, config, { status: 'error' }));
      return { ok: false, message: networkErrorMessage(error) };
    }
  }

  function copyPayload(payload) {
    var requiredStrings = [
      'workspace',
      'slug',
      'title',
      'excerpt',
      'html',
      'templateId',
      'language',
      'idempotencyKey'
    ];

    if (!payload || typeof payload !== 'object' || payload.v !== 1) {
      throw new TypeError('Payload de publicação inválido.');
    }
    for (var index = 0; index < requiredStrings.length; index += 1) {
      var field = requiredStrings[index];
      if (typeof payload[field] !== 'string' || !payload[field].trim()) {
        throw new TypeError('Campo obrigatório ausente no payload: ' + field + '.');
      }
    }
    if (MODES.indexOf(payload.mode) === -1) {
      throw new TypeError('Modo inválido no payload de publicação.');
    }

    return {
      v: 1,
      workspace: payload.workspace,
      slug: payload.slug,
      title: payload.title,
      excerpt: payload.excerpt,
      html: payload.html,
      templateId: payload.templateId,
      language: payload.language,
      mode: payload.mode,
      idempotencyKey: payload.idempotencyKey
    };
  }

  function publicUrl(config, payload) {
    try {
      var endpoint = new URL(config.endpoint);
      return endpoint.origin + '/' + payload.slug.replace(/^\/+|\/+$/g, '');
    } catch (error) {
      return undefined;
    }
  }

  async function publish(workspaceName, payload) {
    var key = workspaceKey(workspaceName);
    var config = getConfig(key);
    var problem = inspectConfig(config);
    if (problem) return { ok: false, error: problem };

    var normalizedPayload;
    try {
      normalizedPayload = copyPayload(payload);
    } catch (error) {
      return { ok: false, error: error.message };
    }
    if (normalizedPayload.workspace !== key) {
      return { ok: false, error: 'O workspace do payload não corresponde ao workspace ativo.' };
    }

    try {
      var response = await postToBridge(config, normalizedPayload);
      var body = await parseJsonSafe(response);

      if (response.status === 401 || response.status === 403) {
        saveConfig(key, Object.assign({}, config, { status: 'error' }));
        return { ok: false, error: 'Chave do site rejeitada pelo receptor.' };
      }
      if (!response.ok || body.ok === false) {
        return {
          ok: false,
          error: (body && body.error) || ('O receptor respondeu ' + response.status + '.')
        };
      }

      var result = {
        ok: true,
        url: body.url || publicUrl(config, normalizedPayload),
        remoteId: body.remoteId ? String(body.remoteId) : undefined
      };
      var state = readState();
      state.lastPublish = {
        workspace: key,
        payload: normalizedPayload,
        response: result,
        publishedAt: new Date().toISOString()
      };
      writeState(state);
      if (config.status !== 'connected') {
        saveConfig(key, Object.assign({}, config, { status: 'connected' }));
      }
      return result;
    } catch (error) {
      return { ok: false, error: networkErrorMessage(error) };
    }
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

  function option(value, label, selected) {
    return '<option value="' + value + '"' + (value === selected ? ' selected' : '') + '>' +
      label + '</option>';
  }

  function guideList(stack) {
    var steps = (ADAPTERS[stack] && ADAPTERS[stack].guide) || [];
    return '<ol class="keep-bridge-guide">' + steps.map(function (step) {
      return '<li>' + escapeHtml(step) + '</li>';
    }).join('') + '</ol>';
  }

  function stepDots(active) {
    return '<div class="keep-bridge-dots" aria-hidden="true">' +
      [1, 2, 3].map(function (n) {
        return '<span class="' + (n === active ? 'is-active' : (n < active ? 'is-done' : '')) + '"></span>';
      }).join('') +
      '</div>';
  }

  function renderSetup(workspaceName) {
    var key = workspaceKey(workspaceName);
    var saved = getConfig(key);
    var config = saved || DEFAULTS;
    var endpointValue = config.endpoint || (ADAPTERS[config.stack] && ADAPTERS[config.stack].endpointHint) || '';
    var statusCopy = {
      connected: 'Conectado e pronto para publicar',
      pending: 'Preencha endpoint e chave para conectar',
      error: 'Revise endpoint, chave ou CORS no site'
    };
    var startStep = saved && saved.endpoint && saved.siteKey ? 3 : 1;

    return '<form class="keep-connector-setup keep-bridge-wizard" data-keep-connector-form data-workspace="' +
      escapeHtml(key) + '" data-bridge-step="' + startStep + '">' +
      stepDots(startStep) +
      '<div class="keep-bridge-panel" data-bridge-panel="1"' + (startStep === 1 ? '' : ' hidden') + '>' +
      '<p class="keep-bridge-lead">Passo 1 · Como o site recebe o artigo?</p>' +
      '<p>O Keep sempre envia o mesmo pacote. Você escolhe o tipo de receptor no site da marca. Isso não substitui o CMS / Site: lá fica o domínio; aqui fica o caminho de entrega.</p>' +
      '<label class="field"><span>Tipo de receptor</span><select name="stack" data-keep-bridge-stack>' +
      option('wordpress', 'WordPress (CMS com plugin Keep)', config.stack) +
      option('static-html', 'HTML estático (site sem CMS)', config.stack) +
      option('custom', 'HTTP customizado (sua API ou middleware)', config.stack) +
      '</select><small>HTML estático e HTTP customizado não são “outro CMS”. São formas de receber o artigo quando o site não usa WordPress ou quando você já tem API própria.</small></label>' +
      '<label class="field"><span>Modo padrão ao publicar</span><select name="mode">' +
      option('draft', 'Salvar como rascunho', config.mode) +
      option('publish', 'Publicar na hora', config.mode) +
      '</select><small>Rascunho é o padrão seguro até você confiar no fluxo.</small></label>' +
      '</div>' +
      '<div class="keep-bridge-panel" data-bridge-panel="2"' + (startStep === 2 ? '' : ' hidden') + '>' +
      '<p class="keep-bridge-lead">Passo 2 · Prepare o site</p>' +
      '<p data-keep-bridge-stack-label>Siga estes passos no receptor <strong>' +
      escapeHtml(ADAPTERS[config.stack].label) + '</strong> antes de colar endpoint e chave.</p>' +
      '<div data-keep-bridge-guide>' + guideList(config.stack) + '</div>' +
      '<div class="modal-note">A chave fica só no servidor do site. No Keep você cola a mesma chave para autenticar o envio.</div>' +
      '</div>' +
      '<div class="keep-bridge-panel" data-bridge-panel="3"' + (startStep === 3 ? '' : ' hidden') + '>' +
      '<p class="keep-bridge-lead">Passo 3 · Conectar</p>' +
      '<p>Informe o endpoint HTTPS e a chave gerada no site. Ao conectar, o Keep valida a conversa com o receptor.</p>' +
      '<label class="field"><span>Endpoint HTTPS</span><input name="endpoint" type="url" required ' +
      'value="' + escapeHtml(endpointValue) + '" placeholder="' +
      escapeHtml(ADAPTERS[config.stack].endpointHint) + '" data-keep-bridge-endpoint>' +
      '<small>WordPress: /wp-json/keep/v1/publish. HTML estático ou HTTP customizado: o URL do seu receptor.</small></label>' +
      '<label class="field"><span>Chave do site</span><input name="siteKey" type="password" required ' +
      'value="' + escapeHtml(config.siteKey) + '" autocomplete="off" placeholder="Cole a chave gerada no site">' +
      '<small>Enviada no cabeçalho X-Keep-Site-Key em cada publicação.</small></label>' +
      '<input name="status" type="hidden" value="' + escapeHtml(config.status) + '">' +
      '<div class="modal-note" data-keep-connector-status role="status">' +
      statusCopy[config.status] + '.</div>' +
      '</div>' +
      '<div class="keep-connector-actions">' +
      '<button class="btn secondary" type="button" data-keep-bridge-back' +
      (startStep === 1 ? ' hidden' : '') + '>Voltar</button>' +
      '<button class="btn" type="button" data-keep-bridge-next' +
      (startStep === 3 ? ' hidden' : '') + '>Continuar</button>' +
      '<button class="btn" type="submit" data-keep-bridge-save' +
      (startStep === 3 ? '' : ' hidden') + '>Conectar</button>' +
      '</div>' +
      '</form>';
  }

  function setWizardStep(form, step) {
    if (!form) return;
    step = Math.max(1, Math.min(3, Number(step) || 1));
    form.setAttribute('data-bridge-step', String(step));
    form.querySelectorAll('[data-bridge-panel]').forEach(function (panel) {
      var n = Number(panel.getAttribute('data-bridge-panel'));
      if (n === step) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
    form.querySelectorAll('.keep-bridge-dots span').forEach(function (dot, index) {
      var n = index + 1;
      dot.classList.toggle('is-active', n === step);
      dot.classList.toggle('is-done', n < step);
    });
    var back = form.querySelector('[data-keep-bridge-back]');
    var next = form.querySelector('[data-keep-bridge-next]');
    var save = form.querySelector('[data-keep-bridge-save]');
    if (back) {
      if (step === 1) back.setAttribute('hidden', '');
      else back.removeAttribute('hidden');
    }
    if (next) {
      if (step === 3) next.setAttribute('hidden', '');
      else next.removeAttribute('hidden');
    }
    if (save) {
      if (step === 3) save.removeAttribute('hidden');
      else save.setAttribute('hidden', '');
    }
  }

  function syncGuide(form) {
    if (!form) return;
    var stackSelect = form.querySelector('[data-keep-bridge-stack]');
    var stack = stackSelect ? stackSelect.value : 'wordpress';
    var adapter = ADAPTERS[stack] || ADAPTERS.wordpress;
    var guide = form.querySelector('[data-keep-bridge-guide]');
    var label = form.querySelector('[data-keep-bridge-stack-label]');
    var endpoint = form.querySelector('[data-keep-bridge-endpoint]');
    if (guide) guide.innerHTML = guideList(stack);
    if (label) {
      label.innerHTML = 'Siga estes passos no receptor <strong>' + escapeHtml(adapter.label) +
        '</strong> antes de colar endpoint e chave.';
    }
    if (endpoint && (!endpoint.value || /seusite\.com/i.test(endpoint.value))) {
      endpoint.placeholder = adapter.endpointHint;
      if (!endpoint.value || /seusite\.com/i.test(endpoint.value)) {
        endpoint.value = adapter.endpointHint;
      }
    }
  }

  window.KeepConnectors = {
    getConfig: getConfig,
    saveConfig: saveConfig,
    clearConfig: clearConfig,
    testConnection: testConnection,
    publish: publish,
    renderSetup: renderSetup,
    setWizardStep: setWizardStep,
    syncGuide: syncGuide
  };
})(window);
