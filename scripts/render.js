#!/usr/bin/env node
// Generator: reads data/*.yml → writes README.md (index) + catalog/NN-<section>.md (one per section).
// Hybrid (c) — data files are source of truth; README and catalog/ are derived.
// renderSite() gives build-html.js the whole catalog as one document, in process.

const fs = require('fs');
const path = require('path');
const catalog = require('./lib/catalog');
const { escText, isSafeHref } = require('./lib/html-safe');
const { brokenMdLinks } = require('./lib/check-md-links');

// Build a map: "<sectionSlug>/<subSlug>" → { sectionTitle, subTitle, anchor }
// for B4 ToC scent + B5 "See also" cross-links. Anchor = subsection slugified
// title (must match the id injected by build-html.js).
let _subMapCache = null;
function getSubMap() {
  if (_subMapCache) return _subMapCache;
  const map = new Map();
  for (const meta of catalog.loadSections().sections) {
    const doc = catalog.loadSection(meta.file);
    for (const sub of doc.subsections || []) {
      const key = `${doc.slug}/${sub.slug}`;
      map.set(key, {
        sectionTitle: doc.title,
        sectionSlug: doc.slug,
        subSlug: sub.slug,
        subTitle: sub.title,
        subDescription: sub.description || '',
        anchor: githubAnchor(sub.title),
        catalogFile: catalogFile(meta)
      });
    }
  }
  _subMapCache = map;
  return map;
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Round 3 §D: table-level mirroring. Map topical-section-slug → [sw-ref-sub-meta].
// Source-side declaration: each sw-ref subsection optionally sets `mirror_into:`.
let _mirrorMapCache = null;
function getMirrorMap() {
  if (_mirrorMapCache) return _mirrorMapCache;
  const map = new Map();
  const swRef = catalog.loadSection('12-software-reference.yml');
  for (const sub of swRef.subsections || []) {
    if (!sub.mirror_into) continue;
    const target = String(sub.mirror_into).trim();
    if (!map.has(target)) map.set(target, []);
    map.get(target).push(sub);
  }
  _mirrorMapCache = map;
  return map;
}

// B4: count entries (primary + mirrors) per "<sectionSlug>/<subSlug>".
let _subCountCache = null;
function getSubCounts() {
  if (_subCountCache) return _subCountCache;
  const counts = new Map();
  const slugByFile = new Map();
  for (const meta of catalog.loadSections().sections) {
    slugByFile.set(meta.file, catalog.loadSection(meta.file).slug);
  }
  for (const { sectionFile, subSlug, entry } of catalog.iterEntries()) {
    if (entry.deprecated) continue;
    const primary = `${slugByFile.get(sectionFile)}/${subSlug}`;
    const seen = new Set([primary]);
    counts.set(primary, (counts.get(primary) || 0) + 1);
    for (const p of entry.dual_listed_in || []) {
      if (seen.has(p)) continue;
      seen.add(p);
      counts.set(p, (counts.get(p) || 0) + 1);
    }
  }
  _subCountCache = counts;
  return counts;
}

// One pass over every chunk, grouped by the subsection each entry renders in:
// its own (primary) plus every dual_listed_in mirror. Built once per process;
// a fresh catalog read per subsection made a full build re-parse all chunks
// ~180 times per step. Order matches chunk order, as before.
let _subIndex = null;
function subIndex() {
  if (_subIndex) return _subIndex;
  _subIndex = new Map();
  const add = (loc, e, primaryLoc) => {
    if (!_subIndex.has(loc)) _subIndex.set(loc, []);
    _subIndex.get(loc).push({ e, primaryLoc });
  };
  for (const ref of catalog.listChunks()) {
    const chunk = catalog.loadChunk(ref.id);
    const primaryLoc = `${ref.sectionSlug}/${ref.subSlug}`;
    for (const e of chunk.entries) {
      add(primaryLoc, e, primaryLoc);
      for (const d of e.dual_listed_in || []) if (d !== primaryLoc) add(d, e, primaryLoc);
    }
  }
  return _subIndex;
}

function loadSubEntries(sectionFile, subSlug, sectionSlug) {
  const entries = [];
  const seenUrls = new Set();
  for (const { e, primaryLoc } of subIndex().get(`${sectionSlug}/${subSlug}`) || []) {
    const k = (e.url || '').toLowerCase();
    if (k && seenUrls.has(k)) continue;
    if (k) seenUrls.add(k);
    // Tag with primary location for B5 "See also".
    entries.push(Object.assign({}, e, { _primaryLoc: primaryLoc }));
  }
  return entries;
}

// B5: build the "See also" inline string for an entry, given the location
// where it's currently being rendered. Lists every other location it appears
// in (primary or mirror) as anchor links.
// Cross-subsection links. index.html holds every subsection, so an in-page
// "#anchor" works there ('anchor'); standalone /sections/ pages only hold their own
// section, so they link to the target subsection page instead ('pages'); catalog/
// files link to the target section's file ('files').
let linkMode = 'anchor';
function setLinkMode(mode) {
  linkMode = mode;
}
function subHref(sectionSlug, subSlug, anchor) {
  if (linkMode === 'pages') return `/sections/${sectionSlug}/${subSlug}/`;
  if (linkMode === 'files') return `${getSubMap().get(`${sectionSlug}/${subSlug}`).catalogFile}#${anchor}`;
  return `#${anchor}`;
}

function seeAlsoLinks(entry, currentLoc) {
  const dual = entry.dual_listed_in || [];
  const all = new Set([entry._primaryLoc, ...dual].filter(Boolean));
  all.delete(currentLoc);
  if (!all.size) return '';
  const map = getSubMap();
  const parts = [];
  for (const loc of all) {
    const meta = map.get(loc);
    if (!meta) continue;
    parts.push(`<a href="${subHref(meta.sectionSlug, meta.subSlug, meta.anchor)}">${meta.sectionTitle} → ${meta.subTitle}</a>`);
  }
  if (!parts.length) return '';
  return `<small class="see-also">See also: ${parts.join(', ')}</small>`;
}

// Sort by `priority` desc (default 0), then alphabetically by name.
// Higher priority pins entries to the top — used to override the default
// alphabetical order when an entry should appear first regardless of name.
function alphaSort(entries) {
  return [...entries].sort((a, b) => {
    const pa = Number(a.priority) || 0;
    const pb = Number(b.priority) || 0;
    if (pa !== pb) return pb - pa;
    return (a.name || '').localeCompare(b.name || '', 'en', { sensitivity: 'base' });
  });
}

// §8 GitHub repo pill — replace broken `![][repo]` markup with an inline pill.
const GH_ICON = '<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
// href comes out of text that escText already escaped, so only quotes are left to encode.
function repoPill(href) {
  if (href) {
    return `<a href="${isSafeHref(href) ? href.replace(/"/g, '&quot;') : '#'}" class="repo-pill" target="_blank" rel="noopener noreferrer">${GH_ICON}GitHub</a>`;
  }
  return `<span class="repo-pill">${GH_ICON}GitHub</span>`;
}
// Entry types where a missing license is a real gap (as opposed to a channel or
// article, where "license" rarely applies). Only these get the Unspecified pill.
const LICENSE_RELEVANT_TYPES = new Set([
  'software', 'tool', 'plugin', 'asset-source', 'marketplace', 'service', 'book', 'hardware'
]);

// Plain-language license labels shown on pills and in the license table column.
const LICENSE_LABELS = {
  'free nc': 'Free, non-commercial',
  'freemium': 'Free tier',
  'open source': 'Open source'
};

// B2: license pill for non-table bullet entries. Free and Open Source are the
// unrestricted no-cost cases and get no pill. Everything that limits use
// (Paid, Freemium, Mixed, Free NC) gets one, and a missing license on an entry
// type where it matters is shown as Unspecified so it never reads as free.
function licensePill(license, entryType) {
  if (!license) {
    if (entryType && LICENSE_RELEVANT_TYPES.has(String(entryType))) {
      return ' <span class="lic-pill lic-unknown" title="No license recorded for this entry">License unspecified</span>';
    }
    return '';
  }
  const v = String(license).trim();
  const lower = v.toLowerCase();
  if (lower === 'free' || lower === 'open source' || lower === 'oss') return '';
  let cls = 'lic-paid';
  let label = v;
  let title = '';
  if (lower === 'freemium') { cls = 'lic-freemium'; label = LICENSE_LABELS.freemium; title = 'Free tier with paid upgrades'; }
  else if (lower === 'subscription') cls = 'lic-subscription';
  else if (lower.startsWith('mixed')) { cls = 'lic-mixed'; title = 'Mix of free and paid items'; }
  else if (lower === 'free nc') { cls = 'lic-nc'; label = LICENSE_LABELS['free nc']; title = 'Free for non-commercial use only'; }
  const titleAttr = title ? ` title="${title}"` : '';
  return ` <span class="lic-pill ${cls}"${titleAttr}>${label}</span>`;
}

// License text for the software table column. Same vocabulary as the pills.
function licenseCell(license) {
  if (!license) return '<span class="lic-unknown-text" title="No license recorded for this entry">Unspecified</span>';
  const v = String(license).trim();
  return LICENSE_LABELS[v.toLowerCase()] || v;
}

// A6: wrap decorative pictographic emoji so screen readers don't announce
// "open book emoji" before each entry. Skips the existing GH SVG (no emoji).
const EMOJI_RE = /(\p{Extended_Pictographic}️?(?:‍\p{Extended_Pictographic}️?)*)/gu;
function wrapEmoji(text) {
  if (!text) return text;
  return text.replace(EMOJI_RE, '<span aria-hidden="true">$1</span>');
}

// Data strings are untrusted (contributor PRs): escape before any markup is added.
function cellText(s) {
  return escText(s).replace(/\|/g, '\\|');
}

// Markdown link destination: encode the characters that would end or break it.
function mdUrl(url) {
  return String(url || '').trim().replace(/ /g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29');
}

function processDescription(desc) {
  if (!desc) return desc;
  desc = escText(desc);
  // [![][repo]](URL) — closed paren
  desc = desc.replace(/\[!\[\]\[repo\]\]\(([^)\s]+)\)/g, (_, url) => repoPill(url.trim()));
  // [![][repo]](URL — unclosed paren (malformed YAML in some entries)
  desc = desc.replace(/\[!\[\]\[repo\]\]\(([^)\s]+)\)?/g, (_, url) => repoPill(url.trim()));
  // standalone ![][repo] → pill, no link
  desc = desc.replace(/!\[\]\[repo\]/g, () => repoPill(null));
  // Strip every other broken image-ref like ![][gpl], ![][mit], ![][win] etc.
  desc = desc.replace(/!\[\]\[[\w-]+\]/g, '');
  // A6: wrap decorative emoji last (after pill substitution, so SVG content is untouched).
  desc = wrapEmoji(desc);
  return desc.trim();
}

function githubAnchor(title) {
  // GitHub markdown anchor rules: lowercase, spaces → dashes, strip most punctuation.
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/ /g, '-');
}

const REPO_URL = 'https://github.com/devanshutak25/3d-resources';
const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
const SUGGEST_URL = `${REPO_URL}/issues/new?template=suggest-resource.yml`;
const SITE_BASE = 'https://3d.devanshutak.xyz';

// The site gets a short title and a one-line purpose so search is the first thing a
// visitor meets; the README keeps the long descriptive title and intro for GitHub.
function readmeHeader() {
  const { total, deprecated } = catalog.catalogCounts();
  return [
    '# [3D Resources: Software, Assets, Tutorials & Tools for 3D Artists](https://3d.devanshutak.xyz)',
    '',
    '[![Stars](https://img.shields.io/github/stars/devanshutak25/3d-resources?style=flat&logo=github&color=24292e)](https://github.com/devanshutak25/3d-resources/stargazers)',
    '[![License: CC0-1.0](https://img.shields.io/badge/license-CC0--1.0-blue.svg)](https://creativecommons.org/publicdomain/zero/1.0/)',
    '[![Validate](https://github.com/devanshutak25/3d-resources/actions/workflows/validate.yml/badge.svg)](https://github.com/devanshutak25/3d-resources/actions/workflows/validate.yml)',
    '[![Live site](https://img.shields.io/badge/live%20site-3d.devanshutak.xyz-7c3aed)](https://3d.devanshutak.xyz)',
    '',
    `> **${total.toLocaleString('en-US')} catalog entries** for 3D artists, animators, VFX teams and game developers. Find free and paid software, models, textures, HDRIs, plugins and tutorials for Blender, Houdini, Cinema 4D, Maya, ZBrush and Unreal Engine.`,
    '',
    `> The catalog keeps ${deprecated.toLocaleString('en-US')} deprecated entries for reference. Browse active resources below or explore [interactive studios](${SITE_BASE}/studios/?d=interactive), [audiovisual studios](${SITE_BASE}/studios/?q=audiovisual) and [projection mapping teams](${SITE_BASE}/studios/?q=projection%20mapping).`,
    '',
    '> 🔍 **Looking for something specific?** Use the interactive site at **[3d.devanshutak.xyz](https://3d.devanshutak.xyz)**. Search and filter by License · Platform · Workflow · Output.',
    '',
    `Curated by [Devanshu Tak](https://devanshutak.xyz) · built with Claude · [Suggest a resource](${SUGGEST_URL}) · [Contribute](${CONTRIBUTING_URL}) · [Studios directory](${SITE_BASE}/studios/) · [Game studios](${SITE_BASE}/game-studios/)`,
    '',
    `> <span aria-hidden="true">⚠️</span> **Heads up:** links rot, licenses drift, prices age. Flag anything off via [GitHub](${REPO_URL}/issues/new?template=report-broken-link.yml) or [email](mailto:3dresources@devanshutak.xyz).`,
    '',
    ''
  ].join('\n');
}

function siteHeader() {
  return [
    '# 3D Resources',
    '',
    `<p class="site-tagline">${catalog.publicCountLabel()} catalog entries for 3D, animation, VFX and game development. Search active resources or browse by <a href="/sections/">section</a> or <a href="/tags/">tag</a>.</p>`,
    '',
    `<p class="site-meta">Curated by <a href="https://devanshutak.xyz">Devanshu Tak</a> · <a href="${SUGGEST_URL}">Suggest a resource</a> · <a href="${CONTRIBUTING_URL}">Contribute</a> · <a href="/graph">Explore the graph</a> · <a href="/studios/">Studios directory</a> · <a href="/game-studios/">Game studios</a></p>`,
    '',
    // Blank line so the HTML block above cannot swallow the next heading.
    ''
  ].join('\n');
}

// B4: ToC entry with item count and descriptor for information scent.
function tocEntryRich(sub, sectionSlug, depth = 0) {
  const indent = '  '.repeat(depth);
  const counts = getSubCounts();
  const key = `${sectionSlug}/${sub.slug}`;
  const n = counts.get(key) || 0;
  const countSpan = n ? ` <span class="toc-count">(${n} item${n === 1 ? '' : 's'})</span>` : '';
  const desc = (sub.description || '').trim();
  const descSpan = desc ? `<br><small class="toc-desc">${desc}</small>` : '';
  return `${indent}- [${sub.title}](#${githubAnchor(sub.title)})${countSpan}${descSpan}`;
}

function buildToC(sections) {
  const lines = ['## Contents', ''];
  for (const meta of sections.sections) {
    const full = path.join(catalog.DATA_DIR, meta.file);
    if (!fs.existsSync(full)) continue;
    const section = catalog.loadSection(meta.file);
    const sectionId = githubAnchor(section.title);
    // Use <details> for collapsible ToC. Blank lines inside let marked parse the bullets.
    lines.push('<details>');
    const featured = Array.isArray(meta.featured) ? meta.featured.slice(0, 3) : [];
    const featuredSpan = featured.length
      ? ` <span class="toc-featured">${featured.map(escHtml).join(' · ')}</span>`
      : '';
    lines.push(`<summary><a href="#${sectionId}">${section.title}</a>${featuredSpan}</summary>`);
    lines.push('');
    for (const sub of section.subsections || []) {
      lines.push(tocEntryRich(sub, section.slug, 0));
    }
    lines.push('');
    lines.push('</details>');
    lines.push('');
  }
  lines.push('---');
  lines.push('');
  return lines.join('\n');
}

// Single-source-of-truth software table renderer. Used by both canonical
// subsection rendering and Round 3 §D mirror blocks. Pass currentLoc=null in
// mirror context to suppress per-row "See also" (the table-level provenance
// subtitle covers that signal already).
function renderSoftwareTable(entries, currentLoc) {
  const lines = [];
  if (!entries.length) return lines;
  const hasPricing = entries.some(e => e.pricing);
  const header = hasPricing
    ? '| Software | Description | Pricing | License | Tags | Best For |'
    : '| Software | Description | License | Tags | Best For |';
  const sep = hasPricing
    ? '|---|---|---|---|---|---|'
    : '|---|---|---|---|---|';
  lines.push(header);
  lines.push(sep);
  for (const e of entries) {
    const name = `[${wrapEmoji(cellText(e.name))}](${mdUrl(e.url)})`;
    let descCore = processDescription(e.description || '');
    if (currentLoc) {
      const seeAlso = seeAlsoLinks(e, currentLoc);
      if (seeAlso) descCore = descCore ? `${descCore}<br>${seeAlso}` : seeAlso;
    }
    const desc = descCore.replace(/\|/g, '\\|');
    const license = licenseCell(e.license);
    const tags = (e.readme_tags || []).map(cellText).join(' · ');
    const bestFor = cellText(e.best_for || '');
    if (hasPricing) {
      // Pricing carries its own verification date when the catalog has one, so
      // "last updated" in the footer is never mistaken for a price check.
      let pricing = e.pricing ? cellText(e.pricing)
        : ['Paid', 'Freemium', 'Mixed'].includes(e.license) ? 'Price not recorded' : '';
      if (pricing && e.pricing_last_verified) {
        pricing = `<span title="Pricing checked ${escText(String(e.pricing_last_verified).slice(0, 10))}">${pricing}</span>`;
      }
      lines.push(`| ${name} | ${desc} | ${pricing} | ${license} | ${tags} | ${bestFor} |`);
    } else {
      lines.push(`| ${name} | ${desc} | ${license} | ${tags} | ${bestFor} |`);
    }
  }
  lines.push('');
  return lines;
}

// Round 3 §D: append mirrored Software Reference tables into a topical section.
// Renders a raw-HTML <h3> with data-mirror="1" so the front-end can style it
// and the build-html.js id-injection regex (which only matches bare <h3>) skips
// it — we set id + tabindex ourselves. Provenance subtitle links to canonical.
function renderMirrorBlocks(sectionSlug) {
  const mirrors = getMirrorMap().get(sectionSlug);
  if (!mirrors || !mirrors.length) return [];
  const lines = [];
  for (const sub of mirrors) {
    const raw = loadSubEntries('12-software-reference.yml', sub.slug, 'software-reference');
    const active = alphaSort(raw.filter(e => !e.deprecated));
    const software = active.filter(e => e.entry_type === 'software');
    if (!software.length) continue;
    const canonicalAnchor = githubAnchor(sub.title);
    const mirrorId = `mirror-${sub.slug}`;
    const titleHtml = escHtml(sub.title);
    lines.push('');
    lines.push(`<h3 id="${mirrorId}" data-mirror="1" tabindex="-1">${titleHtml}</h3>`);
    lines.push(`<p class="mirror-provenance">Also in <a href="${subHref('software-reference', sub.slug, canonicalAnchor)}">Software Reference → ${titleHtml}</a></p>`);
    lines.push('');
    lines.push(...renderSoftwareTable(software, null));
  }
  return lines;
}

// Render one subsection block (H3 + software table + reference bullets).
// Factored out of renderSection so subsection drill-down pages reuse the exact
// same entry formatting. Returns an array of markdown lines (no H2, no mirror
// blocks, no trailing rule).
function renderSubsection(section, sub, sectionFile) {
  const lines = [];
  lines.push(`### ${escText(sub.title)}`);
  lines.push('');
  if (sub.description) {
    lines.push(escText(sub.description));
    lines.push('');
  }

  // Skip editorially deprecated entries.
  const rawEntries = loadSubEntries(sectionFile, sub.slug, section.slug);
  const active = alphaSort(rawEntries.filter(e => !e.deprecated));
  const software = active.filter(e => e.entry_type === 'software');
  const references = active.filter(e => e.entry_type !== 'software');

  const currentLoc = `${section.slug}/${sub.slug}`;

  if (software.length) {
    lines.push(...renderSoftwareTable(software, currentLoc));
  }

  if (references.length) {
    if (software.length) {
      lines.push('**Related:**');
    }
    for (const e of references) {
      const desc = e.description ? `. ${processDescription(e.description)}` : '';
      const pill = licensePill(e.license, e.entry_type);
      const seeAlso = seeAlsoLinks(e, currentLoc);
      const seeAlsoSuffix = seeAlso ? `<br>${seeAlso}` : '';
      lines.push(`- [${wrapEmoji(escText(e.name))}](${mdUrl(e.url)})${pill}${desc}${seeAlsoSuffix}`);
    }
    lines.push('');
  }
  return lines;
}

// Render a single subsection to a markdown string. Used by build-section-pages.js
// for /sections/<slug>/<sub-slug>/ drill-down pages. Returns '' if not found.
function renderSubsectionMarkdown(sectionFile, subSlug) {
  const section = catalog.loadSection(sectionFile);
  const sub = (section.subsections || []).find(s => s.slug === subSlug);
  if (!sub) return '';
  return renderSubsection(section, sub, sectionFile).join('\n');
}

function renderSection(section, sectionFile) {
  const lines = [];
  lines.push(`## ${escText(section.title)}`);
  lines.push('');
  if (section.description) {
    lines.push(escText(section.description));
    lines.push('');
  }

  for (const sub of section.subsections) {
    lines.push(...renderSubsection(section, sub, sectionFile));
  }

  // Round 3 §D: append mirrored Software Reference tables (collapsed by default).
  // Skipped on the canonical Software Reference section itself.
  if (section.slug !== 'software-reference') {
    lines.push(...renderMirrorBlocks(section.slug));
  }

  lines.push('---');
  lines.push('');
  return lines.join('\n');
}

function buildAwesomeList() {
  return catalog.loadAwesomeSources()
    .slice()
    .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }))
    .map(slug => `- [${slug}](https://github.com/${slug})`);
}

function footer() {
  const awesome = buildAwesomeList();
  return [
    '## Contributing',
    '',
    `[Contributions welcome!](${CONTRIBUTING_URL}) Please read the guidelines before submitting a pull request. Found a dead link or wrong price? [Report it](${REPO_URL}/issues/new?template=report-broken-link.yml).`,
    '',
    '## Attribution',
    '',
    '<details>',
    '<summary>Sources & contributors</summary>',
    '',
    'Curated by [Devanshu Tak](https://devanshutak.xyz).',
    '',
    'Built with help from:',
    '',
    '- [Houdini Nerd](https://discord.gg/E9zA9Ft) by Christopher Rutledge',
    '- [Best 3D Resources](https://annethai.notion.site/) by Anne Thai',
    '- [thetoolbox.art](https://thetoolbox.art/) (some entries sourced from here)',
    '- Community contributions via [GitHub](https://github.com/devanshutak25/3d-resources)',
    '- Compiled with the help of [Claude Code](https://claude.com/claude-code)',
    '',
    '**Automated ingest sources:**',
    '',
    '- [80 Level](https://80.lv)',
    '- [Gumroad](https://gumroad.com)',
    '- [itch.io](https://itch.io)',
    '- YouTube channels & playlists',
    '',
    '<details>',
    `<summary><strong>GitHub awesome-lists mined (${awesome.length})</strong></summary>`,
    '',
    ...awesome,
    '',
    '</details>',
    '',
    '</details>',
    ''
  ].join('\n');
}

// Markdown for one whole section (H2, subsections, mirror blocks, trailing rule).
function renderSectionFile(sectionFile) {
  return renderSection(catalog.loadSection(sectionFile), sectionFile);
}

// The whole catalog as one markdown document, for build-html.js.
function renderSite() {
  const sectionsFile = catalog.loadSections();
  let out = siteHeader() + buildToC(sectionsFile);
  for (const meta of sectionsFile.sections) {
    const full = path.join(catalog.DATA_DIR, meta.file);
    if (!fs.existsSync(full)) continue;
    out += renderSectionFile(meta.file);
  }
  return out + footer();
}

// ---- GitHub files: README.md index + catalog/ ------------------------------
// GitHub cuts a front-page README off at 512,000 bytes, so each section has its own file.

// "01-assets.yml" + "assets-libraries" → "01-assets-libraries.md"
function catalogFile(meta) {
  return `${meta.file.match(/^\d+/)[0]}-${meta.slug}.md`;
}

// One README block per section. The H2 text must stay the section title:
// links to README.md#<section> predate the split.
function readmeSection(meta) {
  const section = catalog.loadSection(meta.file);
  const href = `catalog/${catalogFile(meta)}`;
  const subs = section.subsections || [];
  const urls = new Set();
  for (const sub of subs) {
    for (const e of loadSubEntries(meta.file, sub.slug, section.slug)) {
      if (!e.deprecated) urls.add(e.url.toLowerCase());
    }
  }
  return [
    `## ${escText(section.title)}`,
    '',
    escText(section.description),
    '',
    `**[Open all ${urls.size} entries](${href})**`,
    '',
    ...subs.map(sub => {
      const n = getSubCounts().get(`${section.slug}/${sub.slug}`) || 0;
      return `- [${escText(sub.title)}](${href}#${githubAnchor(sub.title)}) (${n})`;
    }),
    '',
    ''
  ].join('\n');
}

// Map of repo-relative path → content for every generated markdown file.
function renderFiles() {
  setLinkMode('files');
  const { sections } = catalog.loadSections();
  const files = new Map();
  files.set('README.md', readmeHeader() + sections.map(readmeSection).join('') + '---\n\n' + footer());
  sections.forEach((meta, i) => {
    const prev = sections[i - 1], next = sections[i + 1];
    const nav = [
      prev && `[← ${escText(prev.title)}](${catalogFile(prev)})`,
      `[All sections](../README.md#${githubAnchor(meta.title)})`,
      next && `[${escText(next.title)} →](${catalogFile(next)})`
    ].filter(Boolean).join(' · ');
    const dir = `data/${meta.file.replace(/\.yml$/, '')}/`;
    const note = `<sub>Generated file. To change an entry, edit the YAML in [${dir}](../${dir}).</sub>`;
    files.set(`catalog/${catalogFile(meta)}`, `${nav}\n\n${note}\n\n${renderSectionFile(meta.file)}\n${nav}\n`);
  });
  return files;
}

// Writes README.md and catalog/ under root. catalog/ holds nothing but generated
// files, so it is emptied first: a renamed section leaves no stale file behind.
function writeFiles(root) {
  const files = renderFiles();
  const broken = brokenMdLinks(files);
  if (broken.length) throw new Error(`broken links in the generated markdown:\n  ${broken.join('\n  ')}`);
  fs.rmSync(path.join(root, 'catalog'), { recursive: true, force: true });
  fs.mkdirSync(path.join(root, 'catalog'));
  for (const [file, content] of files) fs.writeFileSync(path.join(root, file), content);
  console.log(`Wrote README.md + ${files.size - 1} catalog/ files`);
}

// Exported for reuse by build-section-pages.js (subsection pages) and
// lib/seo-pages.js (page enumeration). These are the canonical entry-loading +
// rendering helpers; reusing them keeps subsection pages identical to the main
// site and keeps SEO page counts in sync with what actually renders.
module.exports = {
  loadSubEntries,
  alphaSort,
  renderSoftwareTable,
  seeAlsoLinks,
  processDescription,
  licensePill,
  licenseCell,
  wrapEmoji,
  githubAnchor,
  renderSubsection,
  renderSubsectionMarkdown,
  renderSectionFile,
  renderSite,
  renderFiles,
  writeFiles,
  setLinkMode
};

if (require.main === module) {
  writeFiles(path.join(__dirname, '..'));
}
