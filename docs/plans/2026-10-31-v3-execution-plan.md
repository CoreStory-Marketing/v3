# V3 execution plan — work packages for delegated agents

Written 2026-10-31 for execution by smaller models and subagents. Each work
package (WP) is self-contained: goal, inputs, exact steps, acceptance checks,
and what *not* to do. Do the packages in order inside a WP; WPs are independent
unless a dependency is stated. Report back with the acceptance evidence, not a
narrative.

## Ground rules for every WP

- Brand source of truth is `~/work/design/brand` at release ds-v1. Never hand-edit
  `src/pages/assets/brand/`; run `scripts/sync-brand.py` instead.
- Pages carry no `<style>`, no `style=`, no Google Fonts. Styles go in `site.css`
  (shared) or `home.css` (homepage) using tokens only. `node --test test/*.test.js`
  and `python3 scripts/check-pages.py` must pass before any push.
- Analytics: declare new events in `ALLOWED_EVENTS`/`ALLOWED_PROPERTIES` in
  `analytics.js` and document them in `docs/analytics.md` in the same change.
  Fixed vocabularies only, never raw input. Never touch the other analytics files.
- Secrets live in blue OpenBao. Never print, commit or paste a key. The Kie key at
  `.env/kie.txt` is temporary and git-ignored.
- Public launch (`approved-to-launch` on CoreStory/v3#4) and `approved-to-post` are
  Ray's gates. Pushing `main` deploys Gold only. Never promote to Blue.
- Prefer SVG for every diagram on this site. Render charts and graphs from data in
  code; use generated imagery only for backplates.
- Work on a branch, open a PR on Gitea, and stop. Do not merge your own PR.

Suggested model tiers: WP1 and WP2 need a capable coding model (Sonnet-class).
WP3, WP4 and WP5 are mechanical and suit Haiku-class models with the checks above.

---

## WP1 — Explorer on Gold for three gallery plates

**Goal.** Visitors on Gold can open an interactive CoreStory explorer for CardDemo,
n8n and Metabase from their gallery plates.

**Facts established 2026-10-31.**
- The Tauri desktop app (`web/desktop` in plot-main) is a native window over the
  same axum server as `corestory serve`. The explorer is the React SPA at `/app`
  with data under `/app/api` (ADR-0037, ADR-0038). Hosting it means hosting
  `corestory serve`, not Tauri.
- The shipped 0.1.0 binaries answer `/health`, `/app/api/context`, `/app/api/overview`
  and `/app/api/search`, but `/app` is 404: the SPA was not built before compiling.
- `serve` has no `--path`, `--port` or `--bind` flags in the built binaries; it
  serves the corpus in the current directory and binds `0.0.0.0:8080` with no auth.
- Stores exist on Fozzy: `~/work/corpus/<repo>/.corestory/store.db`, symlinked at
  `~/work/corpus/store-dbs-by-repo/`. Search embeds the query at request time, so a
  reachable embeddings endpoint is required (ADR-0027). `~/.config/corestory/config.toml`
  on Fozzy already binds one.

**Steps.**
1. Build the binary with the SPA embedded, on Fozzy in `~/work/projects/plot-main`:
   `env -u NODE_OPTIONS bun install --frozen-lockfile && just web-build && cargo build --release -p unified`.
   Verify: run `corestory serve` in `~/work/corpus/carddemo` and `curl -s localhost:8080/app | head -c 200`
   returns HTML, not 404. Stop the server you started (kill its PID; never `pkill corestory`,
   ingest campaigns may be running).
2. Container image: `FROM debian:bookworm-slim`, copy the binary, a repo checkout and
   its `.corestory/store.db`, and a `config.toml` whose provider key comes from an
   env var populated by Nomad from OpenBao. Entrypoint `cd /repo && corestory serve`.
   One image tag per repo (`explorer-carddemo`, `explorer-n8n`, `explorer-metabase`).
3. Nomad: one job `v3-explorer-gold` with three task groups, each exposing port 8080
   to Traefik with the Keycloak forward-auth middleware the lab already uses for
   `cor3906.gold.lab.corestory.ai`. Hostnames: `carddemo.explore.gold.lab.corestory.ai`,
   `n8n.explore.gold.lab.corestory.ai`, `metabase.explore.gold.lab.corestory.ai`.
   The SPA is origin-relative to `/app`, so subdomains, not path prefixes.
4. In this repo, add an optional `explore` URL per gallery row (new field in
   `scripts/build-gallery-data.py` META or a sidecar `explorers.json`), and render an
   "Explore" button on plates that have one, carrying `data-content-id="v3/explore/<id>"`,
   `data-content-type="explorer"`, `data-external="gold"`. The shared `content.opened`
   and `external_source.opened` events already cover the click; no new event needed.
5. Verify from a browser on the lab network: plate button opens the explorer behind
   Keycloak; overview shows the repo's entity count; a search returns source spans.

**Acceptance.** Three working explorer URLs behind Keycloak; the three plates show
the button; `node --test` and `check-pages.py` pass; no secret in any image layer
(`docker history` shows only env var names).

**Do not.** Expose `serve` without auth. Put the Fozzy Ollama endpoint in a public
image. Promote anything to Blue.

## WP2 — Upstream asks for Plot (small PRs, one each)

1. `corestory serve --path <dir> --port <n> --bind <addr>`; default bind `127.0.0.1`
   (today it is `0.0.0.0`, which exposes the unauthenticated local-trust API to the LAN).
2. `--base-path /explore/<repo>` so one host can serve many explorers under paths.
   Vite `base` and the axum nest both need it; the SPA reads `import.meta.env.BASE_URL`.
3. Ship the SPA in the release binary: add `just web-build` to the release job and
   fail the build if `web/dist/index.html` is missing.

Each PR: ADR cross-reference (0037/0038), tests, CHANGELOG line. Target repo is
`CoreStory/plot` on Gitea; mirror lives at `~/work/projects/plot-main` on Fozzy.

## WP3 — Pulse portal: point V3 pages at the new site

**Status 2026-10-31:** steps 1 and 3 are done on branch `chore/v3-pointers`
(worktree `~/work/projects/pulse-portal-v3-pointers`, commit 6e2ff8f, pushed).
Step 2 was unnecessary: Pulse `main` already has `/tokenomics/{gallery,report,calculator}`
and `/v3/gallery` routes and no dead preview links. Remaining: open the PR at
https://git.lab.corestory.ai/CoreStory/pulse-portal/pulls/new/chore/v3-pointers,
get it reviewed, then `git -C ~/work/projects/pulse-portal worktree remove ../pulse-portal-v3-pointers`.
Note: both repos' `pre-commit` hooks pointed at a removed Intel-Homebrew Python; they
were reinstalled with `pre-commit install --allow-missing-config` (neither repo has a config).

**Repo.** `https://git.lab.corestory.ai/CoreStory/pulse-portal.git`. The Kermit
checkout at `~/work/projects/pulse-portal` is on branch `feat/tokenomics-pulse` with
work in progress; do not touch it. Create a worktree from `origin/main`:
`git -C ~/work/projects/pulse-portal worktree add ~/work/projects/pulse-portal-v3-pointers -b chore/v3-pointers origin/main`.

**Changes.**
1. `src/app/plot/page.tsx` (the employee "CoreStory V3 — download and get started"
   page): add one callout near the top linking to the public site
   `https://v3.corestory.ai/` (Gold until launch) with the sentence "Public site:
   download, four-command quickstart and the gallery of large codebases." Keep the
   signed internal downloads; they are employee-only and stay on Pulse.
2. `src/app/tokenomics/page.tsx` and `data/content.json`: the links to
   `preview.corestory.ai/tokenomics-gallery.html`, `tokenomics-report.html` and
   `ciu-calculator.html` are dead (the preview host now redirects). Point the gallery
   link at `/tokenomics/gallery` if that route exists in `src/app`, otherwise at
   `https://v3.corestory.ai/#gallery`. Remove or relabel the report and calculator
   links if their targets no longer resolve; do not invent new destinations.
3. Search `src/` and `data/` for `preview.corestory.ai` and `v3` and fix anything else
   that describes V3 as "coming" when the Gold site exists.

**Acceptance.** `npm ci && npm run build` (or the repo's documented check) passes in
the worktree; `git diff` shows only the intended files; branch `chore/v3-pointers`
is committed with the attribution line and pushed; a PR is opened against `main`
with the list of changed links. Do not merge.

## WP4 — V3 site follow-ups

1. **Release links.** The macOS app plate and "release notes and checksums" links
   point at the install reference because no release URL exists. When the release
   pipeline publishes a signed DMG and tarball, replace the `TODO(release)` href in
   `src/pages/index.html` and add the sha256 to the verify strip.
2. **Gallery intake.** "Request a gallery slot" posts to talk-to-an-expert with
   `cta-location=gallery-add`. If Ray names a real intake (form, email alias, Linear
   intake), swap the href and keep the data attributes.
3. **Legacy counters.** tokei does not count RPG or PowerBuilder `.sr*`; cloc gets
   PowerBuilder but not RPG. Two RPG repos are hidden. Add a tiny counter for
   `.rpgle/.sqlrpgle/.clle` in `scripts/build-gallery-data.py` fallback path, or
   accept the gap and say so in the gallery lede.
4. **install-config.html** is now on ds-v1 (upstream PR #8). Its public path in
   `site.config.json` is `/install-config` but nginx serves `install-config.html`
   only; either add a `try_files $uri $uri.html` rule in the Dockerfile or change the
   publicPath. The homepage links use the `.html` form and work either way.
5. **Repo blurbs.** JewelBox and Kenobi C2S have no description or origin. Ask Ray
   or leave blank; do not guess.

## WP5 — Gallery data refresh (repeatable)

Inputs live on two machines. Script is `scripts/build-gallery-data.py`; stats come
from the scratch `stats_tokei.py` pattern (per repo: `files`, `loc`, `languages`,
`tops` via tokei with `-e node_modules -e vendor -e third_party -e dist -e build -e target`).

1. Fozzy (24 cores, tokei installed): measure `~/work/projects/showcase/*` and
   `~/work/corpus/*` into `/tmp/v3stats/tokei/<repo>.json` with `xargs -P 3`.
2. Kermit: measure `~/work/corpus/*` the same way.
3. Copy Fozzy's `~/work/corpus/RESULTS_v3.jsonl`, `RESULTS.tsv` and the showcase
   manifests; Kermit's `~/work/corpus/RESULTS.marlowe.tsv`.
4. Run the builder with `--stats` for both dirs, `--fallback-stats` for any cloc dirs,
   `--results` for each results file, `--manifest` for each manifest.
5. Review the printed row list: no duplicate names, no `|-` language names, counts
   plausible. Commit `src/pages/gallery-data.js` only.

Hygiene flag found during the first run: several Fozzy remotes embed a Gitea token
in the URL (`~/work/corpus/{Ghost,strapi,upstream-*}`). Report to Ray; do not fix
silently, Henson's fetches may depend on it.

## WP6 — Launch checklist (Ray applies the gate; agents prepare evidence)

- Gold renders at 1440 and 390 with no overflow, hero graph draws and stops,
  reduced-motion shows the final state.
- PostHog Live Events filtered to `site=v3` show `v3_landing`, `v3_section_reached`,
  `v3_install_command_copied`, `v3_gallery_filtered`, `v3_gallery_plate_opened`,
  `content.opened`, `external_source.opened`, `v3_talk_to_expert_clicked` after
  accepting analytics on Gold with the real project key injected at build.
- OG cards regenerated from the final copy; `og:image` resolves on Gold.
- `docs/analytics.md` matches `ALLOWED_EVENTS`.
- DNS/TLS ticket for `v3.corestory.ai` resolved; `approved-to-launch` applied by Ray.
