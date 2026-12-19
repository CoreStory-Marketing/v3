#!/usr/bin/env python3
"""Parse all pages, check configured routes, fragments, local assets and CSS URLs."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import re
ROOT = Path(__file__).resolve().parents[1]
PAGES = ROOT / 'src/pages'
config = json.loads((ROOT / 'src/site.config.json').read_text())
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.ids=set(); self.links=[]; self.tags=[]
        self.feed(path.read_text())
    def handle_starttag(self, tag, attrs):
        a=dict(attrs); self.tags.append((tag,a))
        if 'id' in a:
            assert a['id'] not in self.ids, 'duplicate id'
            self.ids.add(a['id'])
        for key in ['href','src']:
            if key in a: self.links.append(a[key])
pages={p:Page(p) for p in PAGES.glob('*.html')}
routes={page['publicPath']:ROOT/'src'/page['source'] for page in config['pages'].values()}
assert set(routes.values())==set(pages), 'unconfigured page'
links=0
for key,page in config['pages'].items():
    path=ROOT/'src'/page['source']; doc=pages[path]; tags=doc.tags
    standalone = page.get('standalone', False)
    if standalone:
        # Standalone pages skip brand design-system checks.
        # Only require valid HTML structure and resolvable links.
        assert ('html', {'lang':'en'}) in tags, f'{key}: missing lang=en'
        canonical=[a['href'] for t,a in tags if t=='link' and a.get('rel')=='canonical']
        assert canonical==[config['site']['canonicalOrigin']+page['publicPath']], f'{key}: canonical mismatch'
        for t,a in tags:
            if t=='img': assert 'alt' in a, f'{key}: img missing alt'
            if t=='th': assert a.get('scope')=='col', f'{key}: th missing scope=col'
        for link in doc.links:
            url=urlsplit(link); links+=1
            if url.scheme or url.netloc:
                assert url.scheme=='https', f'{key}: {link}'
                if url.netloc!=urlsplit(config['site']['canonicalOrigin']).netloc: continue
                target=routes.get(url.path, PAGES/url.path.lstrip('/'))
            else:
                target=routes.get(url.path, (ROOT/'src'/unquote(url.path).lstrip('/')) if url.path.startswith('/') else path.parent/unquote(url.path)) if url.path else path
            assert target.is_file(), (key,path,link)
            if url.fragment: assert url.fragment in pages[target].ids, (key,link)
        continue
    assert ('html', {'lang':'en','data-theme':'dark','data-expression':'control-room','data-audience':'builder'}) in tags
    canonical=[a['href'] for t,a in tags if t=='link' and a.get('rel')=='canonical']
    assert canonical==[config['site']['canonicalOrigin']+page['publicPath']]
    styles=[a['href'] for t,a in tags if t=='link' and a.get('rel')=='stylesheet']
    assert styles[:2]==['assets/brand/dist/tokens.css','assets/brand/design-system/components/bundle.css']
    scripts=[a['src'] for t,a in tags if t=='script' and 'src' in a]
    assert scripts.index('assets/brand/vendor/react.production.min.js') < scripts.index('assets/brand/design-system/components/bundle.js')
    assert scripts.index('analytics-config.js')<scripts.index('analytics-consent.js')
    assert 'analytics.js' not in scripts
    assert sum(t=='h1' for t,a in tags)==1
    for hook in ['data-analytics-consent','data-consent-accept','data-consent-reject','data-consent-manage','data-cta-location']:
        assert any(hook in a for t,a in tags), (key,hook)
    for t,a in tags:
        assert 'style' not in a
        if t=='img': assert 'alt' in a
        if t=='th': assert a.get('scope')=='col'
    for link in doc.links:
        url=urlsplit(link); links+=1
        if url.scheme or url.netloc:
            assert url.scheme=='https', link
            if url.netloc!=urlsplit(config['site']['canonicalOrigin']).netloc: continue
            target=routes.get(url.path, PAGES/url.path.lstrip('/'))
        else:
            target=routes.get(url.path, (ROOT/'src'/unquote(url.path).lstrip('/')) if url.path.startswith('/') else path.parent/unquote(url.path)) if url.path else path
        assert target.is_file(), (path,link)
        if url.fragment: assert url.fragment in pages[target].ids, link
for css in PAGES.rglob('*.css'):
    for url in re.findall(r'url\([\"\']?([^\)\"\']+)',css.read_text()):
        if url.startswith('https:'): continue # immutable bundle import; blocked by page CSP
        assert (css.parent/url).is_file(), (css,url)
print(f'page parsing/link check: PASS ({len(pages)} pages, {links} links/assets; external URLs syntax-only)')
