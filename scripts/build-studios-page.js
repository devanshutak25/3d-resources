#!/usr/bin/env node
// Build the studio directories, each as index.html + studios.json:
//   /studios/      production studios (data/studios/, schema/studio.schema.json)
//   /game-studios/ game developers   (data/game-studios/, schema/game-studio.schema.json)
// The first FIRST cards are server-rendered (crawlable, no-JS fallback). studios.json carries every
// card pre-rendered as HTML plus filter fields; assets/js/studios.js filters, groups and renders the
// rest on scroll, so escaping stays here (html-safe) and there is one card template.

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const catalog = require('./lib/catalog');
const { pageShell, SITE_URL, REPO_URL, escHtml } = require('./lib/page-shell');
const { isSafeHref, safeJsonLd } = require('./lib/html-safe');
const { DISCIPLINES, MARKETS, SEGMENTS, PLATFORMS, SIZES, REGIONS, regionOf, decadeOf, studioSlugs, publishSite, placeLabel } = require('./lib/studios');

const SITE_DIR = path.join(__dirname, '..', '_site');
const FIRST = 48;
const BUILD_YEAR = new Date().getFullYear();
const SUGGEST_URL = `${REPO_URL}/issues/new?template=suggest-studio.yml`;
// [label, MDI icon or text mark]. MDI has no Behance or current X logo, so those get text marks.
const SOCIAL = {
  instagram: ['Instagram', 'mdi-instagram'], linkedin: ['LinkedIn', 'mdi-linkedin'], vimeo: ['Vimeo', 'mdi-vimeo'],
  youtube: ['YouTube', 'mdi-youtube'], x: ['X', 'X'], behance: ['Behance', 'Bē'], artstation: ['ArtStation', 'mdi-artstation']
};

const PAGES = [
  {
    kind: 'studios', games: false, crumb: 'Studios', h1: 'Studios directory',
    pageTitle: 'Studios directory: animation, VFX, arch viz · 3D Resources',
    what: 'animation, VFX, motion design, CG, arch viz, interactive, audiovisual and projection mapping studios',
    credit: `Missing one? <a href="${SUGGEST_URL}">Suggest a studio</a>. Game developers have their own <a href="/game-studios/">game studios directory</a>.`,
    next: ['/game-studios/', 'Game studios']
  },
  {
    kind: 'game-studios', games: true, crumb: 'Game studios', h1: 'Game studios directory',
    pageTitle: 'Game studios directory: AAA, indie, mobile · 3D Resources',
    what: 'game developers (AAA, indie, mobile, co-dev, VR)',
    credit: `Missing one? <a href="${SUGGEST_URL}">Suggest a studio</a>. Animation, VFX, interactive and audiovisual studios are in the <a href="/studios/">studios directory</a>.`,
    next: ['/studios/', 'Studios directory']
  }
];

function lastUpdatedDate() {
  try {
    return execSync('git log -1 --format=%cs HEAD', { encoding: 'utf8' }).trim()
      || new Date().toISOString().slice(0, 10);
  } catch (_) { return new Date().toISOString().slice(0, 10); }
}

function href(u) {
  return isSafeHref(u) ? escHtml(u) : '#';
}

function extLink(u, label, icon, cls) {
  const i = icon ? `<i class="mdi ${icon}" aria-hidden="true"></i>` : '';
  return `<a${cls ? ` class="${cls}"` : ''} href="${href(u)}" target="_blank" rel="noopener noreferrer">${i}${escHtml(label)}</a>`;
}

function socialLink(u, key) {
  const [label, icon] = SOCIAL[key];
  const mark = icon.startsWith('mdi-') ? `<i class="mdi ${icon}" aria-hidden="true"></i>` : `<span aria-hidden="true">${icon}</span>`;
  return `<a class="no-ext-icon" href="${href(u)}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">${mark}</a>`;
}

function row(label, html) {
  return `<p class="studio-row"><span class="studio-k">${label}</span> ${html}</p>`;
}

// Game studios show segments as the colored pills (segment keys have their own .d-* colors).
function cardHtml(s, id, games) {
  const [pillKeys, pillLabels] = games ? [s.segments, SEGMENTS] : [s.disciplines, DISCIPLINES];
  const disc = pillKeys.map(d => `<li class="disc-pill d-${d}">${escHtml(pillLabels[d] || d)}</li>`).join('');
  const facts = [];
  if (s.size) facts.push(`<span>${escHtml(SIZES[s.size])}</span>`);
  if (s.founded) {
    const age = (s.closed || BUILD_YEAR) - s.founded;
    facts.push(`<span>Est. ${s.founded}${age > 0 ? ` (${age} yr${age === 1 ? '' : 's'})` : ''}</span>`);
  }
  const rows = [];
  if (facts.length) rows.push(`<p class="studio-facts">${facts.join('')}</p>`);
  if ((s.markets || []).length) rows.push(row('Works for', s.markets.map(m => escHtml(MARKETS[m] || m)).join(', ')));
  if ((s.platforms || []).length) rows.push(row('Platforms', s.platforms.map(p => escHtml(PLATFORMS[p] || p)).join(', ')));
  if (s.parent) rows.push(row('Part of', escHtml(s.parent)));
  if ((s.notable || []).length) rows.push(row(games ? 'Games' : 'Notable', s.notable.map(escHtml).join(', ')));
  if ((s.offices || []).length) {
    const all = s.offices.map(placeLabel);
    const short = s.offices.map(o => o.city || o.country);
    const shown = short.slice(0, 3).map(escHtml).join(' · ') + (all.length > 3 ? ` <span class="studio-more-n">+${all.length - 3}</span>` : '');
    rows.push(`<p class="studio-row" title="${escHtml(all.join(' · '))}"><span class="studio-k">Also in</span> ${shown}</p>`);
  }
  // A closed studio gets no links: expired domains and handles are taken over by spam sites.
  if (!s.closed) {
    const main = publishSite(s) ? [extLink(s.url, 'Site', 'mdi-web', 'no-ext-icon')] : [];
    if (s.careers) main.push(extLink(s.careers, 'Careers', 'mdi-briefcase-outline', 'no-ext-icon'));
    if (s.reel) main.push(extLink(s.reel, 'Reel', 'mdi-play-circle-outline', 'no-ext-icon'));
    const social = Object.keys(SOCIAL).filter(k => s.social && s.social[k]).map(k => socialLink(s.social[k], k));
    if (main.length || social.length) rows.push(`<div class="studio-links"><span>${main.join('')}</span>${social.length ? `<span class="studio-social">${social.join('')}</span>` : ''}</div>`);
  }
  const name = s.closed ? `${escHtml(s.name)} <span class="disc-pill d-closed">Closed ${s.closed}</span>` :
    publishSite(s) ? extLink(s.url, s.name) : escHtml(s.name);
  return `<article class="studio-card" id="${id}">
  <h3 class="studio-name">${name}</h3>
  <p class="studio-loc"><i class="mdi mdi-map-marker-outline" aria-hidden="true"></i>${escHtml(placeLabel(s.hq))}</p>
  <ul class="studio-discs" aria-label="${games ? 'Segments' : 'Disciplines'}">${disc}</ul>
  ${rows.join('\n  ')}
</article>`;
}

// One record per studio for studios.js: pre-rendered card + the fields filters/grouping need.
// Game studios reuse the same keys: d = segments, m = platforms; p = parent (group by owner).
function record(s, id, games) {
  const places = [s.hq, ...(s.offices || [])];
  const countries = [...new Set(places.map(p => p.country))];
  const d = games ? s.segments : s.disciplines;
  const m = (games ? s.platforms : s.markets) || [];
  let text = [
    s.name, ...places.map(placeLabel), ...d.map(k => (games ? SEGMENTS : DISCIPLINES)[k]),
    ...m.map(k => (games ? PLATFORMS : MARKETS)[k]), s.parent || '', ...(s.notable || []), s.description
  ].join(' ').toLowerCase().replace(/\s+/g, ' ');
  // Give visitors the same search terms for equivalent portfolio descriptions.
  if (!games) {
    if (/\b(?:stage|concert|touring|live) visuals\b|\blive cinema\b/i.test(s.description)) text += ' audiovisual';
    if (/\barchitectural projections?\b|\bmaps .+ onto (?:buildings|facades)\b/i.test(s.description)) text += ' projection mapping';
  }
  return {
    id, h: cardHtml(s, id, games), t: text,
    d, m, p: s.parent || '', c: countries,
    r: [...new Set(countries.map(regionOf).filter(Boolean))],
    hc: s.hq.country, hr: regionOf(s.hq.country) || '',
    s: s.size || '', a: decadeOf(s.founded), j: s.careers && !s.closed ? 1 : 0
  };
}

function countBy(list, keyFn) {
  const m = new Map();
  for (const x of list) for (const k of keyFn(x)) m.set(k, (m.get(k) || 0) + 1);
  return m;
}

function chipRow(id, label, group, labels, counts, colored) {
  const chips = Object.keys(labels).filter(k => counts.has(k)).map(k =>
    `<button type="button" class="filter-chip${colored ? ` d-${k}` : ''}" data-group="${group}" data-value="${k}" aria-pressed="false">${escHtml(labels[k])} <small>${counts.get(k)}</small></button>`
  ).join('\n            ');
  if (!chips) return '';
  return `<div class="filter-row"><span class="filter-label" id="${id}">${label}</span>
          <div class="filter-chips" role="group" aria-labelledby="${id}">
            ${chips}
          </div>
        </div>`;
}

// Size chips sit under a "People" label, so "201+ people" shortens to "201+".
const SIZE_CHIPS = Object.fromEntries(Object.entries(SIZES).map(([k, v]) => [k, v.replace(' people', '')]));

function filterFormHtml(studios, games) {
  const countryCounts = countBy(studios, s => new Set([s.hq, ...(s.offices || [])].map(p => p.country)));
  const regionGroups = Object.keys(REGIONS).map(r => {
    const cs = [...countryCounts.keys()].filter(c => regionOf(c) === r).sort();
    if (!cs.length) return '';
    const total = studios.filter(s => [s.hq, ...(s.offices || [])].some(p => regionOf(p.country) === r)).length;
    const opts = cs.map(c => `<option value="c:${escHtml(c)}">${escHtml(c)} (${countryCounts.get(c)})</option>`).join('');
    return `<optgroup label="${escHtml(REGIONS[r])}"><option value="r:${r}">All ${escHtml(REGIONS[r])} (${total})</option>${opts}</optgroup>`;
  }).join('');
  const dRow = games
    ? chipRow('studio-d-label', 'Segment', 'd', SEGMENTS, countBy(studios, s => s.segments), true)
    : chipRow('studio-d-label', 'Discipline', 'd', DISCIPLINES, countBy(studios, s => s.disciplines), true);
  const mRow = games
    ? chipRow('studio-m-label', 'Platforms', 'm', PLATFORMS, countBy(studios, s => s.platforms || []), false)
    : chipRow('studio-m-label', 'Works for', 'm', MARKETS, countBy(studios, s => s.markets || []), false);

  // Visible but disabled until studios.js has the list, so it never pushes the cards down.
  // Without JavaScript the inline script does not run and the form stays hidden.
  return `<form id="studio-filters" class="studio-filters" role="search" aria-label="Filter studios" hidden>
        <fieldset disabled>
        <div class="studio-search"><i class="mdi mdi-magnify" aria-hidden="true"></i><input type="search" id="studio-q" name="q" placeholder="Search studios, cities, ${games ? 'games' : 'projects'}…" aria-label="Search studios" autocomplete="off"></div>
        ${dRow}
        <div class="studio-filter-pair">
        ${mRow}
        ${chipRow('studio-size-label', 'People', 'size', SIZE_CHIPS, countBy(studios, s => s.size ? [s.size] : []), false)}
        </div>
        <div class="studio-filter-foot">
          <label class="studio-select">Location <select id="studio-loc" name="loc"><option value="">All locations</option>${regionGroups}</select></label>
          <label class="studio-select">Group by <select id="studio-group" name="g">
            <option value="">None</option><option value="r">Region</option><option value="c">Country</option><option value="s">Size</option><option value="a">Age</option>${games ? '<option value="p">Parent company</option>' : ''}
          </select></label>
          <label class="studio-careers"><input type="checkbox" id="studio-careers"> Has a careers page</label>
          <p class="studio-count" id="studio-count" aria-live="polite">Loading all ${studios.length.toLocaleString('en-US')} studios…</p>
          <button type="button" class="studio-clear" id="studio-clear" hidden>Clear filters</button>
        </div>
        </fieldset>
      </form>
      <script>document.getElementById('studio-filters').hidden = false;</script>
      <p class="studio-empty" id="studio-error" role="alert" hidden>Could not load the full list. <button type="button" class="studio-clear" id="studio-retry">Retry</button></p>`;
}

function jsonLd(canonicalUrl, desc, cfg) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: cfg.crumb, item: canonicalUrl }
        ]
      },
      {
        '@type': 'CollectionPage',
        '@id': canonicalUrl,
        url: canonicalUrl,
        name: `${cfg.h1} · 3D Resources`,
        description: desc,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en'
      }
    ]
  };
}

// About 900 KB, so it goes at the end of the body, not in <head> where it would delay the stylesheet.
function itemListLd(studios, cfg) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: cfg.crumb,
    numberOfItems: studios.length,
    // Kept minimal (like tag pages). Cards past FIRST load client-side, so this is the crawlable full list.
    itemListElement: studios.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Organization', name: s.name, ...(s.closed ? { dissolutionDate: String(s.closed) } : publishSite(s) ? { url: s.url } : {}), address: { '@type': 'PostalAddress', addressCountry: s.hq.country } }
    }))
  };
}

function buildPage(cfg) {
  const studios = catalog.loadStudios(cfg.kind)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
  const ids = studioSlugs(studios);
  const records = studios.map((s, i) => record(s, ids[i], cfg.games));
  const countries = new Set(studios.flatMap(s => [s.hq, ...(s.offices || [])].map(p => p.country)));
  const n = studios.length.toLocaleString('en-US');
  const canonicalUrl = `${SITE_URL}/${cfg.kind}/`;
  const desc = `${n} ${cfg.what} in ${countries.size} countries, with careers pages and notable work.`;

  const intro = cfg.games ? cfg.what :
    'animation, VFX, motion design, CG, arch viz, <a href="/studios/?d=interactive">interactive</a>, <a href="/studios/?q=audiovisual">audiovisual</a> and <a href="/studios/?q=projection%20mapping">projection mapping</a> studios';
  const htmlBody = `<h1>${cfg.h1}</h1>
      <p class="studio-intro">${n} ${intro} in ${countries.size} countries.</p>
      <p class="studio-credit">${cfg.credit}</p>
      ${filterFormHtml(studios, cfg.games)}
      <h2 class="sr-only" id="studio-all-h">All studios</h2>
      <div class="studio-grid" id="studio-grid" data-src="/${cfg.kind}/studios.json">
${records.slice(0, FIRST).map(r => r.h).join('\n')}
      </div>
      <div class="studio-sentinel" id="studio-sentinel"></div>
      <button type="button" class="studio-clear studio-more" id="studio-more" hidden>Show more studios</button>
      <noscript><p class="studio-noscript">Showing the first ${FIRST} of ${n} studios. The full list needs JavaScript, or browse <a href="${REPO_URL}/tree/main/data/${cfg.kind}">the data on GitHub</a>.</p></noscript>
      <p class="studio-empty" id="studio-empty" hidden>No studios match. <button type="button" class="studio-clear" data-clear>Clear filters</button></p>
      <script defer src="/assets/js/studios.js"></script>
      <script type="application/ld+json">${safeJsonLd(itemListLd(studios, cfg), 0)}</script>`;

  const html = pageShell({
    canonicalUrl,
    ogImage: `${SITE_URL}/assets/og-image.png`,
    pageTitle: cfg.pageTitle,
    desc,
    noindex: false,
    jsonLd: jsonLd(canonicalUrl, desc, cfg),
    breadcrumbHtml: `<a href="/">3D Resources</a> / <span>${cfg.crumb}</span>`,
    headerHtml: `<p class="view"><a href="/">← All resources</a></p>\n      <p class="view"><a href="${REPO_URL}">View on GitHub</a></p>`,
    subNavHtml: '',
    htmlBody,
    navHtml: `<a class="section-nav-prev" href="/">← Home</a>\n      <a class="section-nav-next" href="${cfg.next[0]}">${cfg.next[1]} →</a>`,
    lastUpdated: lastUpdatedDate(),
    analyticsContext: { pageType: cfg.kind }
  });

  const json = JSON.stringify({ regions: REGIONS, sizes: SIZES, studios: records });
  const outDir = path.join(SITE_DIR, cfg.kind);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  fs.writeFileSync(path.join(outDir, 'studios.json'), json);
  const kb = x => (Buffer.byteLength(x) / 1024).toFixed(0);
  console.log(`Wrote /${cfg.kind}/ (${studios.length} studios, ${countries.size} countries, page ${kb(html)} KB, json ${kb(json)} KB)`);
}

if (require.main === module) for (const cfg of PAGES) buildPage(cfg);

module.exports = { record, itemListLd };
