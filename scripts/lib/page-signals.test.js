// Tests for the hijack and parking hints, and for the link-check report that lists them.
// Run: node scripts/lib/page-signals.test.js

const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createRequire } = require('module');
const { MAX_BYTES, registrableDomain, isOtherSite, readHtml, pageSignals } = require('./page-signals');

const SITE = 'https://studio.example/';
const page = (body, title = 'Acme Studio') => `<html><head><title>${title}</title></head><body><h1>Work</h1>${body}</body></html>`;

const flagged = [
  ['parked jump', '<html><head><script>window.onload=function(){window.location.href="/lander"}</script></head></html>', 'parked or for-sale page'],
  ['reserved domain', page('', 'STRATO - Domain reserved'), 'parked or for-sale page'],
  ['spam title', page('', 'Situs Slot Gacor'), 'spam word in title: "gacor"'],
  ['spam title, Cyrillic', page('', 'Отзывы о Пин Ап'), 'spam word in title: "пин ап"'],
  ['spam link text', page('<a href="https://a.test/">best casino</a>'), 'off-site spam links: 1, such as "casino"'],
  ['spam link host', page('<a href="https://bigcasinos.test/">x</a>'), 'off-site spam links: 1, such as "casino"'],
  ['link off screen', page('<div style="position:absolute;left:-9662px;"><a href="https://a.test/">x</a></div>'), 'off-site links hidden from view: 1'],
  ['link in zero-size text', page('<span style="display:block; font-size:0;height:0;">y <a href="https://a.test/">x</a></span>'), 'off-site links hidden from view: 1'],
  ['meta refresh to another site', page('<meta http-equiv="refresh" content="0; url=https://other.test/a">'), 'page jumps to other.test'],
  ['script jump to another site', '<title>x</title><script>location.replace("https://other.test/")</script>', 'page jumps to other.test'],
  ['empty page', '<html><head></head><body> </body></html>', 'empty page'],
  ['zero bytes', '', 'empty page']
];
for (const [name, html, reason] of flagged) assert.deepEqual(pageSignals(html, SITE), [reason], name);

const clean = [
  ['normal page', page('<a href="https://vimeo.com/acme">Reel</a>')],
  ['word inside another word', page('', 'Agence spécialisée')],
  ['spam word in plain text only', page('We animated a casino scene.')],
  ['own link off screen', page('<a style="left:-9999px" href="#main">Skip</a><div style="left:-9999px"><a href="https://www.studio.example/x">x</a></div>')],
  ['visible link after an off-screen block', page('<div style="left:-9999px">x</div><a href="https://a.test/">Client</a>')],
  ['script app without text', '<html><body><div id="root"></div><script src="/app.js"></script></body></html>'],
  ['refresh on the same site', '<meta http-equiv="refresh" content="0; URL=\'https://studio.example/en/\'">']
];
for (const [name, html] of clean) assert.deepEqual(pageSignals(html, SITE), [], name);

assert.equal(registrableDomain('https://www.a.co.uk/x'), 'a.co.uk');
assert.equal(isOtherSite('http://a.com/', 'https://www.a.com/b'), false);
assert.equal(isOtherSite('https://a.com/', 'https://b.com/'), true);
assert.equal(isOtherSite('https://a.com/', undefined), false);

// buildReport lives in a script that runs on load, so load it without its main() call.
const file = path.join(__dirname, '..', 'check-links.js');
const context = { console, URL, AbortController, setTimeout, clearTimeout, __dirname: path.dirname(file), process: { argv: [] }, require: createRequire(file) };
vm.runInNewContext(fs.readFileSync(file, 'utf8').replace(/main\(\)\.catch[\s\S]*$/, ''), context);

(async () => {
  const type = { headers: { 'content-type': 'text/html' } };
  let pulled = 0;
  const endless = new ReadableStream({ pull(c) { pulled++; c.enqueue(new Uint8Array(64 * 1024).fill(97)); } });
  assert.equal((await readHtml(new Response(endless, type))).length, MAX_BYTES);
  assert.ok(pulled < 12, 'an endless page is cut off');
  assert.equal(await readHtml(new Response('%PDF', { headers: { 'content-type': 'application/pdf' } })), null);

  const row = (i, finalUrl) => ({ entry: { name: `Row ${i}`, url: `https://site${i}.test/` }, sub: { slug: 's' }, metaFile: 'f.yml',
    result: { code: 200, finalUrl, error: 'timeout', signals: ['parked or for-sale page'] } });
  const many = (n, to) => Array.from({ length: n }, (_, i) => row(i, to(i)));
  const groups = {
    suspicious: many(900, () => ''), broken: many(900, () => ''), unreachable: many(900, () => ''), blocked: many(900, () => ''),
    redirects: [...many(900, i => `https://site${i}.test/new`), ...many(900, i => `https://new${i}.test/`)]
  };
  const full = context.buildReport(6000, groups);
  assert.equal(full.match(/^- \**Row /gm).length, 5400, 'the full report lists every row');
  assert.ok(full.indexOf('`https://new0.test/`') < full.indexOf('`https://site0.test/new`'), 'other-domain redirects come first');
  const issue = context.buildReport(6000, groups, 10000);
  assert.ok(issue.length < 65000, 'the issue body fits the GitHub limit');
  const shown = issue.match(/^- \**Row /gm).length;
  const omitted = [...issue.matchAll(/^- (\d+) of 900 not shown\./gm)].reduce((n, m) => n + Number(m[1]), 0);
  assert.equal(shown + omitted, 5400, 'every omitted row is counted');

  // Hostile markup must not stall the scan: regexes block the event loop, so no timeout could fire.
  const started = Date.now();
  for (const bit of ['<', '<a href="https:', '<style', '<div style="']) pageSignals(bit.repeat(Math.ceil(MAX_BYTES / bit.length)), SITE);
  assert.ok(Date.now() - started < 10000, 'hostile pages are judged quickly');

  // A blocked answer is retried with a browser User-Agent, and a page hint never changes the status.
  const agents = [], signals = [];
  context.fetch = async (url, { headers, signal }) => {
    signals.push(signal);
    agents.push(headers['User-Agent']);
    return agents.length === 1 ? new Response('', { status: 403 }) : new Response(flagged[0][1], type);
  };
  const result = await context.check(SITE);
  assert.equal(agents.length, 2);
  assert.match(agents[1], /Mozilla/);
  assert.equal(result.status, 'ok');
  assert.ok(signals.every(s => s.aborted), 'every request is closed, or node would not exit');
  console.log('page-signals: all checks passed');
})().catch(e => { console.error(e); process.exit(1); });
