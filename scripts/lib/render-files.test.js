// README.md + catalog/*.md as GitHub shows them. Run: node scripts/lib/render-files.test.js

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { renderFiles, writeFiles, githubAnchor } = require('../render');
const { githubAnchors, brokenMdLinks } = require('./check-md-links');
const catalog = require('./catalog');

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); console.log(`  ok  ${name}`); pass++; }
  catch (e) { console.error(`  FAIL ${name}\n    ${e.message}`); fail++; }
}

const files = renderFiles();
const { sections } = catalog.loadSections();

t('every relative link and anchor resolves', () => {
  assert.deepStrictEqual(brokenMdLinks(files), []);
});

t('the link check reports a missing file, a missing anchor and a stale catalog file', () => {
  const bad = new Map([
    ['README.md', '# A\n[ok](catalog/x.md#b--c-1) [1](catalog/gone.md) [2](catalog/x.md#nope) <a href="#zz">3</a> [web](https://x.test/#y)'],
    ['catalog/x.md', '## B &amp; C\n<h3 id="m">B &amp; C</h3>\n[up](../README.md#a) [dir](../data/) [4](../nofile.md)']
  ]);
  assert.deepStrictEqual(brokenMdLinks(bad), [
    'README.md -> catalog/gone.md', 'README.md -> catalog/x.md#nope', 'README.md -> #zz', 'catalog/x.md -> ../nofile.md'
  ]);
});

t('README.md keeps an anchor for every section', () => {
  const anchors = githubAnchors(files.get('README.md'));
  for (const s of sections) assert.ok(anchors.has(githubAnchor(s.title)), s.title);
});

// GitHub gives the plain anchor to the first of two equal headings. Mirror copies (raw <h3>)
// come last, so subsection links stay right as long as the markdown headings are unique.
t('no file repeats a markdown heading', () => {
  for (const [file, md] of files) {
    const headings = md.match(/^#{1,6} .+$/gm).map(h => githubAnchor(h.replace(/^#+ /, '')));
    assert.strictEqual(new Set(headings).size, headings.length, file);
  }
});

t('every file is under the 512,000 bytes GitHub shows', () => {
  for (const [file, md] of files) assert.ok(Buffer.byteLength(md) < 512000, `${file}: ${Buffer.byteLength(md)} bytes`);
});

t('writeFiles removes the file of a renamed section', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'render-files-'));
  try {
    fs.mkdirSync(path.join(root, 'catalog'));
    fs.writeFileSync(path.join(root, 'catalog', '99-old-name.md'), 'old');
    writeFiles(root);
    assert.strictEqual(fs.readdirSync(path.join(root, 'catalog')).length, sections.length);
    assert.ok(!fs.existsSync(path.join(root, 'catalog', '99-old-name.md')));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
