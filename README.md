# CoreStory V3

Explore the next generation of CoreStory.

CoreStory V3 is a CoreStory microsite produced from
[CoreStory/microsite-template](https://git.lab.corestory.ai/CoreStory/microsite-template),
the factory extracted from the reference tenant
[CoreStory/ship-math](https://git.lab.corestory.ai/CoreStory/ship-math) (ship-math#13).

## Repository shape

```
src/
  site.config.json               # tenant identity, theme, public paths, OG copy
  pages/                         # static, browser-openable page sources
    analytics-config.js          # FACTORY-OWNED: fail-closed PostHog routing
    analytics-consent.js         # FACTORY-OWNED: consent-first adapter loader
    analytics.js                 # FACTORY-OWNED: the adapter + event allowlist
scripts/serve-static.sh          # local preview stub
scripts/generate-og-images.py    # 1200x630 OG cards from site.config.json
docs/analytics.md                # event dictionary for site=v3
docs/development.md              # local loop now; lime-1/Boundary target in ship-math#14
docs/contributing.md             # developer workflow, validation, gallery and PR gates
```

The three analytics files are factory-owned — do not fork them locally. The one
part you are expected to edit is the `ALLOWED_EVENTS` / `ALLOWED_PROPERTIES`
pair in `analytics.js`, which every tenant event must be declared in.

`src/pages/` is the content/rendering seam: deployable static source and the
factory's input boundary. `site.config.json` keeps tenant identity,
canonical-origin, theme, and page-path decisions out of page markup. Do not
add a bespoke build pipeline; the factory owns delivery.

The Agent Skills catalog lives at `src/pages/skills.html`. Its browser-openable
data sidecar, `skills-data.js`, mirrors the 26 digest-pinned entries in
`CoreStoryAI/agent-skills/.well-known/agent-skills/index.json`: 20 hosted
CoreStory skills and 6 local-first skills. Refresh the sidecar from that
canonical catalog when the upstream release changes; do not merge the hosted
and local-first delivery modes.

## Edit and preview

Developers should read [`docs/contributing.md`](docs/contributing.md) before
changing content, gallery publication state, analytics, or routes.

The readiness and submission checklist for exposing the local `stdio` MCP
through V3 SaaS and publishing remote Anthropic/OpenAI integrations is in
[`docs/v3-saas-mcp-distribution-plan.md`](docs/v3-saas-mcp-distribution-plan.md).

```bash
open src/pages/index.html
# or, for HTTP-origin behavior:
./scripts/serve-static.sh 4173
# http://127.0.0.1:4173/index.html
```

**Analytics are off in this state, on purpose.** The scaffold commits a
placeholder token, so the router refuses to enable PostHog and the console reads
`analytics disabled: unsubstituted_key`. A page opened from disk therefore
cannot report into production data. See [`docs/analytics.md`](docs/analytics.md)
for the three things that must be true before any event can arrive.

## Gallery data

The homepage gallery renders `src/pages/gallery-data.js`, a generated JS global
(the page is browser-openable from disk, so it cannot `fetch()` JSON). It merges
three inputs across Kermit and Fozzy:

- per-repo stats (`files`, `loc`, `languages`, `tops`) counted with `tokei`;
- Plot eval results (`RESULTS*.tsv`, `RESULTS_v3.jsonl`) for entity counts, shown in gold;
- showcase manifests (`MACRO_SCALE_MANIFEST.json`, `LARGE_OSS_MANIFEST.json`,
  `SHOWCASE_REPOS_MANIFEST.json`, `MANIFEST.tsv`) for origins and descriptions.

Explorer publication state lives separately in the curated
`src/pages/explorer-data.js` sidecar. Stable origins in that file are intent, not
readiness: the homepage renders a link only when an entry is `operational` or has
the explicit `deployment_ready` gate. Unknown repositories fail closed. The
CardDemo count currently shown is the 10,326-entity retained-store readback in
that sidecar, rather than the stale 11,791 generated-census value.

```bash
python3 scripts/build-gallery-data.py --stats <kermit-stats-dir> --stats <fozzy-stats-dir> \
  --results <RESULTS_v3.jsonl> --results <RESULTS.tsv> --manifest <MACRO_SCALE_MANIFEST.json> ...
```

Display names, blurbs and suite tags live in the `META` map inside the script.
Repositories the counter cannot measure (under 1,000 lines) are hidden rather
than shown with a wrong number. Corpus roots: `~/work/corpus` on Kermit;
`~/work/corpus` and `~/work/projects/showcase` on Fozzy.

## Brand assets

`src/pages/assets/brand/` is the ds-v1 vendoring managed by `scripts/sync-brand.py`
(see `docs/brand.md`); never hand-edit it. Shared page styles live in `site.css`;
the homepage's layout, hero graph and gallery styles live in `home.css`, which uses
only canonical tokens and type bindings. Pages carry no inline styles.

## Generated media (Kie AI)

`scripts/kie.py` generates images and video for design work. See
`docs/design-direction.md` for models, usage and the rule that generated media
is for backplates and B-roll only; graphs and charts are rendered from data.

## Regenerate OG cards when headline copy changes

```bash
python3 scripts/generate-og-images.py   # needs Pillow: uv run --with Pillow python3 scripts/generate-og-images.py
```

## Validate before pushing

```bash
python3 - <<'PY'
import json
from pathlib import Path
config = json.loads(Path('src/site.config.json').read_text())
for key, page in config['pages'].items():
    text = (Path('src') / page['source']).read_text()
    assert '<!DOCTYPE html>' in text and '</html>' in text, key
    assert '{' + '{' not in text, f'unsubstituted factory token in {key}'
print('static source smoke check: PASS')
PY
```

## Ownership and release constraints

- CoreStory Product + Marketing owns tenant content; platform owns runtime/promotion infrastructure.
- Public production routing requires the `public-launch` gate applied by Ray.
- Social posting requires `approved-to-post` applied by Ray and the existing
  code-enforced, logged-refusal harness.
- Candidate production canonical origin is `https://v3.corestory.ai`;
  it is configuration only until DNS/TLS/public routing exists and the
  public-launch gate clears (see the `awaiting-human` DNS ticket filed at
  bootstrap).
