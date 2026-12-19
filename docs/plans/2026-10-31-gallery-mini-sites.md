# Gallery mini-sites backed by the CoreStory desktop graph server

Status: implementation plan
Owner: CoreStory Product + Plot/Desktop

## Product contract

Each gallery card opens a stable employee-only route at `/gallery/<repo_id>/`. The route is a useful mini-site before any local application launches: repository identity, language/size/entity facts, ingest provenance, a graph preview, featured modules, and a clear `Explore in CoreStory` action.

The browser mini-site is not a second graph product. CoreStory's existing Tauri shell already starts the shared `unified::serve_backbone` on an ephemeral `127.0.0.1` port and navigates to `/app` (`crates/desktop/src/main.rs` in the Plot repository). The mini-site hands the selected gallery corpus to that same app and the existing web console renders the live interactive graph.

## URL and artifact model

- Canonical page: `https://v3.corestory.ai/gallery/<repo_id>/`
- Immutable snapshot: `/gallery-data/<repo_id>/<snapshot_id>/`
- Snapshot manifest fields: `schema_version`, `repo_id`, `snapshot_id`, source origin class, source revision, Plot version/build SHA, generated timestamp, minimum compatible desktop version, bundle URL/size/SHA-256/signature, entity/edge/file/LOC counts, supported surfaces, and preview SHA-256.
- Gallery pages and snapshots remain behind the V3 Keycloak edge.
- Only repositories marked `explorer_ready` get an `Explore` action. Other cards still get a mini-site and show measured ingest status rather than a fake interactive graph.

## Desktop handoff

Add one narrow Tauri deep-link contract:

`corestory://gallery/<repo_id>?handoff=<opaque-one-time-token>`

The desktop shell must:

1. Parse an exact, bounded repository ID and opaque token; do not carry a manifest URL, Keycloak cookie, signed object URL, or Gitea credential in the custom URI.
2. Redeem the short-lived, single-use token only against a compiled-in `https://v3.corestory.ai` endpoint.
3. Download to an application cache, verify an Ed25519 manifest signature plus every SHA-256, reject archive traversal and incompatible schema/build versions, and promote atomically.
4. Start a read-only gallery variant of the existing loopback-only backbone that does not require an embeddings model and exposes no ingest/refine/watch actuator.
5. Protect `/app` and `/app/api` with a random loopback capability, reject invalid `Host`/`Origin`, then navigate the existing Tauri window to `/app/graph`.

Browser fallback when the protocol is not registered: offer the signed Tauri DMG directly from `/downloads/...`, preserve the selected repo in the page, and provide `Open again` after installation.

## Mini-site content

- Header: repository name, ecosystem, source revision, last ingest, Plot build.
- Interactive-looking but static preview generated from real snapshot data, never the current synthetic file-tree graph.
- Narrative: what the graph reveals, three to five featured subsystems, and provenance/coverage caveats.
- Facts: entities, files, LOC, languages, top modules.
- Actions: `Explore in CoreStory`, `Download desktop app`, and source link where policy permits.
- Compatibility/failure states: snapshot unavailable, build incompatible, ingest incomplete, desktop not installed.

## Generation pipeline

1. Add `corestory gallery export` and `corestory gallery verify`: transactionally copy the completed `.corestory/store.db` and `.corestory/meta.json`, generate the preview, and produce a deterministic archive and signed manifest.
2. Apply an allowlist-based sanitizer before hashing: remove source blobs/chunks, embeddings, prompts, absolute paths, provider/config data, ingest logs, and unapproved entity/edge JSON properties; then validate recursive privacy rules before publication.
3. Generate one static page per `gallery-data.js` entry with `scripts/build-gallery-pages.py`; fail on duplicate IDs, missing provenance, broken links, or an explorer-ready card without a verified snapshot.
4. Copy verified snapshots to the V3 artifact image or an authenticated object store mounted under `/gallery-data/`; keep immutable paths and retain at least the currently linked snapshot.
5. Deploy through the existing Gold/Blue digest promotion. Do not generate or mutate gallery data during Blue promotion.

The normal `.corestory/store.db` is not publishable as-is: entities and edges carry arbitrary JSON and the store may contain source-derived content. The sanitized gallery bundle contains only the graph/detail tables and properties needed by declared `supported_surfaces`; unsupported Files/source views are hidden rather than returning misleading empty data.

## Phases

### Phase 1 — page contract

Generate all `/gallery/<repo_id>/` mini-sites from current gallery metadata. Make every card link to its page. Add the real snapshot/provenance schema and explicit `explorer_ready` state. No deep link yet.

Acceptance: 82 stable routes, no 404s, cards/pages agree on counts, keyboard navigation works, and analytics record page opens with bucketed `repo_id` only.

### Phase 2 — one real interactive corpus

Use one representative ingested repository. Export a privacy-checked immutable snapshot, implement the Tauri deep-link handler and authenticated fetch, and exercise the existing `/app` graph console against the downloaded snapshot.

Acceptance: card → mini-site → installed Tauri app → interactive graph; checksum/schema failures are visible and fail closed; no listener binds beyond `127.0.0.1`.

The implementation reuses the existing `/app/api/graph` response and the current web graph components (`Graph`, `CorpusScene`, `Graph3D`, and `GraphView`) rather than creating a gallery-only renderer.

### Phase 3 — explorer-ready set

Publish verified snapshots for the already-ingested gallery subset, not all cards by assertion. Add compatibility testing across current and previous desktop releases and a retention/rollback policy.

Acceptance: every `explorer_ready` page opens the intended corpus; non-ready pages never show an enabled Explore action.

### Phase 4 — operate the pipeline

Automate snapshot refresh on a new approved Plot build or corpus revision, add freshness/size telemetry, and make stale or failed snapshots visible. Keep source revision + Plot build + snapshot digest as the promotion identity.

## Analytics additions

Update `docs/analytics.md` and the closed allowlists in the same change:

- `v3_gallery_site_opened`: `repo_id`, `explorer_state`
- `v3_gallery_explore_requested`: `repo_id`, `handoff_result`
- `v3_gallery_desktop_downloaded`: `platform`, `repo_id`

Use closed enums/bucketed IDs only. Do not send source paths, queries, source text, or errors containing raw values.

## Decisions and non-goals

- Do not iframe a local Tauri server into V3; browser security and authentication make that brittle.
- Do not run 82 permanent remote graph servers. The signed desktop app serves the graph locally from verified snapshots.
- Do not fork graph rendering into the static microsite. Static previews are generated from the same snapshot contract; interaction belongs to the shared web console/Tauri path.
- Do not claim all gallery repositories are ingested. `explorer_ready` is evidence-backed and fail-closed.
- Do not pass authentication material or artifact locations through a custom URI. A handoff token is short-lived, opaque, and single-use.
