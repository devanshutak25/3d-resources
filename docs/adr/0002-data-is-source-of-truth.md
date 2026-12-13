# ADR-0002 — `data/` is source of truth; `README.md`, `catalog/` and `_site/` are derived

**Status:** accepted
**Date:** 2026-04-30 (amended 2026-12-13: README split into an index + `catalog/`)

## Context

`build.sh` already comments this rule: "Hybrid (c): data/ is source of truth; README.md is derived." The intent has nevertheless been violated repeatedly by one-shot cleanup scripts that mutated `README.md` directly or treated it as authoritative. Those violations forced after-the-fact reconciliation passes (see `scripts/cleanup-*.js`, `restore-entries.js`). Promote the rule from a comment to an ADR so future contributors and Pass subagents can't quietly break it.

## Decision

`data/` (Section files + Chunk files, governed by ADR-0001) is the only writable source of catalog content. Everything else is generated:

- `README.md` (index) and `catalog/NN-<section-slug>.md` (one file per Section) are generated from `data/` by `scripts/render.js`. One file is too long: GitHub cuts a front-page README off at 512,000 bytes.
- `_site/index.html` is generated from `data/` by `scripts/build-html.js`, which takes the whole catalog as one document from `render.js` in process. A site build writes no tracked file.
- `_site/data.json` is generated from `data/` by `scripts/export-data.js`.

Rules:

- **Never** edit `README.md` or `catalog/` by hand or by script. Any change starts in `data/`; `render-readme.yml` re-renders both on `main` (`npm run render` locally).
- `render.js` empties `catalog/` on every run. Keep nothing else there.
- **Never** parse `README.md` or `catalog/` to recover catalog state. The catalog lives in `data/`; if a script needs Entries, it goes through `scripts/lib/catalog.js`.
- `_site/` is fully disposable. `build.sh` regenerates it. Do not commit hand edits.
- Ingest pipelines (`ingest-*.js`, `mine-awesome.js`, etc.) write to `data/` via the Catalog interface, never to `README.md` or `catalog/`.

## Consequences

- A failing render or build is always a `data/` or script bug, never a `README.md` or `catalog/` content bug.
- Cleanup migrations of the kind archived under `scripts/_archive/` should not recur. Future fixes target `data/`.
- Pass subagents are explicitly forbidden from touching `README.md`, `catalog/` or `_site/`. Their write surface is Chunk files only.
- CI may verify the rule by re-running `scripts/render.js` and asserting `README.md` and `catalog/` are byte-stable.

## Related

- ADR-0001 — `data/` directory layout is public interface.
- `build.sh` — the canonical build pipeline.
- `CONTEXT.md` — data flow diagram.
