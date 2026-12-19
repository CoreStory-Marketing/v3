# CoreStory V3 — microsite operating contract

You are working on **CoreStory V3** (`v3`), a CoreStory microsite
produced by the microsite factory. The factory is
`CoreStory/microsite-template`; the reference tenant is
`CoreStory/ship-math`. This file is the tenant-local operating contract.

## Identity

- Site id / event namespace: `v3` / `v3_*`
- Canonical origin (configuration only until launch): `https://v3.corestory.ai`
- Owner: CoreStory Product + Marketing

## Non-negotiable gates — both applied by Ray, never by you

1. **Public launch** — deploying or enabling the public route is its own
   gated step. Gold/staging flows freely; going public does not.
2. **`approved-to-post`** — nothing posts to social without the label and
   the existing code-enforced, logged-refusal harness.

## Content vs code governance

Repository source is the content plane until Payload CMS (ship-math#11)
is live. When it lands, content publishes get independent CMS governance;
code, route, and infra changes still travel through the SDLC. Do not move
content into a CMS by rewriting page behavior here.

## Measurement contract

- Every event carries `site: "v3"` (the estate-wide discriminator)
  and `site_id: "v3"` (kept for tenant-specific events). Tenant event
  names use the `v3_` prefix; the shared `content.opened` /
  `external_source.opened` pair is deliberately **un**prefixed so one funnel
  spans every `*.corestory.ai` site.
- Analytics ship **disabled**: the placeholder token, the consent gate, and the
  event allowlist each fail closed. A new event must be declared in
  `ALLOWED_EVENTS` and `ALLOWED_PROPERTIES` in `analytics.js` or it is dropped
  (the console says which list is missing it).
- Engagement (interactions, section reach, inbound links) is a
  first-class win alongside `talk_to_expert` conversion.
- Never send raw entered values or free text — bucket first. Never call
  `identify`. `docs/analytics.md` is the contract; update it in the same
  change as any event change.

## Factory-owned files — do not fork silently

`src/pages/analytics.js`, `src/pages/analytics-config.js`,
`src/pages/analytics-consent.js`, `scripts/generate-og-images.py`,
`scripts/serve-static.sh`, and the `<head>` conventions in every page
come from the factory. The `ALLOWED_EVENTS`/`ALLOWED_PROPERTIES` lists inside
`analytics.js` are the one part you are expected to edit. If one needs to change, prove the change on the
reference tenant or raise it on `CoreStory/microsite-template`; a silent
local fork will be lost to the next factory sync.

## Working rules

- Static source stays browser-openable: no bundler, no framework, no
  bespoke pipeline. Preview with `./scripts/serve-static.sh`.
- Run the README "validate before pushing" check before any push.
- OG cards are generated, never hand-edited: 1200x630 at
  `assets/v3-<page>-og.png` via `scripts/generate-og-images.py`;
  regenerate whenever headline copy changes.
- Additive-first. Never print secret values. A clean rollback is a
  success outcome — do not force through a bad state to make a task look
  done.
