# V3 design direction — reference styles and generation tooling

Status: working brief, 2026-10-31. Owner: Ray Ploski. Source of truth for brand
remains `~/work/design/brand` (design-system `ds-v1`); this file only records which
external references V3 borrows from and how generated media is produced.

## The brief

V3 has to stand out in a crowded field (AI-for-code, dev tools, code intelligence)
and, over time, show off CoreStory's gallery of large ingested repositories with
animated codebase graphs. The brand book already defines three registers:
**Signal** (black void, oversized type, one gold), **Bold** (forest flood, caps),
**Control Room** (black, raised panels, mono eyebrows, data). V3 should run
Signal for the hero and Control Room for the gallery and proof sections.

## Catalog sweep (styles.refero.design, 2026-10-31)

Reviewed ~45 of the visible catalog entries (trending, popular, newest, plus
targeted searches). The ones that matter for CoreStory, with their style IDs:

| Style | ID | Business fit | What to take |
|---|---|---|---|
| **Linear** | `90ce5883-bb24-4466-93f7-801cd617b0d1` | Dev tools / AI agents / SaaS. The category benchmark. | Near-black surface stack (`#08090a`→`#23252a`), one acid accent rationed to primary actions, hairline borders, product UI as the texture, no bold weights, 12px cards / 6px buttons. |
| **Factory** (factory.ai) | `13d6fc89-eba2-4724-ac37-20f4f2e5efec` | AI software-development agents. Closest business twin in the catalog. | "Terminal war room": one light card on a `#101010` canvas as focal point, Geist Mono caps labels, metric tiles (mono label, 36px value, 40px sparkline), macOS dashboard frames, status pulse dot. |
| **Graphite** (graphite.dev) | `fd36bae9-dbf4-4b0f-a48b-e8c6f92edca3` | Code review / dev infra. | Luminous polygon lattice as the hero graphic, product demo frames (1px `#262626`, faded edges, overlay labels), monochrome conversion buttons, 224px section rhythm. The frame pattern is the repo-gallery card. |
| Dala | `e5f5f8cf-e68d-4ed1-bbf5-6b67569af648` | AI knowledge for the workplace. | The constellation hero: thousands of 1–2px outlined shapes forming a cloud; weight-400 display type, weight-200 body, no cards, no borders. Direct analog for the animated code graph in Signal register. |
| AgentQL | `d5307f56-76de-4d13-9741-f969c42e9aa5` | AI dev tool. | Code snippet block spec, layered rotated IDE panels in the hero. |
| Auros | `21cfe0c1-778d-4613-9f47-a5718eb929b3` | Fintech (poor business fit). | Oversized pale statistics, data orbs, uppercase tracked labels; surface-shift elevation, no shadows. |
| dope.security | `e1f18a7e-5af1-46b3-8f89-bce6c78b80d4` | Enterprise security. | Mono "stamped" section headings (74px, 0.2em tracking), one chromatic voice, frosted nav. |
| Raycast | `3b6a17f0-3bdf-418c-a95e-0b89e5a8b2f8` | Dev tools. | Keyboard-key inset shadow stack, Geist Mono footer meta strip. |
| Resend | `0d914ef0-fa84-4c60-a9aa-cef0b5eb6e5d` | Dev infra. | Pure `#000000` canvas with `#292d30` hairlines, code window component. |
| Grafana Labs | `03e0e30c-4c0f-4879-948a-9b501e530207` | Observability (light theme). | Dark dashboard captures framed in colored cards: the "capture as proof" gallery pattern. |
| Steep | `75fdb89f-ca64-41b3-af36-7a78bd09448e` | Analytics (light, serif). | Floating product artifacts around a headline; stat card with axis-less sienna line. Theme conflicts with dark-first brand. |
| Superhuman | `418b374a-be64-44f0-b17e-1d45308c7e62` | Productivity (light, warm). | Floating translucent UI over photography. Furthest from brand; skip. |
| Wise | `367c0c6e-73a7-441c-a8ff-91d139ac60dc` | Fintech. | Deep forest + lime voltage is the Bold register's nearest cousin (forest flood + gold). |

Also seen and not relevant: Vercel, shadcn/ui, Authkit, Cursor, Nuxt, GitButler,
Modern Treasury, Mercury, Notion, ElevenLabs, Brex, Apple, Perplexity, OpenAI, Figma.

## The three to design against

1. **Linear** for structure and discipline. Surface stack, accent rationing,
   density, hairlines. CoreStory already has this in Control Room; Linear is the
   proof it converts in this category.
2. **Factory** for the product story. Same buyer, same promise (agents doing
   engineering work). Steal the figure/ground move (one light card on black) and
   the metric-tile grammar for proof points, then do it in Gold + Roboto Condensed.
3. **Graphite** for the gallery. The framed capture with overlay labels is the
   "repo plate" V3 needs; the lattice hero is the closest shipped example of a
   network graphic carrying a dev-tool brand.

Dala is the fourth reference, for the hero motif only.

## Where V3 wins

Every strong reference above is near-black + one cool or neutral accent + Inter or
Geist. Nobody in the catalog runs **Gold on Black with condensed caps display
type**. That is the differentiator; do not dilute it toward Inter/violet.

- Hero: Signal register. Black, `headline-large` Roboto Condensed with one gold
  word, one CTA, and the live code graph of a real repo drawing itself in on the
  right. The graph is data, not ambience: it draws, settles, stops (brand motion
  rules forbid looping particles).
- Gallery: Control Room register. A grid of repo plates: 1px `dark-gray` frame,
  mono eyebrow (`REPO · 2.4M LOC · 14 LANGS`), graph thumbnail, one gold stat,
  filter by language/size/domain. Each plate opens a Factory-style light card
  with the Intelligence Model summary.
- Proof: Factory metric tiles with the brand's gold-vs-gray before/after bars.

## Generation tooling (Kie AI)

`scripts/kie.py` is a dependency-free client. Key resolution: `KIE_API_KEY`, then
`.env/kie.txt` (git-ignored), then `~/work/creds/kie.txt`. Move the key to blue
OpenBao when it stops being temporary.

```
scripts/kie.py credits
scripts/kie.py image "prompt" --aspect 16:9 --res 2K [--ref URL] [--out path]
scripts/kie.py video "prompt" --model veo-3-1 --image URL --duration 8 --res 1080p
scripts/kie.py upload local.png        # -> URL for --ref / --image (24h TTL)
scripts/kie.py schema <model>          # exact input fields before using `run`
```

Models verified against the live schema on 2026-10-31:

| Job | Model | Notes |
|---|---|---|
| Hero backplates, textures, OG art | `nano-banana-pro` | 1K/2K/4K, up to 8 reference images for brand consistency |
| Cutouts with transparency | `gpt-image-2-text-to-image` | `background: transparent` at 1K only |
| Short motion plates | `veo-3-1` | 4/6/8s, text or first+last frame, 720p–4k |
| Image-to-motion | `kling-2.6/image-to-video`, `kling/v3-turbo-image-to-video` | 5/10s and 3–15s respectively |

Use Kie for mood, backplates and B-roll. Render the actual code graphs and charts
in code (canvas/SVG or HyperFrames) from real repo data so they stay honest and
brand-exact. Generated files go to `assets/generated/` and are not referenced by
any page until they pass the brand check.
