#!/bin/bash
# Build: data/*.yml → _site/index.html + _site/data.json
# Hybrid (c): data/ is source of truth. This build writes only _site/; README.md and
# catalog/ are written by scripts/render.js (npm run render; render-readme.yml on main).

set -e

npm ci

# Stop before anything is rendered or deployed if data/ is invalid.
node scripts/validate.js

# Start from an empty _site/ so pages for removed sections, subsections or tags
# never linger in a local build or deploy.
rm -rf _site

# Step 2: build index.html (single-page catalog with all entries, rendered by render.js in process)
node scripts/build-html.js

# Step 2b: generate per-section OG PNGs (1200×630) used by section pages
# and shared-link unfurls (Twitter, Reddit, Discord, Slack).
node scripts/build-og-images.js

# Step 2c: emit per-section + per-subsection HTML pages at /sections/<slug>/ and
# /sections/<slug>/<sub>/ for SEO. Independently indexable; thin subsections are
# marked noindex. sitemap.xml is built last (build-sitemap.js).
node scripts/build-section-pages.js

# Step 4: export entries as JSON index for client-side filter UI
node scripts/export-data.js _site/data.json

# Step 4b: emit per-tag index pages at /tags/<group>/<value>/ (long-tail SEO).
# Reads data.json; thin tags (<3 entries) are noindex.
node scripts/build-tag-pages.js _site/data.json _site/tags

# Step 4c: emit the studio directories at /studios/ + /game-studios/ (data/studios/, data/game-studios/, own schemas).
node scripts/build-studios-page.js

# Step 4d: emit /privacy/ and the Cloudflare Pages response headers.
node scripts/build-privacy-page.js
cp _headers _site/_headers

# Step 5: vendor MiniSearch UMD + build serialized search index
mkdir -p _site/assets/js/vendor
cp node_modules/minisearch/dist/umd/index.js _site/assets/js/vendor/minisearch.js
node scripts/build-search-index.js _site/data.json _site/search-index.json

# Step 6: build graph.json + place graph.html for the WebGL graph view
node scripts/build-graph.js _site/graph.json
cp assets/graph.html _site/graph.html

# Step 7: emit llms.txt + llms-full.txt for AI/LLM crawlers (ChatGPT, Perplexity, Claude).
# Spec: https://llmstxt.org
node scripts/build-llms-txt.js

# Step 8: emit Atom feed of the 50 most recently added entries.
node scripts/build-feed.js

# Step 9: build sitemap.xml LAST — enumerates root + section + indexable
# subsection (+ tag) pages that exist on disk by this point.
node scripts/build-sitemap.js

# Step 9b: add ?v=<content hash> to script and stylesheet URLs in every page.
node scripts/version-assets.js _site

# Step 10: fail the build if any internal link or in-page anchor is broken.
node scripts/check-built-links.js _site

# Step 11: fail the build if a used icon is missing from the self-hosted icon font.
node scripts/check-icons.js _site
