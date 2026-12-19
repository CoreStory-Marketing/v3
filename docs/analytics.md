# CoreStory V3 event dictionary

CoreStory V3 reports to CoreStory's **self-hosted** PostHog at `https://posthog.lab.corestory.ai`, into the **same project** used by Pulse, Ship Math, and Frontier. CoreStory analytics do not go to PostHog Cloud.

One project for everything means `site` is the only separator, so **always filter on it**: `site = 'v3'` for this tenant. An unfiltered `content.opened` count mixes every microsite together. This tenant's events are anonymous — `persistence: 'memory'`, no `identify`, no person profiles — while Pulse's `pulse.*` events are identified and carry a viewer email, so the project holds both kinds of traffic. The project token is public browser configuration set in each page's `V3_ANALYTICS` block; it is intentionally not a privileged credential.

### Before this tenant can report anything

The scaffold deliberately ships **disabled**. Three things must be true, and every one of them fails closed rather than degrading quietly:

1. **The placeholder token must be replaced.** The scaffold ships `phc_REPLACE_WITH_SELF_HOSTED_PROJECT_KEY`, and `analytics-config.js` refuses to enable analytics while it is there — the console reads `analytics disabled: unsubstituted_key`. Substitute the **shared self-hosted** project's browser token — the same value every other CoreStory property uses, i.e. Pulse's `PULSE_POSTHOG_PROJECT_KEY`. There is no per-tenant project to create, and rotating the shared key rotates every tenant. A PostHog **Cloud** token will not authenticate against this host.

   Prefer injecting it at image build time over committing it. The reference tenant does this with a `SHIP_MATH_POSTHOG_KEY` build arg and a `sed` over the copied HTML — copy that pattern when you add your `Dockerfile` (below). Keeping the placeholder in the repository is what preserves the `file://` dev loop: a page opened from disk cannot report into production.

2. **The CSP must allow the host.** The SDK is fetched from `posthog.lab.corestory.ai` *and* ingests to it, so it must appear in **both** `script-src` and `connect-src`. **This scaffold has no `Dockerfile` and no nginx config** — the static-serve image is a deferred factory slot, so you copy it from ship-math. A repointed host with an unchanged CSP produces a site that loads normally and sends nothing. Pin the CSP and the page config in one test so they cannot drift — see ship-math's `test/links.test.js`.

3. **The visitor must accept.** PostHog is not loaded until then. See the privacy section below.

### What this scaffold does not carry

Stated plainly so nothing here is mistaken for the reference tenant's full posture:

- **No `Dockerfile`, nginx config, or delivery workflow** — deferred factory slots; copy from ship-math.
- **A looser property allowlist.** Ship Math maps allowed properties *per event*; this scaffold uses one flat `ALLOWED_PROPERTIES` list shared by all events, so it is easier to extend and less strict.
- **No tenant engagement events.** The reference tenant's section-reach and calculator events are its own; the table below is yours to fill in.

All events include `site: "v3"`, `site_id: "v3"`, `page_id`, `page_path`, initial `referrer_host`, and UTM properties when present. No free text or raw entered numbers are ever sent. (`site` is the estate-wide discriminator used by the shared contract below; `site_id` is the older per-site property kept for tenant-specific events.)

## Wired by the adapter (every page)

| Event | When | Properties | Why |
|---|---|---|---|
| `v3_landing` | Page loaded | `landing_type`, `referrer_host`, `utm_*` | Inbound link / campaign attribution |
| `v3_talk_to_expert_clicked` | Click on any `a[href*="/talk-to-an-expert"]` | `cta_location` (from `data-cta-location`), `destination` | Primary conversion intent |
| `content.opened` | The site is opened from outside it, or any link to other content is clicked | `content_id`, `content_type`, `surface`, `event_origin` | The complete drill-through denominator |
| `external_source.opened` | Emitted **in addition** whenever the open leaves this site | the above **+** `destination_host`, `destination_type` | Journey exits |

### The shared estate contract

`content.opened` and `external_source.opened` are named **identically on every public `*.corestory.ai` site** — this tenant, Ship Math, and Frontier — and separated by the `site` property, so one PostHog funnel spans the estate instead of one per microsite. Do not rename or prefix them; a `v3_content_opened` variant silently drops this tenant out of every cross-site funnel. Every site reports to the same self-hosted instance, so that funnel needs no cross-instance joining: filter on `site` alone.

`external_source.opened` never replaces `content.opened` — leaving the site is both a drill-through and a source hop. The conversion CTA therefore emits three events on one click: the open, the source hop, and `v3_talk_to_expert_clicked`.

`event_origin` separates `entry` (arrival at the site) from `link_click` (movement from it). An open fires on the click, and on a page load **only** when the visitor arrived from outside this site — an internal click has already reported its destination, so re-firing would double-count every in-site navigation. A bare same-page fragment jump opens nothing.

Annotate markup so opens are attributable rather than derived from URLs:

- `data-surface="..."` on a container (`banner`, `hero`, `footer`, ...) names where the click happened.
- `data-content-id="..."` gives the opened thing a stable id; use the **same** id on the link and on the page it opens, so a click and the resulting arrival describe one thing rather than two.
- `data-content-type="..."` classifies it; `data-external="..."` marks an outbound destination type.
- Where one page lists several distinct subjects, put `data-study="..."` (or an equivalent scope attribute) on each row and resolve it from the clicked element — see Frontier's research ledger, where body-level attribution made every study's opens indistinguishable.

GA4, where a tenant sends to it, receives the underscored transliteration (`content_opened`, `external_source_opened`) because GA4 rejects `.` in event names. PostHog is the naming authority.

## Page-level engagement events (define per page)

Engagement is a first-class win alongside conversion. Each long-form or interactive page adds its own events through `window.V3Analytics.capture(...)`, named with the `v3_` prefix, and documents them in this table as they are added. Reference-tenant patterns to copy:

- Long-form pages: `ship_math_section_reached` via IntersectionObserver with `section_id`, `section_order` — see ship-math `src/pages/explainer.html`.
- Interactive tools: `ship_math_calculator_started` / `..._input_changed` / `..._result_computed`, with values coarsened through `Analytics.bucket(value, edges, labels)` before capture — see ship-math `src/pages/calculator.html`.

| Event | When | Properties | Why |
|---|---|---|---|
| `v3_section_reached` | A top-level section (`hero`, `why`, `download`, `get-started`, `gallery`) is 40% visible for the first time | `section_id`, `section_order` | Scroll depth by section, not pixels |
| `v3_install_command_copied` | Copy button on an install or quickstart command | `platform` (`macos`, `linux`, `docker`, `dmg`, `quickstart`, `mcp-json`) | Download intent without a download server |
| `v3_gallery_filtered` | A gallery filter chip is applied | `filter_kind` (`language`, `size`, `set`), `filter_value` (the chip's fixed value) | Which codebases people look for |
| `v3_gallery_plate_opened` | A gallery plate's module list is expanded | `repo_id` (gallery slug) | Which repositories earn attention |

## Privacy decision (ported from the reference tenant)

Each claim below is enforced in code, not by convention. If you change any of it, change this section in the same commit.

- **Consent first.** PostHog is not loaded until the visitor selects **Accept analytics**. Before a choice, and after **Reject**, no SDK is fetched, no identifier exists, and no event is sent. `analytics-consent.js` owns this; `analytics.js` re-checks the consent key at capture *and* at send time, so a stale page cannot resume reporting.
- **No persistent analytics identifier.** The adapter runs `persistence: 'memory'`, so PostHog writes no identifier to `localStorage`, `sessionStorage`, or a cookie at all. Withdrawal additionally purges any `ph_*_posthog` keys left by an earlier release.
- **Do Not Track is honored** (`respect_dnt: true`).
- **A closed event contract.** Only events in `ALLOWED_EVENTS` with properties in `ALLOWED_PROPERTIES` leave the browser; `before_send` drops everything else and warns in the console, so a forgotten declaration is visible rather than a silently missing metric. This also means a returning visitor cannot re-enable replay, heatmaps, performance, or exception capture from persisted configuration.
- **Session recording, surveys, product tours, heatmaps, dead clicks, exception and performance capture, feature flags, and external dependency loading are all disabled.**
- **No raw values, ever.** Bucket numeric inputs through `Analytics.bucket(value, edges, labels)` before capture and send only the bucket. No typed text, no free-form input. Pages never call `identify`.

**Adding a tenant event:** declare it in `ALLOWED_EVENTS`, declare its properties in `ALLOWED_PROPERTIES`, and add it to the table above — in one change. Skipping the first two means the event is dropped; the console tells you which list is missing it.

## Verification

For a deployed candidate, use PostHog Live Events filtered to `site=v3` and fire every event above from every page. Accept analytics in the consent bar first — an un-accepted page correctly sends nothing, and the browser console reports the reason whenever routing is disabled. Local browser smoke validation must show requests to the configured PostHog ingestion host with a successful response before a ticket can claim the integration is wired. A 2xx ingest acknowledgement is transport evidence, not a substitute for the Live Events check.
