# Development loop (stub pending ship-math#14)

CoreStory V3 stays plain static HTML on purpose: opening the page files directly in a browser is a supported zero-tool preview. That keeps the tenant usable while the factory delivery pipeline and Payload content plane are still being proven on the reference tenant.

## Today: local / solo loop

```bash
cd /path/to/v3
open src/pages/index.html
# or use a local HTTP origin for browser behavior that needs one:
./scripts/serve-static.sh 4173
# http://127.0.0.1:4173/index.html
```

Make the change, test both direct-file and HTTP-server paths, and run the static checks documented in the README before pushing. The source directory is intentionally deployable without a build step; a later factory build may copy it to `dist/`, but must preserve this preview path.

## Target loop: lime-1 (not implemented here)

The canonical team loop is WebStorm Remote Development / SSH to `lime-1`, with the same local server command above running on the workstation. Boundary is the identity-tied admission layer. ship-math#14 owns provisioning, Boundary roles, WebStorm configuration, and the shared hot-reload host. This repo deliberately contains no lime credentials, hostnames, or deployment automation.

Until ship-math#14 lands, this is a documented stub — not a claim that team lime access or hot reload exists.

## Brand integration

Follow [ds-v1 sync and validation rules](brand.md). Fonts and the component
runtime are local; no package install or bundler is required for the site.
For OG generation only, install Pillow in a Python environment. The generator
uses the checked-in canonical fonts and logo, so it has no system-font fallback.
