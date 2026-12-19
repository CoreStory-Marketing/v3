/*
 * CoreStory V3 analytics adapter.
 *
 * FACTORY-OWNED FILE. Ported from the reference tenant (ship-math
 * `src/pages/analytics.js`). Do not fork it in a tenant repo; changes go
 * through ship-math first, then the factory.
 *
 * The project token is a public browser identifier; never put privileged
 * PostHog credentials in this repository.
 *
 * Three guarantees this file exists to keep, each of which a tenant would
 * otherwise have to remember:
 *   1. Nothing loads before consent — see analytics-consent.js.
 *   2. Nothing is sent to an unapproved host or with an unsubstituted
 *      placeholder token — see analytics-config.js.
 *   3. Only declared events with declared properties leave the browser — the
 *      allowlist below. Anything else is dropped, loudly.
 */
(function (window, document) {
  'use strict';

  var sdkScript;

  // Routing is decided in analytics-config.js, which fails closed on anything
  // it cannot recognize. A missing resolver is itself a fail-closed condition:
  // never fall back to trusting the raw page block.
  var resolver = window.V3AnalyticsConfig;
  if (!resolver || typeof resolver.resolve !== 'function') return;
  var routing = resolver.resolve(window.V3_ANALYTICS);
  if (!routing.enabled) {
    // Surfaced rather than swallowed: silent zero traffic is indistinguishable
    // from working instrumentation until someone opens the dashboard.
    if (window.console && window.console.info) {
      window.console.info('[v3] analytics disabled: ' + routing.reason);
    }
    return;
  }
  var config = { key: routing.projectKey, host: routing.host, pageId: routing.pageId };

  try {
    if (window.localStorage.getItem('v3_analytics_consent') !== 'accepted') return;
  } catch (_error) {
    return;
  }

  /* ---------------------------------------------------------------------------
   * TENANT EXTENSION POINT
   *
   * Every event this site sends must be listed here, and every property it
   * carries must be listed in ALLOWED_PROPERTIES below. An unlisted event or
   * property is dropped before it reaches the wire and a console warning is
   * emitted — so a forgotten entry shows up in devtools rather than as a
   * mysteriously absent metric.
   *
   * Add your page-level engagement events here and document them in
   * docs/analytics.md in the same change.
   * ------------------------------------------------------------------------ */
  var ALLOWED_EVENTS = {
    'v3_landing': true,
    'v3_talk_to_expert_clicked': true,
    // Estate-wide drill-through contract, named identically on every
    // *.corestory.ai site and separated by `site`. Do not rename or prefix
    // these — see docs/analytics.md.
    'content.opened': true,
    'external_source.opened': true,
    // Tenant engagement events (docs/analytics.md).
    'v3_section_reached': true,
    'v3_install_command_copied': true,
    'v3_gallery_filtered': true,
    'v3_gallery_plate_opened': true
  };

  var ALLOWED_PROPERTIES = [
    // Required ingestion/transport properties the SDK sets before before_send
    // runs. Keep these while discarding browser, device, session, URL, and
    // stale-extension enrichment.
    'token', 'distinct_id', '$process_person_profile',
    // Base context attached to every event.
    'site', 'site_id', 'page_id', 'page_path', 'referrer_host',
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
    // Adapter events.
    'landing_type', 'cta_location', 'destination',
    // Shared drill-through contract.
    'content_id', 'content_type', 'surface', 'event_origin',
    'destination_host', 'destination_type',
    // Tenant engagement properties: fixed vocabularies only, never raw input.
    'section_id', 'section_order', 'platform', 'filter_kind', 'filter_value', 'repo_id'
  ];

  function warn(message) {
    if (window.console && window.console.warn) window.console.warn('[v3] ' + message);
  }

  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split('.');2===o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement('script')).type='text/javascript',p.async=!0,p.src=s.api_host.replace('.i.posthog.com','-assets.i.posthog.com')+'/static/array.js',sdkScript=p,(r=t.getElementsByTagName('script')[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a='posthog',u.people=u.people||[],u.toString=function(t){var e='posthog';return'posthog'!==a&&(e+='.'+a),t||(e+=' (stub)'),e},u.people.toString=function(){return u.toString(1)+'.people (stub)'},o='capture identify alias people.set people.set_once reset groups register register_once unregister opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_distinct_id get_groups get_feature_flag isFeatureEnabled onFeatureFlags set_config startSessionRecording stopSessionRecording'.split(' '),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  window.__V3_CANCEL_ANALYTICS_LOAD__ = function () {
    var canceled = !!(sdkScript && sdkScript.parentNode);
    if (canceled) sdkScript.parentNode.removeChild(sdkScript);
    sdkScript = null;
    // The bootstrap stub is an Array. Empty both queues so a script whose
    // download was already pending has no init or landing call to consume.
    if (Array.isArray(window.posthog)) {
      window.posthog.length = 0;
      if (window.posthog._i) window.posthog._i.length = 0;
      // A canceled bootstrap stub cannot be resumed: its loader closure has
      // already spent the one-time __SV guard. Reset it so explicit
      // re-consent can execute analytics.js again and create a fresh load.
      if (!window.posthog.__loaded) window.posthog = [];
    }
    return canceled;
  };

  window.posthog.init(config.key, {
    api_host: config.host,
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    capture_dead_clicks: false,
    capture_exceptions: false,
    capture_heatmaps: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_conversations: true,
    disable_product_tours: true,
    advanced_disable_flags: true,
    disable_external_dependency_loading: true,
    respect_dnt: true,
    // A marketing microsite does not need cross-page identity. Memory
    // persistence means no PostHog identifier is written to localStorage,
    // sessionStorage, or a cookie at all — which is what lets this site
    // truthfully claim it creates no persistent analytics identifier.
    persistence: 'memory',
    // The declared events above are the complete telemetry contract. Reject
    // any SDK-generated or stale-extension event so a returning visitor cannot
    // re-enable replay, heatmaps, performance, or error telemetry from
    // persisted configuration.
    before_send: function (event) {
      try {
        if (window.localStorage.getItem('v3_analytics_consent') !== 'accepted') return null;
      } catch (_error) { return null; }
      if (!event) return null;
      if (!Object.prototype.hasOwnProperty.call(ALLOWED_EVENTS, event.event)) {
        // A tenant event missing from ALLOWED_EVENTS lands here. Warn rather
        // than drop in silence: the metric would otherwise just never appear.
        if (event.event && event.event.charAt(0) !== '$') {
          warn('dropped undeclared event "' + event.event + '" — add it to ALLOWED_EVENTS in analytics.js');
        }
        return null;
      }
      var properties = event.properties || {};
      var safe = {};
      ALLOWED_PROPERTIES.forEach(function (name) {
        if (Object.prototype.hasOwnProperty.call(properties, name)) safe[name] = properties[name];
      });
      safe.$process_person_profile = false;
      Object.keys(properties).forEach(function (name) {
        if (name.charAt(0) === '$') return;
        if (!Object.prototype.hasOwnProperty.call(safe, name)) {
          warn('dropped undeclared property "' + name + '" on "' + event.event + '" — add it to ALLOWED_PROPERTIES in analytics.js');
        }
      });
      event.properties = safe;
      // PostHog accepts person mutations at the envelope level. Remove them
      // explicitly: `$process_person_profile: false` is not a substitute for
      // deleting arbitrary $set/$set_once/$unset payloads.
      delete event.$set;
      delete event.$set_once;
      delete event.$unset;
      return event;
    }
  });

  function params() {
    var search = new URLSearchParams(window.location.search);
    return {
      // `site` is the estate-wide discriminator used by content.opened;
      // `site_id` is the older per-site property kept for tenant events.
      site: 'v3',
      site_id: 'v3',
      page_id: config.pageId,
      page_path: window.location.pathname || '/',
      referrer_host: document.referrer ? new URL(document.referrer).hostname : 'direct',
      utm_source: search.get('utm_source') || undefined,
      utm_medium: search.get('utm_medium') || undefined,
      utm_campaign: search.get('utm_campaign') || undefined,
      utm_content: search.get('utm_content') || undefined,
      utm_term: search.get('utm_term') || undefined
    };
  }

  var base = params();
  var adapter = {
    capture: function (event, properties, options) {
      try {
        if (window.localStorage.getItem('v3_analytics_consent') !== 'accepted') return;
      } catch (_error) { return; }
      window.posthog.capture(event, Object.assign({}, base, properties || {}), options || undefined);
    },
    bucket: function (value, edges, labels) {
      for (var i = 0; i < edges.length; i += 1) if (value <= edges[i]) return labels[i];
      return labels[labels.length - 1];
    }
  };
  window.__V3_RESUME_ANALYTICS__ = function () { window.V3Analytics = adapter; };
  window.V3Analytics = adapter;

  window.V3Analytics.capture('v3_landing', { landing_type: config.pageId });

  // An open can tear the page down the instant it is captured, so opens go out
  // on a beacon rather than waiting for a batch the unload discards.
  var UNLOAD_SAFE = { send_instantly: true, transport: 'sendBeacon' };

  function surfaceOf(element) {
    var scope = element.closest && element.closest('[data-surface]');
    return (scope && scope.dataset.surface) || 'page';
  }

  // The estate-wide rule for what counts as an open. Keep this identical across
  // tenants: content.opened only means the same thing on every site if every
  // site decides the same way. A bare same-page fragment jump opens nothing.
  function describeOpen(link) {
    var href = link.getAttribute('href');
    if (!href) return null;

    var url;
    try { url = new URL(href, window.location.href); } catch (_error) { return null; }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;

    var external = url.host !== window.location.host;
    var annotated = !!(link.dataset.contentId || link.dataset.contentType || link.dataset.external);
    if (!external && url.pathname === window.location.pathname && !annotated) return null;

    var contentType = link.dataset.contentType || link.dataset.external || (external ? 'external' : 'page');
    return {
      external: external,
      properties: {
        content_id: link.dataset.contentId || (url.host + url.pathname).replace(/\/$/, ''),
        content_type: contentType,
        surface: surfaceOf(link),
        event_origin: 'link_click'
      },
      destination: {
        destination_host: url.host,
        destination_type: link.dataset.external || contentType
      }
    };
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;

    var opened = describeOpen(link);
    if (opened) {
      window.V3Analytics.capture('content.opened', opened.properties, UNLOAD_SAFE);
      // Leaving the site is both a drill-through and a source hop, so it
      // reports as both. The narrower event never replaces the open.
      if (opened.external) {
        var hop = Object.assign({}, opened.properties, opened.destination);
        window.V3Analytics.capture('external_source.opened', hop, UNLOAD_SAFE);
      }
    }

    if (link.matches('a[href*="/talk-to-an-expert"]')) {
      window.V3Analytics.capture('v3_talk_to_expert_clicked', {
        cta_location: link.dataset.ctaLocation || 'unspecified',
        destination: link.href
      }, UNLOAD_SAFE);
    }
  });

  // Opening the site is itself a content open. Fired only on arrival from
  // outside it: an internal click already reported its destination, so
  // re-firing here would double-count every in-site navigation.
  if ((document.referrer ? new URL(document.referrer).host : '') !== window.location.host) {
    window.V3Analytics.capture('content.opened', {
      content_id: 'v3/' + config.pageId,
      content_type: config.pageId,
      surface: 'page',
      event_origin: 'entry'
    });
  }
}(window, document));
