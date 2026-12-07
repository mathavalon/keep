(function (root) {
  'use strict';

  var STORAGE_KEY = 'keep-consent-v1';
  var CATEGORIES = [
    { id: 'necessary', locked: true, gtm: 'keep_consent_necessary', consentMode: ['security_storage'] },
    { id: 'performance', locked: false, gtm: 'keep_consent_performance', consentMode: ['analytics_storage'] },
    { id: 'targeting', locked: false, gtm: 'keep_consent_targeting', consentMode: ['ad_storage', 'ad_user_data', 'ad_personalization'] },
    { id: 'functionality', locked: false, gtm: 'keep_consent_functionality', consentMode: ['functionality_storage', 'personalization_storage'] },
    { id: 'unclassified', locked: false, gtm: 'keep_consent_unclassified', consentMode: [] }
  ];

  var COPY = {
    en: {
      title: 'This website uses cookies',
      body: 'We use cookies to personalise content, measure performance and — only with your OK — run ads and analytics. We may share usage data with advertising and analytics partners who may combine it with other information you provided or that they collected from your use of their services.',
      privacy: 'Privacy Policy',
      cookiePolicy: 'Cookie Policy',
      terms: 'Terms of Service',
      showDetails: 'Show details',
      hideDetails: 'Hide details',
      declineAll: 'Decline all',
      acceptAll: 'Accept all',
      save: 'Save choices',
      close: 'Close',
      manage: 'Cookie settings',
      necessary: 'Strictly necessary',
      necessaryHelp: 'Required for security, load balancing and basic site operation. Always on.',
      performance: 'Performance',
      performanceHelp: 'Helps us understand traffic and page quality (analytics). Fires GTM trigger keep_consent_performance.',
      targeting: 'Targeting',
      targetingHelp: 'Ads and remarketing pixels. Fires GTM trigger keep_consent_targeting.',
      functionality: 'Functionality',
      functionalityHelp: 'Remembers preferences and improves the product experience. Fires GTM trigger keep_consent_functionality.',
      unclassified: 'Unclassified',
      unclassifiedHelp: 'Tags not yet mapped to a category. Held until you allow them. Fires GTM trigger keep_consent_unclassified.'
    },
    de: {
      title: 'Diese Website verwendet Cookies',
      body: 'Wir verwenden Cookies, um Inhalte zu personalisieren, die Leistung zu messen und — nur mit Ihrer Zustimmung — Werbung und Analysen zu betreiben.',
      privacy: 'Datenschutz',
      cookiePolicy: 'Cookie-Richtlinie',
      terms: 'Nutzungsbedingungen',
      showDetails: 'Details anzeigen',
      hideDetails: 'Details ausblenden',
      declineAll: 'Alles ablehnen',
      acceptAll: 'Alles akzeptieren',
      save: 'Auswahl speichern',
      close: 'Schließen',
      manage: 'Cookie-Einstellungen',
      necessary: 'Unbedingt erforderlich',
      necessaryHelp: 'Für Sicherheit und Basisbetrieb. Immer aktiv.',
      performance: 'Leistung',
      performanceHelp: 'Analytics / Traffic. GTM: keep_consent_performance.',
      targeting: 'Targeting',
      targetingHelp: 'Ads und Remarketing. GTM: keep_consent_targeting.',
      functionality: 'Funktionalität',
      functionalityHelp: 'Präferenzen und Produkt-UX. GTM: keep_consent_functionality.',
      unclassified: 'Nicht klassifiziert',
      unclassifiedHelp: 'Noch nicht zugeordnete Tags. GTM: keep_consent_unclassified.'
    },
    nl: {
      title: 'Deze website gebruikt cookies',
      body: 'We gebruiken cookies om content te personaliseren, prestaties te meten en — alleen met jouw OK — ads en analytics te draaien.',
      privacy: 'Privacybeleid',
      cookiePolicy: 'Cookiebeleid',
      terms: 'Voorwaarden',
      showDetails: 'Details tonen',
      hideDetails: 'Details verbergen',
      declineAll: 'Alles weigeren',
      acceptAll: 'Alles accepteren',
      save: 'Keuzes opslaan',
      close: 'Sluiten',
      manage: 'Cookie-instellingen',
      necessary: 'Strikt noodzakelijk',
      necessaryHelp: 'Voor beveiliging en basiswerking. Altijd aan.',
      performance: 'Prestaties',
      performanceHelp: 'Analytics. GTM: keep_consent_performance.',
      targeting: 'Targeting',
      targetingHelp: 'Ads en remarketing. GTM: keep_consent_targeting.',
      functionality: 'Functionaliteit',
      functionalityHelp: 'Voorkeuren en UX. GTM: keep_consent_functionality.',
      unclassified: 'Niet geclassificeerd',
      unclassifiedHelp: 'Nog niet gemapte tags. GTM: keep_consent_unclassified.'
    },
    fr: {
      title: 'Ce site utilise des cookies',
      body: 'Nous utilisons des cookies pour personnaliser le contenu, mesurer la performance et — seulement avec votre accord — faire tourner pubs et analytics.',
      privacy: 'Politique de confidentialité',
      cookiePolicy: 'Politique cookies',
      terms: 'Conditions',
      showDetails: 'Afficher les détails',
      hideDetails: 'Masquer les détails',
      declineAll: 'Tout refuser',
      acceptAll: 'Tout accepter',
      save: 'Enregistrer',
      close: 'Fermer',
      manage: 'Paramètres cookies',
      necessary: 'Strictement nécessaires',
      necessaryHelp: 'Sécurité et fonctionnement de base. Toujours actifs.',
      performance: 'Performance',
      performanceHelp: 'Analytics. GTM: keep_consent_performance.',
      targeting: 'Ciblage',
      targetingHelp: 'Pubs et remarketing. GTM: keep_consent_targeting.',
      functionality: 'Fonctionnalité',
      functionalityHelp: 'Préférences et UX. GTM: keep_consent_functionality.',
      unclassified: 'Non classés',
      unclassifiedHelp: 'Tags non encore mappés. GTM: keep_consent_unclassified.'
    },
    es: {
      title: 'Este sitio usa cookies',
      body: 'Usamos cookies para personalizar contenido, medir rendimiento y — solo con tu OK — ejecutar ads y analytics.',
      privacy: 'Política de privacidad',
      cookiePolicy: 'Política de cookies',
      terms: 'Términos',
      showDetails: 'Mostrar detalles',
      hideDetails: 'Ocultar detalles',
      declineAll: 'Rechazar todo',
      acceptAll: 'Aceptar todo',
      save: 'Guardar elección',
      close: 'Cerrar',
      manage: 'Ajustes de cookies',
      necessary: 'Estrictamente necesarias',
      necessaryHelp: 'Seguridad y operación básica. Siempre activas.',
      performance: 'Rendimiento',
      performanceHelp: 'Analytics. GTM: keep_consent_performance.',
      targeting: 'Segmentación',
      targetingHelp: 'Ads y remarketing. GTM: keep_consent_targeting.',
      functionality: 'Funcionalidad',
      functionalityHelp: 'Preferencias y UX. GTM: keep_consent_functionality.',
      unclassified: 'Sin clasificar',
      unclassifiedHelp: 'Tags aún sin mapear. GTM: keep_consent_unclassified.'
    },
    it: {
      title: 'Questo sito usa cookie',
      body: 'Usiamo cookie per personalizzare i contenuti, misurare le performance e — solo con il tuo OK — far girare ads e analytics.',
      privacy: 'Privacy policy',
      cookiePolicy: 'Cookie policy',
      terms: 'Termini',
      showDetails: 'Mostra dettagli',
      hideDetails: 'Nascondi dettagli',
      declineAll: 'Rifiuta tutto',
      acceptAll: 'Accetta tutto',
      save: 'Salva scelte',
      close: 'Chiudi',
      manage: 'Impostazioni cookie',
      necessary: 'Strettamente necessari',
      necessaryHelp: 'Sicurezza e funzionamento base. Sempre attivi.',
      performance: 'Performance',
      performanceHelp: 'Analytics. GTM: keep_consent_performance.',
      targeting: 'Targeting',
      targetingHelp: 'Ads e remarketing. GTM: keep_consent_targeting.',
      functionality: 'Funzionalità',
      functionalityHelp: 'Preferenze e UX. GTM: keep_consent_functionality.',
      unclassified: 'Non classificati',
      unclassifiedHelp: 'Tag non ancora mappati. GTM: keep_consent_unclassified.'
    },
    pt: {
      title: 'Este site usa cookies',
      body: 'Usamos cookies para personalizar conteúdo, medir desempenho e — só com o seu OK — correr ads e analytics. Podemos partilhar dados de utilização com parceiros de publicidade e análise.',
      privacy: 'Política de privacidade',
      cookiePolicy: 'Política de cookies',
      terms: 'Termos de serviço',
      showDetails: 'Mostrar detalhes',
      hideDetails: 'Ocultar detalhes',
      declineAll: 'Recusar tudo',
      acceptAll: 'Aceitar tudo',
      save: 'Guardar escolhas',
      close: 'Fechar',
      manage: 'Definições de cookies',
      necessary: 'Estritamente necessárias',
      necessaryHelp: 'Segurança e operação básica. Sempre ativas.',
      performance: 'Desempenho',
      performanceHelp: 'Analytics. GTM: keep_consent_performance.',
      targeting: 'Segmentação',
      targetingHelp: 'Ads e remarketing. GTM: keep_consent_targeting.',
      functionality: 'Funcionalidade',
      functionalityHelp: 'Preferências e UX. GTM: keep_consent_functionality.',
      unclassified: 'Não classificadas',
      unclassifiedHelp: 'Tags ainda sem mapa. GTM: keep_consent_unclassified.'
    }
  };

  var state = {
    open: false,
    details: false,
    choices: defaultChoices(false)
  };

  function defaultChoices(all) {
    return {
      necessary: true,
      performance: !!all,
      targeting: !!all,
      functionality: !!all,
      unclassified: !!all
    };
  }

  function lang() {
    try {
      if (root.KeepLandingI18n && root.KeepLandingI18n.fromQuery) {
        var q = root.KeepLandingI18n.fromQuery();
        if (q) return q;
      }
      var saved = JSON.parse(root.localStorage.getItem('keep-ui-v1') || '{}');
      if (saved && saved.uiLang && COPY[saved.uiLang]) return saved.uiLang;
      if (root.KeepLandingI18n && root.KeepLandingI18n.detect) {
        var d = root.KeepLandingI18n.detect();
        if (COPY[d]) return d;
      }
    } catch (e) {}
    return 'en';
  }

  function t(key) {
    var pack = COPY[lang()] || COPY.en;
    return pack[key] || COPY.en[key] || key;
  }

  function readStored() {
    try {
      var raw = root.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.choices) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function writeStored(choices) {
    var payload = {
      v: 1,
      ts: Date.now(),
      region: 'EU',
      choices: Object.assign({}, choices, { necessary: true })
    };
    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
    return payload;
  }

  function ensureDataLayer() {
    root.dataLayer = root.dataLayer || [];
    return root.dataLayer;
  }

  function gtag() {
    var dl = ensureDataLayer();
    dl.push(arguments);
  }

  function consentModeFromChoices(choices) {
    return {
      ad_storage: choices.targeting ? 'granted' : 'denied',
      ad_user_data: choices.targeting ? 'granted' : 'denied',
      ad_personalization: choices.targeting ? 'granted' : 'denied',
      analytics_storage: choices.performance ? 'granted' : 'denied',
      functionality_storage: choices.functionality ? 'granted' : 'denied',
      personalization_storage: choices.functionality ? 'granted' : 'denied',
      security_storage: 'granted'
    };
  }

  function pushToGtm(choices, source) {
    var dl = ensureDataLayer();
    var mode = consentModeFromChoices(choices);
    try {
      gtag('consent', 'update', mode);
    } catch (e) {}

    dl.push({
      event: 'keep_consent_update',
      keep_consent_source: source || 'banner',
      keep_consent_region: 'EU',
      keep_consent: {
        necessary: true,
        performance: !!choices.performance,
        targeting: !!choices.targeting,
        functionality: !!choices.functionality,
        unclassified: !!choices.unclassified
      },
      keep_consent_mode: mode
    });

    CATEGORIES.forEach(function (cat) {
      if (cat.locked) return;
      if (choices[cat.id]) {
        dl.push({
          event: cat.gtm,
          keep_consent_category: cat.id,
          keep_consent_granted: true
        });
      } else {
        dl.push({
          event: cat.gtm + '_denied',
          keep_consent_category: cat.id,
          keep_consent_granted: false
        });
      }
    });
  }

  function applyDefaultDenied() {
    ensureDataLayer();
    try {
      gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
        functionality_storage: 'denied',
        personalization_storage: 'denied',
        security_storage: 'granted',
        wait_for_update: 500
      });
    } catch (e) {}
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function host() {
    var el = document.getElementById('keep-consent-root');
    if (!el) {
      el = document.createElement('div');
      el.id = 'keep-consent-root';
      document.body.appendChild(el);
    }
    return el;
  }

  function render() {
    var el = host();
    if (!state.open) {
      el.innerHTML = '';
      el.setAttribute('hidden', 'hidden');
      document.documentElement.classList.remove('keep-consent-open');
      return;
    }
    el.removeAttribute('hidden');
    document.documentElement.classList.add('keep-consent-open');
    var choices = state.choices;
    var cats = CATEGORIES.map(function (cat) {
      var checked = !!choices[cat.id];
      var locked = !!cat.locked;
      return (
        '<label class="keep-consent-cat' + (locked ? ' is-locked' : '') + (checked ? ' is-on' : '') + '">' +
          '<span class="keep-consent-cat-check" aria-hidden="true">' + (checked ? '✓' : '') + '</span>' +
          '<input type="checkbox" data-consent-cat="' + cat.id + '"' + (checked ? ' checked' : '') + (locked ? ' disabled' : '') + ' />' +
          '<span class="keep-consent-cat-label">' + esc(t(cat.id)) + '</span>' +
        '</label>'
      );
    }).join('');

    var details = state.details
      ? '<div class="keep-consent-details">' +
          CATEGORIES.map(function (cat) {
            return (
              '<div class="keep-consent-detail">' +
                '<strong>' + esc(t(cat.id)) + '</strong>' +
                '<p>' + esc(t(cat.id + 'Help')) + '</p>' +
                '<code>' + esc(cat.gtm) + '</code>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      : '';

    el.innerHTML =
      '<div class="keep-consent-scrim" data-consent-action="noop"></div>' +
      '<section class="keep-consent-panel" role="dialog" aria-modal="true" aria-labelledby="keep-consent-title">' +
        '<header class="keep-consent-head">' +
          '<div class="keep-consent-kicker" aria-hidden="true">EU</div>' +
          '<h2 id="keep-consent-title">' + esc(t('title')) + '</h2>' +
          '<button type="button" class="keep-consent-x" data-consent-action="close" aria-label="' + esc(t('close')) + '">×</button>' +
        '</header>' +
        '<p class="keep-consent-body">' + esc(t('body')) + ' <a href="/privacy" data-consent-link="privacy">' + esc(t('privacy')) + '</a></p>' +
        '<div class="keep-consent-cats" role="group" aria-label="Cookie categories">' + cats + '</div>' +
        details +
        '<footer class="keep-consent-foot">' +
          '<button type="button" class="keep-consent-linkish" data-consent-action="toggle-details">' +
            (state.details ? esc(t('hideDetails')) : esc(t('showDetails'))) +
          '</button>' +
          '<div class="keep-consent-actions">' +
            '<button type="button" class="keep-consent-btn ghost" data-consent-action="decline">' + esc(t('declineAll')) + '</button>' +
            (state.details
              ? '<button type="button" class="keep-consent-btn ghost" data-consent-action="save">' + esc(t('save')) + '</button>'
              : '') +
            '<button type="button" class="keep-consent-btn solid" data-consent-action="accept">' + esc(t('acceptAll')) + '</button>' +
          '</div>' +
        '</footer>' +
        '<div class="keep-consent-legal">' +
          '<a href="/cookies" data-consent-link="cookies">' + esc(t('cookiePolicy')) + '</a>' +
          '<a href="/terms" data-consent-link="terms">' + esc(t('terms')) + '</a>' +
        '</div>' +
      '</section>';
  }

  function openBanner(force) {
    var stored = readStored();
    if (stored && !force) return;
    state.choices = stored && stored.choices ? Object.assign(defaultChoices(false), stored.choices, { necessary: true }) : defaultChoices(false);
    state.details = false;
    state.open = true;
    render();
  }

  function closeBanner() {
    state.open = false;
    render();
  }

  function commit(choices, source) {
    choices = Object.assign({}, choices, { necessary: true });
    state.choices = choices;
    writeStored(choices);
    pushToGtm(choices, source);
    closeBanner();
  }

  function onClick(e) {
    var tEl = e.target.closest('[data-consent-action], [data-consent-cat], .keep-consent-cat');
    if (!tEl || !document.getElementById('keep-consent-root') || !document.getElementById('keep-consent-root').contains(tEl) && !e.target.closest('#keep-consent-root')) {
      // also handle manage buttons outside
    }
    var manage = e.target.closest('[data-action="cookie-settings"], [data-consent-action="manage"]');
    if (manage) {
      e.preventDefault();
      openBanner(true);
      state.details = true;
      render();
      return;
    }
    if (!e.target.closest('#keep-consent-root')) return;

    var actionBtn = e.target.closest('[data-consent-action]');
    if (actionBtn) {
      var action = actionBtn.getAttribute('data-consent-action');
      if (action === 'noop') return;
      if (action === 'close') {
        // GDPR: closing without choice should not grant — keep banner or treat as soft dismiss only if already stored
        if (readStored()) closeBanner();
        return;
      }
      if (action === 'toggle-details') {
        state.details = !state.details;
        render();
        return;
      }
      if (action === 'decline') {
        commit(defaultChoices(false), 'decline_all');
        return;
      }
      if (action === 'accept') {
        commit(defaultChoices(true), 'accept_all');
        return;
      }
      if (action === 'save') {
        commit(state.choices, 'save_choices');
        return;
      }
    }

    var input = e.target.closest('input[data-consent-cat]');
    var label = e.target.closest('.keep-consent-cat');
    if (label && !input) {
      input = label.querySelector('input[data-consent-cat]');
      if (input && !input.disabled) {
        input.checked = !input.checked;
      }
    }
    if (input && input.getAttribute('data-consent-cat')) {
      var id = input.getAttribute('data-consent-cat');
      if (id === 'necessary') return;
      state.choices[id] = !!input.checked;
      render();
    }
  }

  function mountManageLink() {
    // no-op placeholder; landing footer calls data-action="cookie-settings"
  }

  function init() {
    applyDefaultDenied();
    var stored = readStored();
    if (stored && stored.choices) {
      state.choices = Object.assign(defaultChoices(false), stored.choices, { necessary: true });
      pushToGtm(state.choices, 'stored');
    } else {
      openBanner(false);
    }
    if (!root.__keepConsentBound) {
      document.addEventListener('click', onClick);
      root.__keepConsentBound = true;
    }
    mountManageLink();
  }

  function getChoices() {
    var stored = readStored();
    return stored && stored.choices ? stored.choices : state.choices;
  }

  function allowed(category) {
    if (category === 'necessary') return true;
    var c = getChoices();
    return !!(c && c[category]);
  }

  root.KeepConsent = Object.freeze({
    init: init,
    open: function () { openBanner(true); state.details = true; render(); },
    get: getChoices,
    allowed: allowed,
    categories: CATEGORIES.map(function (c) { return { id: c.id, gtmEvent: c.gtm, locked: !!c.locked }; }),
    push: function () { pushToGtm(getChoices(), 'manual'); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
