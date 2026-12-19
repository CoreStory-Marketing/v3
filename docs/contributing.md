# Contributing to CoreStory V3

This repository is the current content and code source of truth for the V3 microsite. Keep changes reviewable, evidence-led, and independently deployable from the hosted Explorer data plane.

## Before you change anything

1. Read `CLAUDE.md` for the tenant operating contract.
2. Start from current `origin/main` on a focused branch. Preserve unrelated working-tree changes.
3. Locate the page, its tests, and any generated or curated data source before editing.
4. For claims, counts, customer outcomes, and maturity statements, record authoritative evidence in `docs/content-sources.md`. Do not infer readiness from a gallery card or an old log.
5. Do not start a new macro-scale ingestion without Ray's explicit approval.

## Repository boundaries

- `src/pages/*.html` contains browser-openable static pages.
- `src/pages/gallery-data.js` is generated census data. Regenerate it through `scripts/build-gallery-data.py`; do not hand-edit it.
- `src/pages/explorer-data.js` is curated operational publication state. Enable a card only after its authenticated Explorer route, immutable snapshot, read-only database role, and graph reads are verified.
- `src/site.config.json` owns routes and social metadata.
- `assets/v3-<page>-og.png` files are generated with `scripts/generate-og-images.py` after headline or social-copy changes.
- Factory-owned files listed in `CLAUDE.md` must not be forked locally. Only their explicitly permitted allowlists may change.
- Explorer databases, SQLite stores, credentials, and migration artifacts never belong in this repository.

## Local development

```bash
./scripts/serve-static.sh 4173
# Open http://127.0.0.1:4173/
```

Also verify pages opened directly from `src/pages/` because static source must remain browser-openable.

## Required validation

Run every check before opening a pull request:

```bash
node --test test/*.test.js
python3 -m unittest discover -s tests -v
git diff --check
```

For visual changes, inspect desktop and 390px mobile layouts through HTTP and direct-file preview. Check keyboard focus, reduced-motion behavior, console errors, local assets, and horizontal overflow.

When analytics events change, update `docs/analytics.md`, `ALLOWED_EVENTS`, and `ALLOWED_PROPERTIES` together. Never send free text, entered values, source paths, graph queries, or raw errors.

## Gallery and Explorer changes

A gallery card may expose an Explorer action only when all of these are true:

1. The retained source has exactly one current, complete snapshot and a valid System entity.
2. Import or reuse reconciliation proves identities, counts, relationships, and representative graph results.
3. Runtime PostgreSQL credentials are read-only and separate from migration authority.
4. Mutation and actuator routes are absent, not merely hidden.
5. The exact HTTPS origin has valid TLS, enters employee authentication, returns to `/app`, and serves healthy graph reads.
6. `explorer-data.js` records the stable card ID and operational state.

Keep Explorer actions inside their corresponding cards. Unknown or unhealthy entries fail closed without a link. Do not publish incomplete or `building` snapshots.

## Pull requests and delivery

1. Make one focused change per branch.
2. Include the evidence source, user-visible effect, test results, and rollback in the pull-request description.
3. Push the branch and open a Gitea pull request against `main`; do not commit directly to `main` unless Ray explicitly requests it.
4. A green Gold deployment is staging evidence, not public-launch approval.
5. Public Blue promotion and social posting remain separately gated by the labels and workflow defined in `CLAUDE.md`.
6. After any deployment, verify the running immutable digest and the exact changed route. Do not claim success from workflow acceptance alone.

## Employee change requests

Until the Leo intake workflow is deployed, employees should create or update an issue in the Product Linear project **V3 Employee Feedback & Curation**. Include:

- page or gallery-card name and URL;
- request type: correction, content request, broken link, new card, or other;
- exact requested outcome;
- evidence or source link;
- urgency and affected audience.

Leo is the intended intake and deduplication owner. Linear remains the system of record; Hermes prepares and verifies accepted changes; Ray retains publication approval.
