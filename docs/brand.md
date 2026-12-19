# CoreStory ds-v1 integration

The authoritative source is the canonical `CoreStory/brand` checkout (set `BRAND_SOURCE` to its local path), release **ds-v1**,
exact Git revision **e5d3a37e1ef48b113e3ec3af8a804c6b055795a8**. The token JSON's
internal version is 2; the Git release and revision govern this integration.

Both pages are marketing surfaces using exactly **Control Room** and **Builder**.
The existing installation, MCP, IDE and CI reference content addresses developers
and architects asking how the product fits their stack. Dark grounds, mono
labels, console examples and reference tables support that content. The homepage
uses the same register. No new benchmarks, testimonials or customer claims were
added. Existing technical examples and the dated current-state appendix remain
unchanged. No new proof gaps arose.

## Reproducible sync

Run `python3 scripts/sync-brand.py --source "$BRAND_SOURCE"`.
This reads Git blobs from the pinned revision, never the source working tree or
HEAD. `brand-manifest.json` records every asset's SHA-256, canonical path or
supplemental URL. Re-running sync produces identical files and manifest.

Run `python3 scripts/sync-brand.py --check` offline, or add `--source` to compare
against the exact source blobs. Never hand-edit vendored assets. Upgrade the
revision, regenerate, review upstream rules and manifest changes, then rerun all
checks together. Supplemental files are immutable under sync; changes require an
explicit provenance review. No runtime build step or network sync is needed.

The V3 night surface aliases the vendored Roboto Light binary as `Roboto Light`
for body copy and explicitly keeps Roboto Condensed for display headings. This authored theme
binding avoids browser synthesis while preserving the pinned font bytes and the
Control Room display grammar. Generated OG cards use the same light reading face
for supporting copy.

Canonical `dist/tokens.css`, component `bundle.css` and `bundle.js`, logo files,
fonts and licenses are byte-for-byte copies. Their directory hierarchy preserves
the generated CSS's relative font URLs. `type-bindings.css` is deterministically
derived from the named type styles in canonical tokens.json; site.css consumes
those bindings and canonical color/space/radius variables. No tokens were added.
Static semantic markup uses component classes; React 18.3.1 is locally vendored
because the unchanged component bundle requires it at initialization. ReactDOM
is unnecessary because no client rendering is performed.

## Upstream font gap

**DATA NEEDED: ds-v1 has no Roboto Mono font binary or license.** The official
Google Fonts variable Roboto Mono font and OFL license are supplementary local
assets pinned to google/fonts commit e7db6ca603fd4862010383ff17ffd6cc4ffac1c0,
with URLs and hashes in the manifest. The canonical bundle still contains its
Google Fonts import. A page-level style/font CSP blocks that import while local
font faces provide the named families. This applies on both file and HTTP
previews. An expected blocked-import console warning is not a runtime failure.

The authored CSS removes the bundle's brightness filter and focus shadow on used
buttons. Visible focus uses a gold outline on dark; status remains words in the
existing code and prose. No decorative animation is used. Tables and code panels
scroll independently and are keyboard reachable.

## Factory integration override

The user-authorized brand integration adapts the factory-owned OG generator's
visual inputs to canonical tokens, local fonts and an unchanged official PNG
logo. It preserves `python3 scripts/generate-og-images.py`, config-driven copy,
1200×630 dimensions and `assets/v3-<page>-og.png` filenames. This override must be
reconciled when taking future factory updates. Analytics files, delivery workflow,
Dockerfile, routes and consent/measurement hooks are preserved. Home/guide links
use relative HTML URLs to support direct-file preview as well as HTTP.

## Validation

Run `node --test test/*.test.js`, `python3 scripts/check-pages.py`,
`python3 scripts/sync-brand.py --check`, `python3 -m json.tool src/site.config.json`
and `git diff --check`. Page checking resolves configured pages, local links,
fragment targets, CSS font URLs, metadata and asset load order. External links
are checked for HTTPS syntax; availability is outside this offline test.
OG generation requires Pillow. Review both pages on desktop and mobile after
changes, including keyboard focus, consent accept/reject/manage, overflow and
local font loading. No deployment is performed by these commands.

Browser QA is repeatable with `python3 test/browser-smoke.py` (Playwright and
Chromium required), with `./scripts/serve-static.sh 4189` running. It exercises
both 1440px and 390px viewports over HTTP and file URLs. The canonical remote
font import is blocked by CSP; no external responses or font downloads succeed.
