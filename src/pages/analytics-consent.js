/*
 * Consent-first loader for CoreStory V3's privacy-minimal PostHog adapter.
 *
 * FACTORY-OWNED FILE. Ported from the reference tenant (ship-math
 * `src/pages/analytics-consent.js`). Do not fork it in a tenant repo.
 *
 * WHY THIS FILE EXISTS: PostHog is not loaded at all until the visitor
 * explicitly accepts. Before a choice, and after a rejection, no SDK is
 * fetched, no identifier is created, and no event is sent. A public marketing
 * page that creates a persistent analytics identifier before consent is a
 * compliance problem, not a measurement detail — so consent gating is part of
 * the scaffold rather than something each tenant remembers to add.
 *
 * Requires the consent surface in the page markup: a container with
 * [data-analytics-consent], plus [data-consent-accept], [data-consent-reject],
 * and a persistent [data-consent-manage] control so a choice can be changed or
 * withdrawn. Without all four this controller does nothing and analytics never
 * load — deliberately fail-closed.
 */
(function (window, document) {
  'use strict';

  var CONSENT_KEY = 'v3_analytics_consent';
  var ACCEPTED = 'accepted';
  var REJECTED = 'rejected';
  var loaded = false;
  var adapterScript = null;

  // Stands in for the real adapter before consent, so page code can call
  // capture()/bucket() unconditionally without checking whether analytics
  // exist. capture() is inert; bucket() is pure and always safe.
  var proxy = {
    capture: function () {
      var active = window.V3Analytics;
      if (choice() !== ACCEPTED || !active || active === proxy) return;
      return active.capture.apply(active, arguments);
    },
    bucket: function (value, edges, labels) {
      var active = window.V3Analytics;
      if (active && active !== proxy) return active.bucket(value, edges, labels);
      for (var i = 0; i < edges.length; i += 1) if (value <= edges[i]) return labels[i];
      return labels[labels.length - 1];
    }
  };
  window.V3Analytics = proxy;

  function choice() {
    try { return window.localStorage.getItem(CONSENT_KEY); } catch (_error) { return null; }
  }

  function remember(value) {
    try { window.localStorage.setItem(CONSENT_KEY, value); } catch (_error) { /* no persistence: ask next visit */ }
  }

  function isPostHogKey(key) {
    return /^ph_.*_posthog/.test(key) || /^__ph_opt_in_out_/.test(key);
  }

  function purgePostHogPersistence() {
    try {
      var localKeys = Object.keys(window.localStorage);
      for (var i = 0; i < window.localStorage.length; i += 1) localKeys.push(window.localStorage.key(i));
      localKeys.forEach(function (key) {
        if (isPostHogKey(key)) window.localStorage.removeItem(key);
      });
      if (window.sessionStorage) {
        var sessionKeys = Object.keys(window.sessionStorage);
        for (var j = 0; j < window.sessionStorage.length; j += 1) sessionKeys.push(window.sessionStorage.key(j));
        sessionKeys.forEach(function (key) {
          if (isPostHogKey(key)) window.sessionStorage.removeItem(key);
        });
      }
    } catch (_error) { /* storage may be unavailable */ }
    (document.cookie || '').split(';').forEach(function (part) {
      var name = part.split('=')[0].trim();
      if (isPostHogKey(name)) {
        document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
        if (window.location && window.location.hostname) {
          document.cookie = name + '=; Max-Age=0; path=/; domain=.' + window.location.hostname + '; SameSite=Lax';
        }
      }
    });
  }

  function loadAnalytics() {
    if (loaded) {
      if (window.__V3_RESUME_ANALYTICS__) window.__V3_RESUME_ANALYTICS__();
      if (window.posthog && window.posthog.opt_in_capturing) window.posthog.opt_in_capturing();
      return;
    }
    loaded = true;
    var script = document.createElement('script');
    adapterScript = script;
    script.src = 'analytics.js';
    script.async = true;
    script.onload = function () { adapterScript = null; };
    script.onerror = function () { adapterScript = null; loaded = false; };
    document.head.appendChild(script);
  }

  function reject() {
    remember(REJECTED);
    // Cancel an adapter-injected SDK script before it can consume the queued
    // init/landing calls. A loaded SDK is opted out below; the adapter also
    // re-checks this consent key at capture/send time.
    var canceledSdk = window.__V3_CANCEL_ANALYTICS_LOAD__ && window.__V3_CANCEL_ANALYTICS_LOAD__();
    if (adapterScript && adapterScript.parentNode) adapterScript.parentNode.removeChild(adapterScript);
    if (adapterScript || canceledSdk) loaded = false;
    adapterScript = null;
    if (window.posthog && window.posthog.__loaded && window.posthog.opt_out_capturing) window.posthog.opt_out_capturing();
    // opt_out_capturing can write its own persistence markers. Purge every
    // PostHog identifier/session key after the SDK has recorded the opt-out;
    // the consent proxy is the source of truth for keeping capture off.
    window.V3Analytics = proxy;
    purgePostHogPersistence();
  }

  var banner;
  var accept;
  var rejectButton;
  var manage;

  function initialize() {
    banner = document.querySelector('[data-analytics-consent]');
    accept = document.querySelector('[data-consent-accept]');
    rejectButton = document.querySelector('[data-consent-reject]');
    manage = document.querySelector('[data-consent-manage]');
    if (!banner || !accept || !rejectButton || !manage) return;

    accept.addEventListener('click', function () {
      remember(ACCEPTED);
      closeBanner();
      loadAnalytics();
    });
    rejectButton.addEventListener('click', function () {
      reject();
      closeBanner();
    });
    manage.addEventListener('click', openBanner);

    if (choice() === ACCEPTED) {
      closeBanner();
      loadAnalytics();
    } else if (choice() === REJECTED) {
      closeBanner();
      purgePostHogPersistence();
    } else {
      // Returning visitors may carry persistence from a pre-consent release.
      purgePostHogPersistence();
      banner.hidden = false;
    }
  }

  function closeBanner() { banner.hidden = true; }
  function openBanner() {
    banner.hidden = false;
    accept.focus();
  }

  if (document.querySelector('[data-analytics-consent]')) initialize();
  else document.addEventListener('DOMContentLoaded', initialize, { once: true });
}(window, document));
