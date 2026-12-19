/*
 * CoreStory V3 analytics routing — the destination decision, isolated.
 *
 * FACTORY-OWNED FILE. Ported from the reference tenant (ship-math
 * `src/pages/analytics-config.js`), which in turn mirrors Pulse Portal's
 * `src/lib/analytics-config.ts`. Do not fork it in a tenant repo; changes go
 * through ship-math first, then the factory.
 *
 * WHY THIS FILE EXISTS: routing is resolved in one place and **fails closed**.
 * Unless the project key is a well-formed browser token AND the host is exactly
 * the approved self-hosted instance, analytics stay off. Nothing is sent to a
 * host nobody approved, and a half-configured tenant reports nothing rather
 * than reporting somewhere unintended.
 *
 * The specific failure this prevents: the scaffold ships a placeholder token,
 * and a tenant that forgets to replace it would otherwise initialize PostHog
 * with a bogus credential — looking instrumented while sending nothing. This
 * resolver turns that into one visible console line.
 *
 * LOADING MODEL: plain <script src>, because opening src/pages/*.html straight
 * from the filesystem is a supported dev loop and ES modules do not load over
 * file://. In a browser this attaches window.V3AnalyticsConfig;
 * under Node (CommonJS) it exports the same API for the tests.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module !== null && module.exports) {
    module.exports = factory();
  } else {
    root.V3AnalyticsConfig = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // The one approved destination. All CoreStory analytics — Pulse and every
  // *.corestory.ai microsite — report here. Exact match, not a prefix test:
  // `posthog.lab.corestory.ai.evil.test` must not pass.
  var APPROVED_HOST = 'https://posthog.lab.corestory.ai';

  // What the scaffold commits in place of a real token. Replace it with the
  // self-hosted project's browser token, ideally by build-time substitution
  // rather than by committing the token — see docs/analytics.md.
  var KEY_PLACEHOLDER = 'phc_REPLACE_WITH_SELF_HOSTED_PROJECT_KEY';

  // PostHog browser tokens are `phc_` followed by a long opaque body. A shape
  // check, not an authenticity check: it cannot tell a self-hosted token from a
  // PostHog Cloud one. Its job is narrower — reject placeholders, truncated
  // pastes, and obviously-not-a-token values before they reach the wire.
  var KEY_SHAPE = /^phc_[A-Za-z0-9_-]{30,}$/;

  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  /*
   * Resolve the page's analytics block into a routing decision. Returns either
   * { enabled: false, reason: <string> } or
   * { enabled: true, projectKey, host, pageId }. The `reason` exists so a
   * disabled state is diagnosable in devtools instead of looking like broken
   * instrumentation.
   */
  function resolve(config) {
    if (!config || typeof config !== 'object') return { enabled: false, reason: 'no_config_block' };

    var key = text(config.key);
    var host = text(config.host);
    var pageId = text(config.pageId);

    if (!key) return { enabled: false, reason: 'missing_key' };
    if (key === KEY_PLACEHOLDER) return { enabled: false, reason: 'unsubstituted_key' };
    if (!KEY_SHAPE.test(key)) return { enabled: false, reason: 'malformed_key' };
    if (!host) return { enabled: false, reason: 'missing_host' };
    if (host !== APPROVED_HOST) return { enabled: false, reason: 'unapproved_host' };
    if (!pageId) return { enabled: false, reason: 'missing_page_id' };

    return { enabled: true, projectKey: key, host: APPROVED_HOST, pageId: pageId };
  }

  return {
    APPROVED_HOST: APPROVED_HOST,
    KEY_PLACEHOLDER: KEY_PLACEHOLDER,
    resolve: resolve
  };
});
