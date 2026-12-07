(function (root) {
  'use strict';

  var LOCAL_URL = 'http://127.0.0.1:8787/harvest';

  function config() {
    var cfg = root.KeepHarvestConfig || {};
    return {
      functionUrl: cfg.functionUrl || root.KEEP_HARVEST_URL || '',
      anonKey: cfg.anonKey || '',
      localUrl: cfg.localUrl || LOCAL_URL
    };
  }

  function candidates() {
    var cfg = config();
    var list = [];
    try {
      var saved = JSON.parse(root.localStorage.getItem('keep-ui-v1') || '{}');
      if (saved.harvestUrl) list.push(String(saved.harvestUrl).replace(/\/$/, ''));
    } catch (e) {}
    if (cfg.functionUrl) list.push(String(cfg.functionUrl).replace(/\/$/, ''));
    list.push(cfg.localUrl);
    return list.filter(Boolean);
  }

  function authHeaders(url) {
    var headers = { 'Content-Type': 'application/json' };
    var cfg = config();
    var token = '';
    try {
      token = (root.KeepAuth && root.KeepAuth.session && root.KeepAuth.session.access_token) || '';
    } catch (e) {}
    if (!token && cfg.anonKey) token = cfg.anonKey;
    if (token) headers.Authorization = 'Bearer ' + token;
    if (cfg.anonKey && String(url).indexOf('supabase.co') !== -1) {
      headers.apikey = cfg.anonKey;
    }
    return headers;
  }

  function health() {
    var urls = candidates();
    var tries = urls.map(function (url) {
      var probe = /\/harvest$/.test(url) ? url.replace(/\/harvest$/, '/health') : url;
      return fetch(probe, { method: 'GET', headers: authHeaders(url) })
        .then(function (r) { return r.ok ? r.json().then(function (b) { return Object.assign({ endpoint: url }, b); }) : Promise.reject(); })
        .catch(function () { return null; });
    });
    return Promise.all(tries).then(function (rows) {
      return rows.find(function (r) { return r && r.ok; }) || { ok: false };
    });
  }

  function postHarvest(url, payload) {
    return fetch(url, {
      method: 'POST',
      headers: authHeaders(url),
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().then(function (body) {
        if (!res.ok || !body || body.ok === false) {
          var err = new Error((body && body.error) || ('Harvest HTTP ' + res.status));
          err.body = body;
          err.status = res.status;
          throw err;
        }
        body._endpoint = url;
        return body;
      });
    });
  }

  function run(input) {
    var payload = {
      name: (input && input.name) || '',
      domain: (input && input.domain) || '',
      stack: (input && input.stack) || 'auto',
      langs: (input && input.langs) || 'PT-BR',
      limit: (input && input.limit) || 60
    };
    var urls = candidates();
    var chain = Promise.reject(new Error('no endpoint'));
    urls.forEach(function (url) {
      chain = chain.catch(function () { return postHarvest(url, payload); });
    });
    return chain;
  }

  function applyToCustomWorkspace(name, radar) {
    if (!name || !radar) return false;
    var key = 'keep-ui-v1';
    var ui = {};
    try { ui = JSON.parse(root.localStorage.getItem(key) || '{}'); } catch (e) { ui = {}; }
    ui.customWorkspaces = ui.customWorkspaces || {};
    if (!ui.customWorkspaces[name]) {
      ui.customWorkspaces[name] = {
        name: name,
        domain: (radar.brandData && radar.brandData.domain) || '',
        createdAt: new Date().toISOString()
      };
    }
    ui.customWorkspaces[name].radar = radar;
    ui.customWorkspaces[name].domain = (radar.brandData && radar.brandData.domain) || ui.customWorkspaces[name].domain || '';
    ui.customWorkspaces[name].harvestedAt = (radar.harvestMeta && radar.harvestMeta.generated_at) || new Date().toISOString();
    try {
      root.localStorage.setItem(key, JSON.stringify(ui));
    } catch (e) {
      return false;
    }
    var parallel = {};
    try { parallel = JSON.parse(root.localStorage.getItem('keep-workspaces-v1') || '{}'); } catch (e2) { parallel = {}; }
    parallel.customWorkspaces = Object.assign({}, parallel.customWorkspaces || {}, ui.customWorkspaces);
    try { root.localStorage.setItem('keep-workspaces-v1', JSON.stringify(parallel)); } catch (e3) {}
    return true;
  }

  function persistRemote(name, result) {
    if (!name || !result || !result.radar) return Promise.resolve({ ok: false, skipped: true });
    var sb = root.KeepSupabase;
    if (!sb || !root.KeepAuth || !root.KeepAuth.session) {
      return Promise.resolve({ ok: false, skipped: true, reason: 'no-auth' });
    }
    return sb.from('keep_workspace_harvests').insert({
      workspace_name: name,
      domain: result.domain || (result.radar.brandData && result.radar.brandData.domain) || '',
      pack: result.radar,
      articles_indexed: result.articles_indexed || 0,
      stack: result.stack || 'auto',
      user_id: root.KeepAuth.session.user.id
    }).select('id').single().then(function (res) {
      if (res.error) return { ok: false, error: res.error.message };
      return { ok: true, id: res.data && res.data.id };
    }).catch(function (err) {
      return { ok: false, error: (err && err.message) || 'persist failed' };
    });
  }

  root.KeepHarvest = {
    config: config,
    candidates: candidates,
    health: health,
    run: run,
    applyToCustomWorkspace: applyToCustomWorkspace,
    persistRemote: persistRemote
  };
})(typeof window !== 'undefined' ? window : globalThis);
