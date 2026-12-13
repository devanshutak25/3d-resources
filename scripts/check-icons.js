#!/usr/bin/env node
// Post-build check: every Material Design icon used in _site (pages, JS, JSON) must be in the
// self-hosted subset: a .mdi-<name> rule in style.css and its glyph in mdi-subset.woff.
// How to add an icon: see the comment at the top of assets/css/style.css.
// Usage: node scripts/check-icons.js [siteDir=_site]. Exits 1 on a missing icon.

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// Names built at run time. A template that is not listed here fails the check.
const DYNAMIC = {
  '${name}': ['filter', 'filter-outline', 'filter-menu', 'filter-menu-outline'] // filter.js syncToggle
};

function usedIcons(text) {
  return [...text.matchAll(/\bmdi mdi-(\$\{[^}]*\}|[a-z0-9-]*)/g)].flatMap(m => DYNAMIC[m[1]] || [m[1]]);
}

function cssIcons(css) {
  return new Map([...css.matchAll(/\.mdi-([a-z0-9-]+)::before \{ content: "\\([0-9A-F]+)"/g)]
    .map(m => [m[1], parseInt(m[2], 16)]));
}

// Codepoints in a WOFF 1.0 font (zlib tables, format 12 cmap: what pyftsubset writes for MDI).
function woffCodepoints(buf) {
  const out = new Set();
  for (let i = 0; i < buf.readUInt16BE(12); i++) {
    const dir = 44 + i * 20;
    if (buf.toString('latin1', dir, dir + 4) !== 'cmap') continue;
    const [off, packed, size] = [4, 8, 12].map(n => buf.readUInt32BE(dir + n));
    const raw = buf.subarray(off, off + packed);
    const cmap = packed < size ? zlib.inflateSync(raw) : raw;
    const sub = cmap.readUInt32BE(8);
    if (cmap.readUInt16BE(sub) !== 12) throw new Error('mdi-subset.woff: expected a format 12 cmap');
    for (let g = 0; g < cmap.readUInt32BE(sub + 12); g++) {
      const at = sub + 16 + g * 12;
      for (let c = cmap.readUInt32BE(at); c <= cmap.readUInt32BE(at + 4); c++) out.add(c);
    }
  }
  return out;
}

function missingIcons(names, css, font) {
  const rules = cssIcons(css);
  const glyphs = woffCodepoints(font);
  return [...new Set(names)].filter(n => !glyphs.has(rules.get(n)));
}

module.exports = { usedIcons, cssIcons, missingIcons };

if (require.main === module) {
  const root = path.resolve(process.argv[2] || '_site');
  const names = new Set();
  for (const f of fs.readdirSync(root, { recursive: true })) {
    if (/\.(html|js|json)$/.test(f)) usedIcons(fs.readFileSync(path.join(root, f), 'utf8')).forEach(n => names.add(n));
  }
  const missing = missingIcons(names,
    fs.readFileSync(path.join(root, 'assets/css/style.css'), 'utf8'),
    fs.readFileSync(path.join(root, 'assets/fonts/mdi-subset.woff')));
  if (!names.size || missing.length) {
    console.error(names.size ? `Icons missing from the subset: ${missing.map(n => `"${n}"`).join(', ')}` : 'No icons found in the build.');
    process.exit(1);
  }
  console.log(`✓ All ${names.size} icons are in the subset.`);
}
