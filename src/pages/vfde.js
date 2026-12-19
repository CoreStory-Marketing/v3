(function () {
  'use strict';
  var rows = Array.isArray(window.V3_VFDE_CAPABILITIES) ? window.V3_VFDE_CAPABILITIES : [];
  var grid = document.getElementById('capability-grid');
  var count = document.getElementById('capability-count');
  var search = document.getElementById('capability-search');
  var family = 'all';
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character];
    });
  }
  function render() {
    var query = search ? search.value.trim().toLowerCase() : '';
    var visible = rows.filter(function (item) {
      var matchesFamily = family === 'all' || item.mission_family === family;
      var haystack = [item.name, item.plugin, item.description, item.mission_family].join(' ').toLowerCase();
      return matchesFamily && (!query || haystack.indexOf(query) !== -1);
    });
    count.textContent = 'Showing ' + visible.length + ' of ' + rows.length + ' canonical entries';
    grid.innerHTML = visible.length ? visible.map(function (item) {
      return '<article class="vfde-skill"><div><span class="eyebrow code">' + escapeHtml(item.mission_family.replace(/-/g, ' ')) + '</span><h3>' + escapeHtml(item.name) + '</h3></div><p>' + escapeHtml(item.description) + '</p><div class="vfde-skill-meta"><span>' + escapeHtml(item.delivery_mode) + '</span><span>' + escapeHtml(item.plugin) + '</span><a href="' + escapeHtml(item.url) + '">Canonical source</a></div></article>';
    }).join('') : '<p class="vfde-empty">No capability matches this view.</p>';
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-family]'), function (button) {
    button.addEventListener('click', function () {
      family = button.getAttribute('data-family');
      Array.prototype.forEach.call(document.querySelectorAll('[data-family]'), function (candidate) {
        candidate.setAttribute('aria-pressed', String(candidate === button));
      });
      render();
    });
  });
  if (search) search.addEventListener('input', render);
  render();
})();
