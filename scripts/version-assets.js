#!/usr/bin/env node
// Stamp every /assets/*.css and *.js URL in the built pages with a hash of the file (?v=...).
// CDN and browsers cache assets for hours but always refetch HTML, so without it a new page runs an old script.
// Usage: node scripts/version-assets.js [siteDir=_site]. Run after the last page is written.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(process.argv[2] || '_site');
const hashes = new Map();
// A page that names a missing file throws here and stops the build.
function version(url) {
  if (!hashes.has(url)) hashes.set(url, crypto.createHash('sha256').update(fs.readFileSync(path.join(root, url))).digest('hex').slice(0, 10));
  return hashes.get(url);
}

let pages = 0;
for (const f of fs.readdirSync(root, { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  const p = path.join(root, f);
  const html = fs.readFileSync(p, 'utf8');
  fs.writeFileSync(p, html.replace(/((?:href|src)="(\/assets\/[^"?]+\.(?:css|js)))"/g, (m, attr, url) => `${attr}?v=${version(url)}"`));
  pages++;
}
console.log(`Versioned ${hashes.size} assets in ${pages} pages`);
