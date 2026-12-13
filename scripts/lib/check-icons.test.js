// The icon subset check (scripts/check-icons.js). Run: node scripts/lib/check-icons.test.js

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { usedIcons, cssIcons, missingIcons } = require('../check-icons');

const asset = p => path.join(__dirname, '..', '..', 'assets', p);
const css = fs.readFileSync(asset('css/style.css'), 'utf8');
const font = fs.readFileSync(asset('fonts/mdi-subset.woff'));

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); console.log(`  ok  ${name}`); pass++; }
  catch (e) { console.error(`  FAIL ${name}\n    ${e.message}`); fail++; }
}

t('finds static, escaped and run-time icon names, not look-alike URLs', () => {
  assert.deepStrictEqual(usedIcons('<i class="mdi mdi-web"></i> {"h":"<i class=\\"mdi mdi-vimeo\\">"} https://mdi-digital.com/'), ['web', 'vimeo']);
  assert.ok(usedIcons('`mdi mdi-${name}`').includes('filter-menu'));
  assert.deepStrictEqual(usedIcons('`mdi mdi-${other}`'), ['${other}']);
});

t('every icon rule in style.css has a glyph in the font', () => {
  assert.ok(cssIcons(css).size > 20);
  assert.deepStrictEqual(missingIcons(cssIcons(css).keys(), css, font), []);
});

t('reports an icon without a rule, and a rule without a glyph', () => {
  const noGlyph = css + '\n.mdi-abacus::before { content: "\\F16E0"; }';
  assert.deepStrictEqual(missingIcons(['web', 'abacus', 'nope', '${other}'], noGlyph, font), ['abacus', 'nope', '${other}']);
});

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
