(function (root) {
  'use strict';

  var AREAS = ['site', 'install_setup', 'v3_behavior', 'explorer_gallery', 'access_auth'];
  var TYPES = ['correction', 'content_request', 'broken_link', 'new_card', 'behavior_bug', 'access_problem', 'other'];
  var URGENCY = ['normal', 'blocking'];
  var AUDIENCE = ['individual', 'team', 'all_employees'];

  function clean(value) { return String(value == null ? '' : value).replace(/\s+/g, ' ').trim(); }
  function allowed(value, values, field) {
    value = clean(value);
    if (values.indexOf(value) < 0) throw new Error('Invalid ' + field);
    return value;
  }
  function cardId(trigger) {
    if (!trigger) return '';
    var card = trigger.closest && trigger.closest('[data-repo]');
    return clean((card && card.getAttribute('data-repo')) || (trigger.getAttribute && trigger.getAttribute('data-issue-card-id')));
  }
  function resolveContext(env, trigger) {
    var pageId = clean(env.pageId);
    if (!pageId) throw new Error('Configured page identity is required');
    var canonical = env.document.querySelector('link[rel="canonical"]');
    var base = canonical && canonical.href ? canonical.href : env.location.origin + env.location.pathname;
    var url = new URL(base, env.location.origin);
    url.search = '';
    url.hash = '';
    var card = cardId(trigger);
    if (card) url.hash = 'gallery';
    var context = {
      site_id: 'v3',
      page_id: pageId,
      surface_id: card ? 'v3/gallery/' + card : 'v3/page/' + pageId,
      page_url: url.href
    };
    if (card) context.card_id = card;
    return context;
  }
  function buildPayload(context, fields) {
    var outcome = clean(fields.requested_outcome);
    if (!outcome) throw new Error('Requested outcome is required');
    var payload = {
      site_id: context.site_id,
      page_id: context.page_id,
      surface_id: context.surface_id,
      page_url: context.page_url,
      area: allowed(fields.area, AREAS, 'area'),
      request_type: allowed(fields.request_type, TYPES, 'request type'),
      requested_outcome: outcome,
      evidence_url: clean(fields.evidence_url),
      urgency: allowed(fields.urgency, URGENCY, 'urgency'),
      affected_audience: allowed(fields.affected_audience, AUDIENCE, 'affected audience')
    };
    if (context.card_id) payload.card_id = context.card_id;
    return payload;
  }
  function markup() {
    return '<button class="issue-intake-launch" type="button" data-issue-open>Report an issue</button>' +
      '<dialog class="issue-intake" aria-labelledby="issue-intake-title">' +
      '<form method="dialog" class="issue-intake-panel"><div class="issue-intake-head"><div><p class="eyebrow">Employee feedback</p><h2 id="issue-intake-title">Report a V3 issue</h2><p>Send a structured field report to Leo for triage in Linear.</p></div><button class="issue-intake-close" value="cancel" aria-label="Close">×</button></div>' +
      '<div class="issue-intake-grid"><label>Area<select name="area"><option value="site">Site, content, or UI</option><option value="install_setup">Installation or setup</option><option value="v3_behavior">V3 product behavior</option><option value="explorer_gallery">Explorer or gallery</option><option value="access_auth">Access or authentication</option></select></label>' +
      '<label>Request type<select name="request_type"><option value="behavior_bug">Behavior or bug</option><option value="correction">Correction</option><option value="content_request">Content request</option><option value="broken_link">Broken link</option><option value="new_card">New gallery card</option><option value="access_problem">Access problem</option><option value="other">Other</option></select></label>' +
      '<label class="issue-intake-wide">Requested outcome<textarea name="requested_outcome" maxlength="4000" required placeholder="What happened, what did you expect, and what should change?"></textarea></label>' +
      '<label class="issue-intake-wide">Evidence or source URL<input name="evidence_url" type="url" maxlength="1000" placeholder="https://…"></label>' +
      '<label>Urgency<select name="urgency"><option value="normal">Normal</option><option value="blocking">Blocking field work</option></select></label>' +
      '<label>Affected audience<select name="affected_audience"><option value="individual">One person</option><option value="team">A team</option><option value="all_employees">All employees</option></select></label>' +
      '<label>Page<input name="page_id" readonly></label><label>Gallery card<input name="card_id" readonly></label>' +
      '<label class="issue-intake-wide">Current URL<input name="page_url" readonly></label></div>' +
      '<p class="issue-intake-status" role="status" aria-live="polite"></p><div class="issue-intake-actions"><button class="cs-btn cs-btn-md cs-btn-primary" type="submit" value="submit">Send to Leo</button><button class="cs-btn cs-btn-md cs-btn-quiet" type="button" data-issue-chat>Chat with Leo</button></div></form></dialog>';
  }
  function start() {
    if (!root.document || !root.document.body || !root.HTMLDialogElement) return;
    var host = root.document.createElement('div');
    host.innerHTML = markup();
    while (host.firstChild) root.document.body.appendChild(host.firstChild);
    var dialog = root.document.querySelector('.issue-intake');
    var form = dialog.querySelector('form');
    var status = dialog.querySelector('.issue-intake-status');
    var context = null, pending = false;
    function open(trigger) {
      try {
        context = resolveContext({document: root.document, pageId: root.V3_ANALYTICS && root.V3_ANALYTICS.pageId, location: root.location}, trigger);
        form.elements.page_id.value = context.page_id;
        form.elements.card_id.value = context.card_id || 'Not a gallery card';
        form.elements.page_url.value = context.page_url;
        status.textContent = '';
        dialog.showModal();
        form.elements.area.focus();
      } catch (error) { console.error(error); }
    }
    root.document.addEventListener('click', function (event) {
      var trigger = event.target.closest && event.target.closest('[data-issue-open]');
      if (trigger) { event.preventDefault(); open(trigger); }
      if (event.target.closest && event.target.closest('[data-issue-chat]')) status.textContent = 'Chat with Leo is being connected. This form is the reliable intake path today.';
    });
    form.addEventListener('submit', async function (event) {
      if (event.submitter && event.submitter.value === 'cancel') return;
      event.preventDefault();
      if (pending) return;
      pending = true; status.textContent = 'Sending…';
      var submit = form.querySelector('[type="submit"]'); submit.disabled = true;
      try {
        var raw = Object.fromEntries(new FormData(form).entries());
        var response = await root.fetch('/api/field-issues', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(buildPayload(context, raw))});
        var result = await response.json().catch(function () { return {}; });
        if (!response.ok) throw new Error(result.error || 'Submission failed');
        status.textContent = result.issue_identifier ? 'Logged as ' + result.issue_identifier + '.' : 'Report accepted for Leo triage.';
        form.elements.requested_outcome.value = '';
        form.elements.evidence_url.value = '';
      } catch (error) { status.textContent = 'Could not send the report. Your text is still here; try again.'; }
      finally { pending = false; submit.disabled = false; }
    });
  }

  var api = {resolveContext: resolveContext, buildPayload: buildPayload, markup: markup};
  root.V3IssueIntake = api;
  if (root.document) {
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', start);
    else start();
  }
})(typeof window !== 'undefined' ? window : this);
