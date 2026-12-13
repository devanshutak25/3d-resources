# Contributing

Thanks for helping keep this list sharp.

**Source of truth lives in `data/`.** The README, the section files in `catalog/` and the [live site](https://3d.devanshutak.xyz) are generated from it by `scripts/render.js` and the build scripts. Do not edit `README.md` or `catalog/`: they are re-rendered automatically after every merge to `main`, so manual changes are overwritten.

## Two paths to contribute

### 1. Open a PR against `data/` (preferred)

Entries live in **chunk files**, one folder per subsection:

```
data/<NN-section>/<subsection>/<NN>-<subsection>.yml    # e.g. data/01-assets/hdris/01-hdris.yml
```

Each chunk holds at most 50 entries under an `entries:` list. Add your entry to the **last** chunk of the right subsection; if it already has 50, create the next file (`02-...yml`). The section files (`data/NN-<section>.yml`) list subsections with their titles and descriptions; they never hold entries.

```yaml
entries:
  - name: Tool Name
    url: https://example.com/
    added_at: '2026-10-05T00:00:00Z'   # actual UTC time you added it
    description: One sentence on what it is and what it does.
    license: Free                       # Open Source | Free | Free NC | Freemium | Paid | Mixed
    entry_type: software                # see the list below
    pricing: Free, Pro $10/mo           # optional, paid or freemium tools
    tags:
      workflow: [modeling, texturing]
      platform: [win, mac, linux]
      output: [games]
      tech: [pbr]
    readme_tags: [Key Feature, Attribute]   # at most 2
    best_for: Short use-case phrase         # optional
```

**Entry types:** `software` · `asset-source` · `marketplace` · `tool` · `plugin` · `tutorial` · `channel` · `community` · `reference` · `inspiration` · `service` · `book` · `hardware` · `paper`.

`license`, `entry_type` and the `workflow` / `output` / `platform` / `skill` tags are closed lists: use only values from [`schema/vocab.yml`](schema/vocab.yml). `tech` tags are free-form, but reuse existing values where possible. URLs must start with `http://` or `https://`.

`added_at` is required for feed ordering. Set it when adding an entry and keep it unchanged when editing, moving or updating the URL.

**Writing style:** one plain sentence saying what the resource is and does. No em-dashes, no hype words (comprehensive, robust, powerful, seamless, cutting-edge, ...), no trailing "and more".

CI validates the schema, vocabulary and duplicates and builds the whole site on your PR. First-time contributors' runs wait for maintainer approval.

### 2. Open an issue (if editing YAML is a barrier)

Use the [Suggest a resource](https://github.com/devanshutak25/3d-resources/issues/new?template=suggest-resource.yml) form, or just tell us:
- Resource name + URL
- One-line description
- Best-guess category
- License tier (free / freemium / paid)

A maintainer will add it to the right place.

Or reach out via [email](mailto:3dresources@devanshutak.xyz) / [Instagram](https://www.instagram.com/devanshutak25/).

## Adding a studio

Studios have their own directory at [/studios/](https://3d.devanshutak.xyz/studios/), separate from catalog entries. Append to the last file in `data/studios/` (50 per file, start `NN+1-studios.yml` when full). Schema: `schema/studio.schema.json`.

```yaml
- name: Framestore
  url: https://www.framestore.com/
  description: VFX and animation house for feature film, episodic, advertising and immersive work.
  hq: { city: London, country: United Kingdom }
  offices: [{ city: Montreal, country: Canada }]   # optional
  disciplines: [vfx, 3d-animation, xr]             # closed list, see schema
  markets: [film, episodic, advertising]           # optional: film, episodic, advertising, music-video, games, brand, real-estate, medical-science
  size: large                                      # optional, LinkedIn company size: boutique 1-10, small 11-50, mid 51-200, large 201+
  founded: 1986                                    # optional
  careers: https://www.framestore.com/careers      # optional
  notable: [Gravity, Paddington 2]                 # optional, max 4
  social: { instagram: https://www.instagram.com/framestore/ }   # optional
  added_at: '2026-10-31T00:00:00.000Z'
```

Add active studios only. When a listed studio closes, keep the row and add `closed: 2026` (the year it closed) with a source in `notes`. An announced closure counts only once it has happened. Country names come from the list in `scripts/lib/studios.js` (add one there if needed). Or use the [Suggest a studio](https://github.com/devanshutak25/3d-resources/issues/new?template=suggest-studio.yml) form.

### Game studios

Game developers go to [/game-studios/](https://3d.devanshutak.xyz/game-studios/) instead: append to the last file in `data/game-studios/` (`NN-game-studios.yml`, 50 per file). Schema: `schema/game-studio.schema.json`. Same fields as above, minus `disciplines` and `markets`, plus:

```yaml
  segments: [aaa]                    # 1-3 of: aaa, aa, indie, mobile, co-dev, vr, ugc, kids-edu, simulation
  platforms: [console, pc]           # optional: pc, console, mobile, vr, web
  parent: Sony Interactive Entertainment   # optional owner
  notable: [Marvel's Spider-Man 2]   # optional, shipped games, max 4
```

Studios that mainly make art, animation or cinematics for games (Virtuos, Room 8) stay in `/studios/` with the `outsourcing` or `cinematics` discipline and the `games` market. A URL may be in only one directory.

## Quality bar

- Genuinely useful to a 3D artist, animator, VFX professional or game dev.
- Paid resources welcome if clearly marked (`license: Paid` + `pricing`).
- Prefer actively maintained resources.
- New tools need a track record before they are listed. This covers all new tools, not only paid or AI ones. Independent reviews, user ratings or published work made with the tool all count. If yours has just launched, please submit it once it has some.
- No affiliate links.
- One resource per PR if possible. If you made the resource, say so in the PR.
- Search existing entries first to avoid duplicates. To show one entry in several subsections, keep it in one place and add `dual_listed_in: [section-slug/subsection-slug]`.

## Reporting broken or outdated entries

- **Broken link:** the monthly link checker updates link-health fields and opens an issue for review. It never deprecates an entry on its own. You can also [report one](https://github.com/devanshutak25/3d-resources/issues/new?template=report-broken-link.yml).
- **Wrong pricing / license / description:** PR an edit, or open an issue.
- **Resource has moved:** PR to update `url`.

## Local dev

Requires Node.js 20+.

```bash
npm ci                            # install pinned dependencies
npm run validate                  # schema + vocab + duplicate check
npm test                          # unit + regression tests
npm run build                     # full site in _site/, ends with an internal link check
npm run render                    # README.md + catalog/ (optional: a bot does this on main)
node scripts/check-links.js       # external link check (slow; writes link status into data/)
```
