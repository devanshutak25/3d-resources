#!/usr/bin/env node
// Generate llms.txt + llms-full.txt for AI / LLM crawlers.
// Spec: https://llmstxt.org — supports a concise llms.txt and an optional
// full llms-full.txt. Crawlers can fetch either.
//
// Reads data/ via catalog directly so we have descriptions and dedupe by URL.
// Skips deprecated entries.

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const catalog = require('./lib/catalog');
const seo = require('./lib/seo-pages');

const SITE_URL = 'https://3d.devanshutak.xyz';
const OUT_DIR = path.join(__dirname, '..', '_site');

const TOPICS = [
  'Blender', 'Houdini', 'Maya', '3ds Max', 'Cinema 4D',
  'Unreal Engine', 'Unity', 'Godot',
  'USD', 'Nuke', 'Substance', 'Marvelous Designer', 'ZBrush',
  'RealityScan', 'ComfyUI', 'Stable Diffusion',
  'Gaussian Splatting', 'NeRF', 'photogrammetry',
  'PBR', 'HDRI', 'motion capture', 'virtual production', 'ray tracing'
];

function clean(s) {
  if (!s) return '';
  return String(s)
    .replace(/<[^>]+>/g, '')
    .replace(/!\[\]\[[\w-]+\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(s, n) {
  if (!s || s.length <= n) return s;
  const cut = s.slice(0, n);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim() + '…';
}

function getLastUpdated() {
  try {
    const out = execSync('git log -1 --format=%cs -- data/', {
      cwd: path.join(__dirname, '..'),
      stdio: ['ignore', 'pipe', 'ignore']
    }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch (_) { /* fall through */ }
  return new Date().toISOString().slice(0, 10);
}

// Collect non-deprecated entries, grouped by sectionFile then by subSlug,
// in chunk-iteration order, deduped by URL globally.
// Returns Map<sectionFile, Map<subSlug, entries[]>>.
function collectPerSubsection() {
  const bySection = new Map();
  const seenGlobally = new Map();
  for (const chunk of catalog.iterChunks()) {
    if (!bySection.has(chunk.sectionFile)) bySection.set(chunk.sectionFile, new Map());
    const subMap = bySection.get(chunk.sectionFile);
    if (!subMap.has(chunk.subSlug)) subMap.set(chunk.subSlug, []);
    for (const e of chunk.entries) {
      if (e.deprecated) continue;
      if (!e.url || !e.name) continue;
      const k = e.url.toLowerCase();
      if (seenGlobally.has(k)) continue;
      seenGlobally.set(k, chunk.sectionFile);
      subMap.get(chunk.subSlug).push(e);
    }
  }
  return bySection;
}

function bulletFor(e, descLen) {
  const name = clean(e.name) || '(unnamed)';
  const desc = truncate(clean(e.description || ''), descLen);
  const tail = desc ? `: ${desc}` : '';
  return `- [${name}](${e.url})${tail}`;
}

function buildHeader() {
  return [
    '# 3D Resources',
    '',
    `> 3D Resources has ${catalog.publicCountLabel()} catalog entries covering textures, HDRIs, models, tutorials, render engines, USD, VFX, motion graphics, game development and AI/ML for CG. Devanshu Tak maintains the catalog.`,
    ''
  ];
}

function buildIntro(opts) {
  const { lastUpdated, totalEntries, sectionCount, format } = opts;
  const lines = [
    `Interactive site: ${SITE_URL}`,
    'Repo: https://github.com/devanshutak25/3d-resources',
    'License: CC0-1.0 (data and curation are public domain)',
    `Last updated: ${lastUpdated}`,
    '',
    `This export covers ${totalEntries.toLocaleString('en-US')} distinct active URLs across ${sectionCount} sections. It omits deprecated entries. Each section is split into subsections (asset type, DCC, discipline). Entries are deduped by URL and tagged with license, platform, and workflow stage. Source data lives in YAML on GitHub; the site, this feed, and an Atom feed are all generated from it.`,
    '',
    `Topics covered: ${TOPICS.join(', ')}.`,
    '',
    format,
    ''
  ];
  return lines;
}

function buildThin(sectionsFile, bySection, lastUpdated) {
  const totalEntries = sumEntries(bySection);
  const sectionCount = countSectionsWithEntries(sectionsFile, bySection);
  const lines = [
    ...buildHeader(),
    ...buildIntro({
      lastUpdated, totalEntries, sectionCount,
      format: 'Format: links are `[name](url): description`. Each section lists its pages on this site, then a few featured resources. llms-full.txt lists every active entry.'
    }),
    '## Site pages',
    '',
    `- [Full index](${SITE_URL}/llms-full.txt): every active entry and studio as text`,
    `- [All sections](${SITE_URL}/sections/): the catalog by section`,
    `- [All tags](${SITE_URL}/tags/): the catalog by workflow, output, platform, skill level and tech`,
    `- [Studios directory](${SITE_URL}/studios/): ${catalog.loadStudios('studios').length.toLocaleString()} animation, VFX, motion design, CG, arch viz, interactive, audiovisual and projection mapping studios`,
    `- [Game studios directory](${SITE_URL}/game-studios/): ${catalog.loadStudios('game-studios').length.toLocaleString()} game developers`,
    `- [Catalog data](${SITE_URL}/data.json): JSON with license, platform and workflow tags for every active entry`,
    `- [Atom feed](${SITE_URL}/feed.xml): latest additions`,
    ''
  ];
  const subPages = seo.subsectionPages();

  for (const meta of sectionsFile.sections) {
    const subs = subPages.filter(p => p.sectionFile === meta.file && p.entries.length);
    if (!subs.length) continue;
    lines.push(`## ${meta.title}`);
    lines.push('');
    if (meta.description) {
      lines.push(`> ${meta.description}`);
      lines.push('');
    }
    const sectionUrl = `${SITE_URL}/sections/${meta.slug}/`;
    lines.push(`- [${meta.title}](${sectionUrl}): the whole section`);
    for (const p of subs) {
      const n = p.entries.length;
      lines.push(`- [${p.subTitle}](${sectionUrl}${p.subSlug}/): ${n} ${n === 1 ? 'entry' : 'entries'}. ${clean(p.subDescription)}`);
    }
    lines.push('', 'Featured:', '');
    for (const e of catalog.featuredEntries(meta)) lines.push(bulletFor(e, 140));
    lines.push('');
  }
  return lines.join('\n');
}

function buildFull(sectionsFile, bySection, lastUpdated) {
  const totalEntries = sumEntries(bySection);
  const sectionCount = countSectionsWithEntries(sectionsFile, bySection);
  const lines = [
    ...buildHeader(),
    ...buildIntro({
      lastUpdated, totalEntries, sectionCount,
      format: `Format: every active entry, grouped by subsection, as \`[name](url): one-line description\`. License, platform and workflow tags are in ${SITE_URL}/data.json.`
    })
  ];

  for (const meta of sectionsFile.sections) {
    const subMap = bySection.get(meta.file);
    if (!subMap || !subMap.size) continue;

    const sectionMeta = catalog.loadSection(meta.file);
    const subsections = sectionMeta.subsections || [];

    lines.push(`## ${meta.title}`);
    lines.push('');
    if (meta.description) {
      lines.push(`> ${meta.description}`);
      lines.push('');
    }

    for (const sub of subsections) {
      const entries = subMap.get(sub.slug) || [];
      if (!entries.length) continue;
      lines.push(`### ${sub.title}`);
      lines.push('');
      lines.push(`Page: ${SITE_URL}/sections/${meta.slug}/${sub.slug}/`);
      lines.push('');
      if (sub.description) {
        lines.push(`> ${sub.description}`);
        lines.push('');
      }
      for (const e of entries) lines.push(bulletFor(e, 180));
      lines.push('');
    }
  }
  lines.push(...buildStudios());
  return lines.join('\n');
}

// Studio directories (data/studios/, data/game-studios/): the full file lists every studio.
function buildStudios() {
  const { DISCIPLINES, SEGMENTS, publishSite, placeLabel } = require('./lib/studios');
  const dirs = [
    ['studios', 'Studios directory', 'animation, VFX, motion design, CG, arch viz, interactive, audiovisual and projection mapping studios with location, disciplines and careers pages.', s => s.disciplines.map(d => DISCIPLINES[d] || d)],
    ['game-studios', 'Game studios directory', 'game developers (AAA, indie, mobile, co-dev, VR) with location, platforms, parent company and notable games.', s => s.segments.map(d => SEGMENTS[d] || d)]
  ];
  const lines = [];
  for (const [kind, title, what, tags] of dirs) {
    const studios = catalog.loadStudios(kind)
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
    if (!studios.length) continue;
    lines.push(`## ${title}`, '', `> ${studios.length.toLocaleString()} ${what}`, '', `Directory: ${SITE_URL}/${kind}/`, '');
    for (const s of studios) {
      const name = s.closed ? `${clean(s.name)} (closed ${s.closed})` :
        publishSite(s) ? `[${clean(s.name)}](${s.url})` : clean(s.name);
      lines.push(`- ${name}: ${clean(s.description)} (${placeLabel(s.hq)}; ${tags(s).join(', ')})`);
    }
    lines.push('');
  }
  return lines;
}

function sumEntries(bySection) {
  let n = 0;
  for (const subMap of bySection.values()) {
    for (const entries of subMap.values()) n += entries.length;
  }
  return n;
}

function countSectionsWithEntries(sectionsFile, bySection) {
  let n = 0;
  for (const meta of sectionsFile.sections) {
    const subMap = bySection.get(meta.file);
    if (subMap && subMap.size) n++;
  }
  return n;
}

function writeOut(filename, content) {
  const outPath = path.join(OUT_DIR, filename);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(outPath, content);
  const sizeKB = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(1);
  console.log(`Wrote ${filename} (${sizeKB} KB)`);
}

function main() {
  const sectionsFile = catalog.loadSections();
  const bySection = collectPerSubsection();
  const lastUpdated = getLastUpdated();
  writeOut('llms.txt', buildThin(sectionsFile, bySection, lastUpdated));
  writeOut('llms-full.txt', buildFull(sectionsFile, bySection, lastUpdated));
}

main();
