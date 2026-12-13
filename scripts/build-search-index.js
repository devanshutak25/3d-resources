#!/usr/bin/env node
// Build _site/search-index.json — a serialized MiniSearch index over the
// entries in _site/data.json, enriched with aliases from data/aliases.yml.
//
// Client-side filter.js loads this via MiniSearch.loadJSON() and runs all
// search queries through it (sub-10ms typical, scales past 10k entries).

const fs = require('fs');
const catalog = require('./lib/catalog');
const MiniSearch = require('minisearch');

function squash(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

// Whole words only, with "match-move" and "match move" treated alike.
function words(s) {
  return ` ${String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
}

// Words people type for a licence or resource type. "Free" covers every no-cost
// licence, so "free textures" also finds Open Source and Free NC entries.
const LICENSE_WORDS = {
  'Open Source': 'free open source',
  'Free': 'free',
  'Free NC': 'free non commercial',
  'Paid': 'paid'
};
const TYPE_WORDS = {
  'asset-source': 'asset',
  'plugin': 'plugin addon',
  'tutorial': 'tutorial course'
};

function facetWords(e) {
  const type = e.entry_type || '';
  return `${LICENSE_WORDS[e.license] || ''} ${TYPE_WORDS[type] || type}`.trim();
}

function buildAliasIndex(aliases) {
  const byCanon = new Map();
  for (const [alias, canon] of Object.entries(aliases || {})) {
    const k = words(canon);
    if (!byCanon.has(k)) byCanon.set(k, []);
    byCanon.get(k).push(String(alias).toLowerCase());
  }
  return byCanon;
}

function aliasesForEntry(e, byCanon) {
  const tags = e.tags || {};
  const hay = words([
    e.name || '',
    ...(tags.tech || []),
    ...(tags.skill || []),
    ...(tags.workflow || []),
    e.subsection || ''
  ].join(' '));
  // A mere respelling ("vray" for "v-ray") also counts when only the description has it.
  const anywhere = hay + words(e.description);
  const out = new Set();
  for (const [canon, list] of byCanon) {
    for (const a of list) {
      if ((squash(a) === squash(canon) ? anywhere : hay).includes(canon)) out.add(a);
    }
  }
  return [...out];
}

function main() {
  const dataPath = process.argv[2];
  const outPath = process.argv[3];
  if (!dataPath || !outPath) {
    console.error('Usage: node build-search-index.js <data.json> <out.json>');
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  const aliases = catalog.loadAliases();
  if (!Object.keys(aliases).length) console.warn('No aliases in data/aliases.yml; building index without aliases.');
  const byCanon = buildAliasIndex(aliases);

  // Dedupe by URL: dual_listed_in produces N data rows for one logical entry,
  // all sharing the same URL. We index once per URL so the client can match
  // search results back to rendered DOM rows via item.urlKey.
  function normUrl(u) {
    try {
      const url = new URL(u);
      url.hash = '';
      let s = url.toString();
      if (s.endsWith('/') && url.pathname !== '/') s = s.slice(0, -1);
      return s;
    } catch (_) { return u; }
  }
  const seen = new Set();
  const docs = [];
  for (const e of data.entries) {
    const id = normUrl(e.url);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const tags = e.tags || {};
    const allTags = [
      ...(tags.platform || []),
      ...(tags.workflow || []),
      ...(tags.output || []),
      ...(tags.tech || []),
      ...(tags.skill || [])
    ];
    docs.push({
      id,
      // Aliases of the product itself ("c4d" for Cinema 4D), so filter.js can put it first.
      aka: byCanon.get(words(e.name).replace(/ \d+ $/, ' '))?.map(squash),
      name: e.name || '',
      nameSquashed: squash(e.name),
      aliases: aliasesForEntry(e, byCanon).join(' '),
      // "match-move" is indexed as "match move"; the squashed copy answers "matchmove".
      tags: allTags.concat(allTags.filter(t => t.includes('-')).map(squash)).join(' '),
      subsection: (e.subsection || '').replace(/-/g, ' '),
      facets: facetWords(e),
      description: e.description || ''
    });
  }

  // `fields` must match SEARCH_FIELDS in filter.js. Query options (boost, fuzzy)
  // are not part of the serialized index, so they live only in filter.js.
  // Stick to the default tokenizer so no functions need to cross the wire.
  const ms = new MiniSearch({
    fields: ['name', 'nameSquashed', 'aliases', 'tags', 'subsection', 'facets', 'description'],
    storeFields: ['id', 'aka']
  });
  ms.addAll(docs);

  fs.writeFileSync(outPath, JSON.stringify(ms));
  const bytes = fs.statSync(outPath).size;
  console.log(`Wrote search index (${docs.length} docs, ${(bytes / 1024).toFixed(1)} KB) → ${outPath}`);
}

main();
