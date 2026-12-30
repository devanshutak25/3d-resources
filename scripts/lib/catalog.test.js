// Smoke test for catalog. Run: node scripts/lib/catalog.test.js
// Read-only against real data/ + isolated write tests in a tmp dir.

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const Module = require('module');
const yaml = require('js-yaml');
const catalog = require('./catalog');

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); console.log(`  ok  ${name}`); pass++; }
  catch (e) { console.error(`  FAIL ${name}\n    ${e.message}`); fail++; }
}

t('public totals include deprecated rows and count cross-listings once', () => {
  const rows = [...catalog.iterEntries()];
  assert.deepStrictEqual(catalog.catalogCounts(), {
    total: rows.length,
    deprecated: rows.filter(({ entry }) => entry.deprecated).length
  });
  assert.strictEqual(catalog.publicCountLabel(), rows.length.toLocaleString('en-US'));
});

t('loadSections returns array', () => {
  const s = catalog.loadSections();
  assert(Array.isArray(s.sections) && s.sections.length > 0);
});

t('every featured name in sections.yml is the exact name of a live entry', () => {
  for (const meta of catalog.loadSections().sections) {
    const found = catalog.featuredEntries(meta).map(e => e.name.toLowerCase());
    assert.deepStrictEqual(found, (meta.featured || []).map(n => n.toLowerCase()), meta.slug);
  }
});

t('loadSection by file and by slug agree', () => {
  const meta = catalog.loadSections().sections[0];
  const byFile = catalog.loadSection(meta.file);
  const bySlug = catalog.loadSection(meta.slug);
  assert.strictEqual(byFile.slug, bySlug.slug);
});

t('listChunks yields shape {id, sectionFile, sectionSlug, subSlug, filename}', () => {
  const first = catalog.listChunks().next().value;
  assert(first && first.id && first.sectionFile && first.subSlug && first.filename);
  assert.match(first.id, /^[^/]+\/[^/]+\/[^/]+$/);
});

t('loadChunk roundtrips with listChunks id', () => {
  const ref = catalog.listChunks().next().value;
  const chunk = catalog.loadChunk(ref.id);
  assert.strictEqual(chunk.id, ref.id);
  assert(Array.isArray(chunk.entries));
  assert(chunk._path && fs.existsSync(chunk._path));
});

t('iterEntries count > 0 and yields entry shape', () => {
  let n = 0;
  for (const { entry, sectionFile, subSlug } of catalog.iterEntries()) {
    assert(entry.name && entry.url);
    assert(sectionFile.endsWith('.yml'));
    assert(typeof subSlug === 'string');
    n++;
    if (n > 5) break;
  }
  assert(n > 0);
});

// catalog.js bound to a throwaway data/ dir: its DATA_DIR comes from __dirname, i.e. the module filename.
function withFixture(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'catalog-test-'));
  try {
    const m = new Module(path.join(tmp, 'scripts', 'lib', 'catalog.js'));
    m.filename = m.id;
    m.paths = module.paths;
    m._compile(fs.readFileSync(path.join(__dirname, 'catalog.js'), 'utf8'), m.id);
    const write = (rel, doc) => {
      const p = path.join(tmp, 'data', rel);
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, yaml.dump(doc));
    };
    const read = rel => yaml.load(fs.readFileSync(path.join(tmp, 'data', rel), 'utf8'));
    write('sections.yml', { sections: [{ slug: 'test', file: '01-test.yml' }] });
    write('01-test.yml', { slug: 'test', subsections: [{ slug: 'sub-x', chunks: 2 }] });
    write('01-test/sub-x/01-sub-x.yml', { entries: rows(1) });
    write('01-test/sub-x/03-sub-x.yml', { entries: rows(catalog.CHUNK_CAP) });
    fn(m.exports, write, read);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
const rows = n => Array.from({ length: n }, (_, i) => ({ name: `e${i}`, url: `https://x.test/${i}` }));

t('appendEntry and appendStudio roll over past a numbering gap without overwriting a full file', () => {
  withFixture((cat, write, read) => {
    assert.strictEqual(cat.appendEntry('test', 'sub-x', rows(1)[0]).filename, '04-sub-x.yml');
    assert.strictEqual(read('01-test/sub-x/03-sub-x.yml').entries.length, cat.CHUNK_CAP);
    assert.strictEqual(cat.appendEntry('test', 'sub-x', rows(1)[0]).entries.length, 2);

    write('studios/02-studios.yml', { studios: rows(cat.CHUNK_CAP) });
    assert.strictEqual(cat.appendStudio(rows(1)[0]), '03-studios.yml');
    assert.strictEqual(read('studios/02-studios.yml').studios.length, cat.CHUNK_CAP);
  });
});

t('layoutErrors reports every file or folder the iterators would skip', () => {
  withFixture((cat, write) => {
    assert.deepStrictEqual([...cat.layoutErrors()], []);
    write('01-test/undeclared/01-undeclared.yml', { entries: rows(1) });
    write('01-test/sub-x/04-sub-x.yaml', { entries: rows(1) });
    write('01-test/sub-x/05-sub-x.yml', { entry: rows(1) });
    write('01-test/sub-x/06-sub-x.yml', { entries: rows(cat.CHUNK_CAP + 1) });
    write('02-extra.yml', { slug: 'extra' });
    write('studios/studios.yml', { studios: rows(1) });
    const errors = cat.layoutErrors().join('\n');
    for (const want of ['01-test/undeclared: never read', '04-sub-x.yaml: never read', '05-sub-x.yml: must hold one "entries:"',
      '06-sub-x.yml: 51 entries', '02-extra.yml: never read', 'studios/studios.yml: never read']) {
      assert(errors.includes(want), `missing "${want}" in:\n${errors}`);
    }
    assert.strictEqual(errors.split('\n').length, 6);
  });
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
