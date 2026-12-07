(function (window) {
  'use strict';

  var STORAGE_KEY = 'keep-ui-v1';
  var ADAPTERS = {
    wordpress: {
      label: 'WordPress REST',
      validate: function (endpoint) {
        return endpoint.pathname.replace(/\/+$/, '') === '/wp-json/keep/v1/publish'
          ? ''
          : 'No WordPress, use o endpoint /wp-json/keep/v1/publish.';
      },
      simulate: function (config, payload) {
        return simulatedResponse('wp', config, payload);
      }
    },
    'static-html': {
      label: 'receptor de HTML estático',
      validate: function () { return ''; },
      simulate: function (config, payload) {
        return simulatedResponse('html', config, payload);
      }
    },
    custom: {
      label: 'endpoint HTTP customizado',
      validate: function () { return ''; },
      simulate: function (config, payload) {
        return simulatedResponse('custom', config, payload);
      }
    }
  };
  var STACKS = Object.keys(ADAPTERS);
  var MODES = ['draft', 'publish'];
  var STATUSES = ['connected', 'pending', 'error'];
  var DEFAULTS = {
    stack: 'wordpress',
    endpoint: 'https://seusite.com/wp-json/keep/v1/publish',
    siteKey: 'demo-key',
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

  function delay(milliseconds) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, milliseconds);
    });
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

  async function testConnection(workspaceName) {
    var key = workspaceKey(workspaceName);
    await delay(650);

    var config = getConfig(key);
    var problem = inspectConfig(config);
    if (problem) {
      if (config) saveConfig(key, Object.assign({}, config, { status: 'error' }));
      return { ok: false, message: problem };
    }

    saveConfig(key, Object.assign({}, config, { status: 'connected' }));
    return {
      ok: true,
      message: 'Conexão simulada com ' + ADAPTERS[config.stack].label + ' concluída.'
    };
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

  function simulatedResponse(prefix, config, payload) {
    return {
      ok: true,
      url: publicUrl(config, payload),
      remoteId: prefix + '-demo-' + payload.idempotencyKey
    };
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

    await delay(800);

    var response = ADAPTERS[config.stack].simulate(config, normalizedPayload);
    var state = readState();
    state.lastPublish = {
      workspace: key,
      payload: normalizedPayload,
      response: response,
      publishedAt: new Date().toISOString()
    };
    writeState(state);
    return response;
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

  function renderSetup(workspaceName) {
    var key = workspaceKey(workspaceName);
    var saved = getConfig(key);
    var config = saved || DEFAULTS;
    var statusCopy = {
      connected: 'Conexão simulada pronta',
      pending: 'Configuração ainda não testada',
      error: 'Revise os dados da conexão'
    };

    return '<form class="keep-connector-setup" data-keep-connector-form data-workspace="' +
      escapeHtml(key) + '">' +
      '<p>Escolha a stack e informe onde o Keep entregaria o mesmo payload de publicação.</p>' +
      '<div class="form-grid">' +
      '<label class="field"><span>Stack do site</span><select name="stack">' +
      option('wordpress', 'WordPress', config.stack) +
      option('static-html', 'HTML estático', config.stack) +
      option('custom', 'HTTP customizado', config.stack) +
      '</select></label>' +
      '<label class="field"><span>Modo padrão</span><select name="mode">' +
      option('draft', 'Salvar como rascunho', config.mode) +
      option('publish', 'Publicar', config.mode) +
      '</select></label>' +
      '</div>' +
      '<label class="field"><span>Endpoint HTTPS</span><input name="endpoint" type="url" required ' +
      'value="' + escapeHtml(config.endpoint) + '" placeholder="https://seusite.com/wp-json/keep/v1/publish">' +
      '<small>WordPress usa /wp-json/keep/v1/publish. Outras stacks usam o endpoint informado.</small></label>' +
      '<label class="field"><span>Chave do site</span><input name="siteKey" type="text" required ' +
      'value="' + escapeHtml(config.siteKey) + '" autocomplete="off">' +
      '<small>Na demonstração, use demo-key. Nenhuma credencial real é enviada.</small></label>' +
      '<input name="status" type="hidden" value="' + escapeHtml(config.status) + '">' +
      '<div class="modal-note" data-keep-connector-status role="status">' +
      statusCopy[config.status] + '.</div>' +
      '<div class="keep-connector-actions">' +
      '<button class="btn secondary" type="button" data-keep-connector-test>Testar conexão</button>' +
      '<button class="btn" type="submit">Salvar conexão</button>' +
      '</div>' +
      '</form>';
  }

  window.KeepConnectors = {
    getConfig: getConfig,
    saveConfig: saveConfig,
    clearConfig: clearConfig,
    testConnection: testConnection,
    publish: publish,
    renderSetup: renderSetup
  };
})(window);
