// Studios directory checks. Run: node scripts/lib/studios.test.js

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const studios = require('./studios');
const catalog = require('./catalog');
const { record, itemListLd } = require('../build-studios-page');

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); console.log(`  ok  ${name}`); pass++; }
  catch (e) { console.error(`  FAIL ${name}\n    ${e.message}`); fail++; }
}

const schema = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'schema', 'studio.schema.json'), 'utf8'));

t('every schema discipline has a label and vice versa', () => {
  assert.deepStrictEqual([...schema.properties.disciplines.items.enum].sort(), Object.keys(studios.DISCIPLINES).sort());
});

t('every size has a label', () => {
  assert.deepStrictEqual([...schema.properties.size.enum].sort(), Object.keys(studios.SIZES).sort());
});

t('every market has a label and vice versa', () => {
  assert.deepStrictEqual([...schema.properties.markets.items.enum].sort(), Object.keys(studios.MARKETS).sort());
});

const gameSchema = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'schema', 'game-studio.schema.json'), 'utf8'));

t('game studios: every segment and platform has a label and vice versa', () => {
  assert.deepStrictEqual([...gameSchema.properties.segments.items.enum].sort(), Object.keys(studios.SEGMENTS).sort());
  assert.deepStrictEqual([...gameSchema.properties.platforms.items.enum].sort(), Object.keys(studios.PLATFORMS).sort());
  assert.deepStrictEqual([...gameSchema.properties.size.enum].sort(), Object.keys(studios.SIZES).sort());
});

t('segment keys never collide with discipline keys (they share .d-* pill colors)', () => {
  for (const k of Object.keys(studios.SEGMENTS)) assert(!studios.DISCIPLINES[k], k);
});

t('real game studio data gives unique card ids', () => {
  const ids = studios.studioSlugs(catalog.loadStudios('game-studios'));
  assert.strictEqual(new Set(ids).size, ids.length);
});

t('decadeOf buckets founding years', () => {
  assert.strictEqual(studios.decadeOf(undefined), '');
  assert.strictEqual(studios.decadeOf(1972), 'pre-1980');
  assert.strictEqual(studios.decadeOf(1980), '1980s');
  assert.strictEqual(studios.decadeOf(2019), '2010s');
});

t('every country maps to a known region', () => {
  for (const [c, r] of Object.entries(studios.COUNTRY_REGION)) assert(studios.REGIONS[r], `${c} -> ${r}`);
});

t('studioSlugs are unique and suffix collisions', () => {
  const ids = studios.studioSlugs([{ name: 'Storm' }, { name: 'Storm' }, { name: 'A+C Studios' }, { name: 'Trollbäck+Company' }]);
  assert.deepStrictEqual(ids.slice(0, 2), ['s-storm', 's-storm-2']);
  assert.strictEqual(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^s-[a-z0-9-]+$/);
});

t('real studio data gives unique card ids', () => {
  const list = catalog.loadStudios();
  const ids = studios.studioSlugs(list);
  assert.strictEqual(new Set(ids).size, ids.length);
});

t('placeLabel handles missing city', () => {
  assert.strictEqual(studios.placeLabel({ country: 'Turkey' }), 'Turkey');
  assert.strictEqual(studios.placeLabel({ city: 'Paris', country: 'France' }), 'Paris, France');
});

t('closed year: not before founded, not in the future', () => {
  const bad = (closed, founded) => !!studios.closedYearError({ closed, founded }, 2026);
  assert(!bad(undefined, 2007) && !bad(2023, 2007) && !bad(2026, 2026) && !bad(2023, undefined));
  assert(bad(2006, 2007) && bad(2027, 2007) && bad(2027, undefined));
  for (const s of [schema, gameSchema]) assert.strictEqual(s.properties.closed.type, 'integer');
});

const open = {
  name: 'Dead & Co', url: 'https://dead.example/', hq: { country: 'France' }, disciplines: ['vfx'], description: 'Makes VFX.', founded: 2007,
  careers: 'https://dead.example/jobs', reel: 'https://dead.example/reel', social: { x: 'https://x.com/dead' }
};
const closed = { ...open, closed: 2023 };

t('closed studio card: pill, age stops, no links, not in the careers filter', () => {
  const r = record(closed, 's-dead', false);
  assert(r.h.includes('>Dead &amp; Co <span class="disc-pill d-closed">Closed 2023</span></h3>'));
  assert(r.h.includes('Est. 2007 (16 yrs)'));
  assert(!/<a |href|dead\.example|x\.com|studio-links/.test(JSON.stringify(r)));
  assert.strictEqual(r.j, 0);
  const live = record(open, 's-dead', false);
  assert(live.j === 1 && live.h.includes('href="https://dead.example/jobs"') && !live.h.includes('Closed'));
});

t('broken and held homepages disappear without implying closure', () => {
  for (const flags of [{ url_status: 'broken' }, { site_hidden: true, url_status: 'ok' }]) {
    const s = { ...open, ...flags, url: 'https://parked.example/' };
    const card = record(s, 's-test', false);
    assert(!card.h.includes('parked.example') && !card.h.includes('Closed'));
    assert(card.j === 1 && card.h.includes('Careers'));
    const org = itemListLd([s], { crumb: 'Studios' }).itemListElement[0].item;
    assert(!('url' in org) && !('dissolutionDate' in org));
  }
  assert(studios.publishSite({ ...open, url_status: 'unreachable' }));
});

t('closed studio in structured data: dissolution year, no url', () => {
  const [a, b] = itemListLd([closed, open], { crumb: 'Studios' }).itemListElement.map(x => x.item);
  assert(a.dissolutionDate === '2023' && !('url' in a));
  assert(b.url === open.url && !('dissolutionDate' in b));
});

// studios.js runs in the browser; its search helpers sit above the first DOM lookup, so probe them there.
const src = fs.readFileSync(path.join(__dirname, '..', '..', 'assets', 'js', 'studios.js'), 'utf8');
const probe = {};
vm.runInNewContext(src.replace('const form =', 'window.fold = fold; window.queryTests = queryTests; const form ='), { window: probe, document: { getElementById: () => null } });

t('search folds accents, including letters NFD keeps whole', () => {
  const pairs = {
    'Kraków': 'krakow', 'Malmö': 'malmo', 'Łódź': 'lodz', 'Ærø': 'aero', 'Großenhain': 'grossenhain', 'Diyarbakır': 'diyarbakir',
    'İstanbul': 'istanbul', 'Đà Nẵng': 'da nang', 'Hafnarfjörður': 'hafnarfjordur', 'Þórshöfn': 'thorshofn', 'Cœur': 'coeur', 'Côte d’Ivoire': "cote d'ivoire"
  };
  for (const [raw, plain] of Object.entries(pairs)) assert.strictEqual(probe.fold(raw), plain);
});

t('studio specialty searches match common spellings', () => {
  const hit = (q, text) => probe.queryTests(q).every(test => test(probe.fold(text)));
  assert(hit('audiovisual', 'Audio-visual installations'));
  assert(hit('AV', 'Audio/visual design') && !hit('AV', 'Creative Avenue'));
  assert(hit('projection mapping', 'Video mapping for museums'));
  assert(hit('video mapping', 'Projection-mapping studio'));
  const studio = record({ ...open, description: 'Creates stage visuals and architectural projections.' }, 's-live', false);
  assert(hit('audiovisual', studio.t) && hit('projection mapping', studio.t));
  assert(!hit('audiovisual', record(open, 's-vfx', false).t));
});

t('search: uk, us and usa mean the country; other words match anywhere', () => {
  const hit = (q, text) => probe.queryTests(q).every(test => test(probe.fold(text)));
  assert(hit('uk', 'London, United Kingdom') && hit('UK', 'Framestore UK') && !hit('uk', 'Kyiv, Ukraine') && !hit('uk', 'Fukuoka, Japan'));
  assert(hit('usa', 'Austin, United States') && hit('us', 'Austin, United States') && !hit('us', 'Sydney, Australia') && !hit('usa', 'Jerusalem, Israel'));
  assert(hit('ukr', 'Kyiv, Ukraine') && hit('são pau', 'Sao Paulo') && !hit('constructor', 'x') && hit('', 'x'));
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
