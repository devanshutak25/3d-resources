// Link check for the generated GitHub markdown (README.md + catalog/*.md).
// render.js runs it before writing, so a broken link is never committed by the bots.

const fs = require('fs');
const path = require('path');
const { decodeEntities } = require('./heading-id');

const ROOT = path.join(__dirname, '..', '..');

// Anchors GitHub gives a file: every heading, markdown or raw HTML, slugged; a repeat gets -1, -2.
function githubAnchors(md) {
  const anchors = new Set();
  const repeats = new Map();
  for (const m of md.matchAll(/^#{1,6} (.+)$|<h([1-6])\b[^>]*>(.*?)<\/h\2>/gm)) {
    const slug = decodeEntities((m[1] || m[3]).replace(/<[^>]+>|\]\([^)]*\)/g, ''))
      .toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-');
    const n = repeats.get(slug) || 0;
    repeats.set(slug, n + 1);
    anchors.add(n ? `${slug}-${n}` : slug);
  }
  return anchors;
}

// files: Map of repo-relative path → markdown. Returns "file -> link" for every relative
// link whose file or anchor does not exist. Other repo files are looked up on disk,
// except in catalog/: a file there that is not in the map is stale.
function brokenMdLinks(files) {
  const anchors = new Map([...files].map(([file, md]) => [file, githubAnchors(md)]));
  const broken = [];
  for (const [file, md] of files) {
    for (const m of md.matchAll(/\]\(([^)\s]+)\)|href="([^"]+)"/g)) {
      const href = m[1] || m[2];
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) continue; // external
      const [rel, anchor] = href.split('#');
      const target = rel ? path.posix.join(path.posix.dirname(file), rel) : file;
      const ok = files.has(target)
        ? !anchor || anchors.get(target).has(anchor)
        : !anchor && !target.startsWith('catalog/') && fs.existsSync(path.join(ROOT, target));
      if (!ok) broken.push(`${file} -> ${href}`);
    }
  }
  return broken;
}

module.exports = { githubAnchors, brokenMdLinks };
