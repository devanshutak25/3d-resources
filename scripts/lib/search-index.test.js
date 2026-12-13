// Search quality checks: the real index builder and the browser's runSearch() over a small catalog.
// Run directly: node scripts/lib/search-index.test.js
const assert = require('assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');
const MiniSearch = require('minisearch');
const root = path.resolve(__dirname, '../..');

const entry = (name, license, entry_type, tags = {}, description = '') => ({
  name, license, entry_type, description, url: 'https://example.test/' + encodeURIComponent(name), tags
});
const entries = [
  entry('Cinema 4D Scripts', 'Free', 'plugin', {}, 'Cinema 4D scripts for Cinema 4D.'),
  entry('Cinema 4D', 'Paid', 'software', {}, 'DCC.'),
  entry('Unreal Engine Python', 'Free', 'reference'),
  entry('Unreal Engine 5', 'Free', 'software', {}, 'A long description of a real-time engine for games and film.'),
  entry('Gut', 'Open Source', 'tool', {}, 'Unit tests for a game engine.'),
  entry('Film Looks', 'Paid', 'asset-source', {}, 'Color LUT pack.'),
  entry('Sky Pack', 'Open Source', 'asset-source', {}, 'HDRI skies for Blender.'),
  entry('Tracker', 'Paid', 'software', { workflow: ['match-move', 'roto'] }),
  entry('Lit Viewer', 'Paid', 'software', { workflow: ['look-dev'] }),
  entry('Flow Maps', null, 'tutorial', { tech: ['houdini'] }),
  entry('Unity', 'Freemium', 'software'),
  entry('Film Community', null, 'community'),
  entry('Tiny Farm - Asset Pack', 'Free', 'asset-source'),
  entry('Paint Box', 'Open Source', 'software', {}, 'An alternative to Photoshop.'),
  entry('Photoshop', 'Paid', 'software'),
  entry('Chaos', 'Paid', 'software', {}, 'Reads V-Ray scenes.')
];

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'search-index-'));
const dataFile = path.join(dir, 'data.json'), indexFile = path.join(dir, 'index.json');
let json;
try {
  fs.writeFileSync(dataFile, JSON.stringify({ entries }));
  const r = spawnSync(process.execPath, [path.join(root, 'scripts/build-search-index.js'), dataFile, indexFile], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  json = fs.readFileSync(indexFile, 'utf8');
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}

const src = fs.readFileSync(path.join(root, 'assets/js/filter.js'), 'utf8').replace(/\}\)\(\);\s*$/,
  'globalThis.probe={runSearch,shorterQueries,normalizeUrl,SEARCH_FIELDS,SEARCH_OPTS,itemIndex,setEngine(x){miniSearch=x}};})();');
const ctx = { URL, console, document: { readyState: 'loading', addEventListener() {}, getElementById() { return null; } } };
vm.runInNewContext(src, ctx);
const { probe } = ctx;
probe.itemIndex.push(...entries.map(e => ({ entry: e, urlKey: probe.normalizeUrl(e.url) })));
const fields = [...probe.SEARCH_FIELDS];
probe.setEngine(MiniSearch.loadJSON(json, { fields, storeFields: ['id', 'aka'], searchOptions: probe.SEARCH_OPTS }));

const nameOf = new Map(probe.itemIndex.map(i => [i.urlKey, i.entry.name]));
const search = q => [...probe.runSearch(q)].sort((a, b) => b[1] - a[1]).map(([id]) => nameOf.get(id));

let passed = 0, failed = 0;
function t(name, fn) {
  try { fn(); console.log('ok ' + name); passed++; }
  catch (e) { console.error('FAIL ' + name + ': ' + e.message); failed++; }
}

t('browser and build index the same fields', () => {
  assert.deepEqual(Object.keys(JSON.parse(json).fieldIds), fields);
});
t('short terms match no near words', () => {
  assert.deepEqual(search('lut'), ['Film Looks']);
  assert.deepEqual(search('luts'), ['Film Looks']);
});
t('longer terms keep typo tolerance', () => assert.equal(search('photshop')[0], 'Photoshop'));
t('the product is first for its name, without its version, and for its alias', () => {
  for (const q of ['cinema 4d', 'c4d']) assert.equal(search(q)[0], 'Cinema 4D', q);
  for (const q of ['unreal engine 5', 'unreal engine', 'ue5']) assert.equal(search(q)[0], 'Unreal Engine 5', q);
});
t('filler words and licence words do not empty a query', () => {
  assert.deepEqual(search('where to find free hdri for blender'), ['Sky Pack']);
  assert.deepEqual(search('photoshop alternative'), ['Paint Box', 'Photoshop']);
  assert.deepEqual(search('houdini tutorials'), ['Flow Maps']);
});
t('punctuation between words is ignored', () => assert.equal(search('tiny farm - asset pack')[0], 'Tiny Farm - Asset Pack'));
t('trade spellings reach the tag', () => {
  for (const q of ['matchmove', 'matchmoving', 'match move', 'rotoscoping']) assert.deepEqual(search(q), ['Tracker'], q);
  assert.deepEqual(search('lookdev'), ['Lit Viewer']);
  assert.deepEqual(search('vray'), ['Chaos']);
});
t('aliases match whole words only', () => assert.deepEqual(search('unity3d'), ['Unity']));
t('a dead end offers shorter queries that work', () => {
  assert.deepEqual(search('hdri skies zzzz'), []);
  assert.deepEqual([...probe.shorterQueries('hdri skies zzzz')].map(x => ({ ...x })), [{ q: 'hdri skies', count: 1 }]);
  assert.deepEqual([...probe.shorterQueries('zzzz')], []);
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
