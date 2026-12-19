/* @ds-bundle: {"format":4,"namespace":"CoreStory","components":[{"name":"DynamicBar"},{"name":"Button"},{"name":"Badge"},{"name":"Card"},{"name":"StatTile"},{"name":"Callout"},{"name":"Quote"},{"name":"Table"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }

  // Dynamic Bar — the brand's hero graphic element: a solid bar used as a hyphen,
  // rule, underscore or connector. On slides it is the gold section bar + label.
  function DynamicBar(props) {
    var p = Object.assign({ color: 'gold', width: 80, thickness: 4, label: null, className: null }, props);
    var bar = h('span', {
      className: cx('cs-bar', 'cs-bar-' + p.color),
      style: Object.assign({ width: typeof p.width === 'number' ? p.width + 'px' : p.width, height: typeof p.thickness === 'number' ? p.thickness + 'px' : p.thickness }, p.style || {}),
      'aria-hidden': 'true'
    });
    if (!p.label) return bar;
    return h('div', { className: cx('cs-section', p.className) }, bar, h('span', { className: 'cs-section-label' }, p.label));
  }

  // Button — CTAs. primary = Gold (the primary CTA), secondary = Amber (secondary CTAs), quiet = outlined ink.
  function Button(props) {
    var p = Object.assign({ variant: 'primary', size: 'md', type: 'button' }, props);
    var variant = p.variant, size = p.size, className = p.className, children = p.children;
    var rest = Object.assign({}, p);
    delete rest.variant; delete rest.size; delete rest.className; delete rest.children;
    return h('button', Object.assign(rest, { className: cx('cs-btn', 'cs-btn-' + variant, 'cs-btn-' + size, className) }), children);
  }

  // Badge — a word of status. Tone carries meaning; the word carries it too, never color alone.
  function Badge(props) {
    var p = Object.assign({ tone: 'brand', icon: null }, props);
    return h('span', { className: cx('cs-badge', 'cs-badge-' + p.tone, p.className) },
      p.icon ? h('img', { className: 'cs-badge-icon', src: p.icon, alt: '' }) : null,
      p.children);
  }

  // Card — a raised container. stripe=true adds the gold top-stripe that marks emphasis
  // (never a left border). Header renders in the condensed face.
  function Card(props) {
    var p = Object.assign({ stripe: false, header: null, className: null }, props);
    return h('div', { className: cx('cs-card', p.stripe && 'cs-card-stripe', p.className) },
      p.header ? h('div', { className: 'cs-card-header' }, p.header) : null,
      h('div', { className: 'cs-card-body' }, p.children));
  }

  // StatTile — one big number and its label. In Dark the number is gold; in Light the
  // number is ink with a gold stripe beside it (gold text never sits on light gray).
  function StatTile(props) {
    var p = Object.assign({ value: '', label: '', note: null, size: 'md', className: null }, props);
    return h('div', { className: cx('cs-stat', 'cs-stat-' + p.size, p.className) },
      h('span', { className: 'cs-stat-stripe', 'aria-hidden': 'true' }),
      h('div', { className: 'cs-stat-value' }, p.value),
      h('div', { className: 'cs-stat-label' }, p.label),
      p.note ? h('div', { className: 'cs-stat-note' }, p.note) : null);
  }

  // Callout — the one takeaway on a surface: raised fill, gold top-stripe, bold lead.
  function Callout(props) {
    var p = Object.assign({ lead: null, className: null }, props);
    return h('div', { className: cx('cs-callout', p.className), role: 'note' },
      p.lead ? h('strong', { className: 'cs-callout-lead' }, p.lead) : null,
      h('div', { className: 'cs-callout-body' }, p.children));
  }

  // Quote — Quote Highlight: a full-width raised band, large italic, gold opening mark
  // sitting on the first line, attribution below.
  function Quote(props) {
    var p = Object.assign({ attribution: null, className: null }, props);
    return h('figure', { className: cx('cs-quote', p.className) },
      h('blockquote', { className: 'cs-quote-text' },
        h('span', { className: 'cs-quote-mark', 'aria-hidden': 'true' }, '“'),
        p.children),
      p.attribution ? h('figcaption', { className: 'cs-quote-attr' }, p.attribution) : null);
  }

  // Table — the Branded Table: ink header row, alternating row shading, Roboto.
  function Table(props) {
    var p = Object.assign({ columns: [], rows: [], caption: null, numeric: [], className: null }, props);
    var numeric = p.numeric || [];
    return h('table', { className: cx('cs-table', p.className) },
      p.caption ? h('caption', { className: 'cs-table-caption' }, p.caption) : null,
      h('thead', null, h('tr', null, p.columns.map(function (c, i) {
        return h('th', { key: i, scope: 'col', className: numeric.indexOf(i) >= 0 ? 'cs-num' : null }, c);
      }))),
      h('tbody', null, p.rows.map(function (r, ri) {
        return h('tr', { key: ri }, r.map(function (cell, ci) {
          return h('td', { key: ci, className: numeric.indexOf(ci) >= 0 ? 'cs-num' : null }, cell);
        }));
      })));
  }

  var ns = window.CoreStory || (window.CoreStory = {});
  Object.assign(ns, { DynamicBar: DynamicBar, Button: Button, Badge: Badge, Card: Card, StatTile: StatTile, Callout: Callout, Quote: Quote, Table: Table });
})();
