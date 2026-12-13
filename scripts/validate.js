#!/usr/bin/env node
// Validates all data/*.yml against schema + vocab + duplicate checks.
// Exits non-zero on any failure. Used by CI.

const yaml = require('js-yaml');
const fs = require('fs');
const path = require('path');
const Ajv = require('ajv/dist/2020');
const addFormats = require('ajv-formats');
const { marked } = require('marked');
const catalog = require('./lib/catalog');
const { unsafeLinks } = require('./lib/html-safe');

const SCHEMA_PATH = path.join(__dirname, '..', 'schema', 'entry.schema.json');
const VOCAB_PATH = path.join(__dirname, '..', 'schema', 'vocab.yml');

const errors = [];
const warnings = [];

function loadYaml(p) {
  return yaml.load(fs.readFileSync(p, 'utf8'));
}

function validateSchema() {
  const ajv = new Ajv({ allErrors: true, strict: false });
  addFormats(ajv);
  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const validate = ajv.compile(schema);

  for (const { sectionFile, subSlug, entry } of catalog.iterEntries()) {
    if (!validate(entry)) {
      for (const err of validate.errors) {
        errors.push(`${sectionFile} :: ${subSlug} :: ${entry.name || entry.url}: ${err.instancePath} ${err.message}`);
      }
    }
  }
}

function validateVocab() {
  const vocab = loadYaml(VOCAB_PATH);
  const controlled = {
    license: new Set([...vocab.license, null]),
    entry_type: new Set(vocab.entry_type),
    workflow: new Set(vocab.workflow),
    output: new Set(vocab.output),
    platform: new Set(vocab.platform),
    skill: new Set(vocab.skill)
  };
  const techVocab = new Set(vocab.tech);

  const techSeen = new Set();
  for (const { sectionFile, subSlug, entry } of catalog.iterEntries()) {
    const loc = `${sectionFile} :: ${subSlug} :: ${entry.name}`;
    if (entry.license !== undefined && !controlled.license.has(entry.license)) {
      errors.push(`${loc}: unknown license "${entry.license}"`);
    }
    if (entry.entry_type && !controlled.entry_type.has(entry.entry_type)) {
      errors.push(`${loc}: unknown entry_type "${entry.entry_type}"`);
    }
    if (entry.tags) {
      for (const group of ['workflow', 'output', 'platform', 'skill']) {
        for (const v of entry.tags[group] || []) {
          if (!controlled[group].has(v)) {
            errors.push(`${loc}: unknown ${group} tag "${v}"`);
          }
        }
      }
      for (const v of entry.tags.tech || []) {
        techSeen.add(v);
        if (!techVocab.has(v)) {
          warnings.push(`${loc}: tech tag "${v}" not in vocab.yml (freeform allowed but consider adding)`);
        }
      }
    }
  }
}

// A period price with no currency, or a bare ".99" amount, usually means a shell ate
// "$1x" during an edit (2026-10-05: "Studio 9/mo"). Warning only: some prices are genuinely odd.
const PERIOD_PRICE = /\d\s*\/\s*(mo|month|yr|year)\b/i;
const CURRENCY = /[$€£¥₹]|\b(USD|EUR|GBP|INR|JPY|CAD|AUD)\b/;
const BARE_CENTS = /(^|[^\d$€£¥₹])\.\d\d\b/;

function validatePricing() {
  for (const { sectionFile, subSlug, entry } of catalog.iterEntries()) {
    const p = entry.pricing;
    if (typeof p !== 'string') continue;
    if ((PERIOD_PRICE.test(p) && !CURRENCY.test(p)) || BARE_CENTS.test(p)) {
      warnings.push(`${sectionFile} :: ${subSlug} :: ${entry.name}: pricing "${p}" looks like a lost currency sign`);
    }
  }
}

// Any entry text can reach markdown, so a script link is an error in every field.
function validateTextLinks() {
  for (const { sectionFile, subSlug, entry } of catalog.iterEntries()) {
    for (const text of Object.values(entry).flat()) {
      if (typeof text !== 'string') continue;
      for (const href of unsafeLinks(marked, text)) {
        errors.push(`${sectionFile} :: ${subSlug} :: ${entry.name || entry.url}: unsafe link target "${href}"`);
      }
    }
  }
}

// Optional editorial SEO fields on subsection objects in data/NN-<section>.yml (project.md §4).
function validateSeoFields() {
  for (const meta of catalog.loadSections().sections) {
    const sec = catalog.loadSection(meta.file);
    // Both reach headings, the contents list and links: no markup, and the build needs the description.
    for (const [loc, row] of [[meta.file, sec], ...(sec.subsections || []).map(s => [`${meta.file} :: ${s.slug}`, s])]) {
      for (const k of ['title', 'description']) {
        if (typeof row[k] !== 'string' || !row[k].trim() || row[k].includes('<')) errors.push(`${loc}: ${k} must be non-empty text without "<"`);
      }
    }
    for (const sub of sec.subsections || []) {
      const loc = `${meta.file} :: ${sub.slug}`;
      for (const k of ['seo_title', 'intro']) {
        if (sub[k] === undefined) continue;
        if (typeof sub[k] !== 'string' || !sub[k].trim()) { errors.push(`${loc}: ${k} must be a non-empty string`); continue; }
        if (BANNED.test(sub[k])) errors.push(`${loc}: ${k} breaks writing rules (em-dash or banned phrase)`);
      }
      if (typeof sub.seo_title === 'string' && sub.seo_title.length > 60) errors.push(`${loc}: seo_title over 60 chars`);
      if (sub.picks === undefined) continue;
      if (!Array.isArray(sub.picks) || sub.picks.some(u => typeof u !== 'string' || !/^https?:\/\//.test(u))) {
        errors.push(`${loc}: picks must be a list of entry URLs`);
        continue;
      }
      const urls = new Set(require('./render').loadSubEntries(meta.file, sub.slug, sec.slug).map(e => normalizeUrl(e.url)));
      for (const u of sub.picks) if (!urls.has(normalizeUrl(u))) warnings.push(`${loc}: pick ${u} is not an entry in this subsection`);
    }
  }
}

function validateDuplicates() {
  // Cross-section duplicates of the same URL are storage errors after the
  // canonical+mirror migration. The canonical entry should live in one chunk
  // and surface elsewhere via dual_listed_in: ["<section>/<sub>", ...].
  const urlMap = new Map();
  const fileToSlug = new Map();
  const slugToFile = new Map();
  const validSubs = new Set(); // "<section-slug>/<sub-slug>"
  for (const meta of catalog.loadSections().sections) {
    const sec = catalog.loadSection(meta.file);
    fileToSlug.set(meta.file, sec.slug);
    slugToFile.set(sec.slug, meta.file);
    for (const sub of sec.subsections || []) validSubs.add(`${sec.slug}/${sub.slug}`);
  }
  for (const { sectionFile, subSlug, entry } of catalog.iterEntries()) {
    const url = normalizeUrl(entry.url);
    if (!urlMap.has(url)) urlMap.set(url, []);
    urlMap.get(url).push({
      section: fileToSlug.get(sectionFile),
      subsection: subSlug,
      name: entry.name,
      dual_listed_in: entry.dual_listed_in || [],
      file: sectionFile
    });
    // Validate dual_listed_in paths exist
    for (const p of entry.dual_listed_in || []) {
      if (!validSubs.has(p)) {
        errors.push(`${sectionFile} :: ${subSlug} :: ${entry.name}: dual_listed_in "${p}" is not a valid <section-slug>/<sub-slug>`);
      }
      const [secSlug, subOnly] = String(p).split('/');
      if (secSlug === fileToSlug.get(sectionFile) && subOnly === subSlug) {
        warnings.push(`${sectionFile} :: ${subSlug} :: ${entry.name}: dual_listed_in references its own primary slot`);
      }
    }
  }
  for (const [url, places] of urlMap) {
    if (places.length < 2) continue;
    // The renderer keeps one row per URL in a subsection, so a repeat never shows up.
    const subs = places.map(p => `${p.section}/${p.subsection}`);
    const repeated = subs.find((s, i) => subs.indexOf(s) !== i);
    if (repeated) errors.push(`${url}: listed more than once in ${repeated}`);
    const sectionSlugs = new Set(places.map(p => p.section));
    if (sectionSlugs.size < 2) continue; // same-section dupes are intentional
    warnings.push(`${url}: stored in ${places.length} chunks across sections [${[...sectionSlugs].join(', ')}] — consolidate to one canonical + dual_listed_in mirrors`);
  }
}

const { canonicalUrl: normalizeUrl } = require('./lib/canonical-url');

// Studios directory (data/studios/). Own schema; country must be in the closed
// COUNTRY_REGION list; descriptions follow the CLAUDE.md writing rules.
const BANNED = /—|\b(comprehensive|robust|powerful|seamless(ly)?|leverag(e|es|ed|ing)|utiliz(e|es|ed|ing)|cutting-edge|state-of-the-art|the ultimate|game-changing|unleash)\b|\b(and more|and beyond|and so much more)\.?$/i;

// data/studios/ (studio.schema.json) and data/game-studios/ (game-studio.schema.json). A URL may
// appear in only one of the two directories.
const STUDIO_SCHEMAS = { 'studios': 'studio.schema.json', 'game-studios': 'game-studio.schema.json' };

function validateStudios() {
  const { COUNTRY_REGION, closedYearError } = require('./lib/studios');
  const ajv = new Ajv({ allErrors: true, strict: false });
  addFormats(ajv);
  const urls = new Map();
  for (const kind of catalog.STUDIO_KINDS) {
    const validate = ajv.compile(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'schema', STUDIO_SCHEMAS[kind]), 'utf8')));
    const names = new Map();
    for (const { file, studios } of catalog.loadStudioChunks(kind)) {
      for (const s of studios) {
        const loc = `${kind}/${file} :: ${s.name || s.url}`;
        if (!validate(s)) {
          for (const err of validate.errors) errors.push(`${loc}: ${err.instancePath} ${err.message}`);
        }
        for (const p of [s.hq, ...(s.offices || [])]) {
          if (p && p.country && !COUNTRY_REGION[p.country]) errors.push(`${loc}: unknown country "${p.country}" (add it to scripts/lib/studios.js)`);
        }
        if (BANNED.test(s.description || '')) errors.push(`${loc}: description breaks writing rules (em-dash or banned phrase)`);
        const closedError = closedYearError(s);
        if (closedError) errors.push(`${loc}: ${closedError}`);
        const u = normalizeUrl(s.url);
        if (urls.has(u)) errors.push(`${loc}: duplicate url (also ${urls.get(u)})`);
        urls.set(u, loc);
        const n = String(s.name || '').toLowerCase();
        if (names.has(n)) warnings.push(`${loc}: duplicate name (also ${names.get(n)})`);
        names.set(n, loc);
      }
    }
  }
}

function main() {
  errors.push(...catalog.layoutErrors());
  validateSchema();
  validateVocab();
  validateDuplicates();
  validatePricing();
  validateTextLinks();
  validateSeoFields();
  validateStudios();

  if (warnings.length) {
    console.log(`\n⚠ Warnings (${warnings.length}):`);
    warnings.forEach(w => console.log('  ' + w));
  }
  if (errors.length) {
    console.error(`\n✗ Errors (${errors.length}):`);
    errors.forEach(e => console.error('  ' + e));
    process.exit(1);
  }
  console.log(`\n✓ Validation passed. ${warnings.length} warnings.`);
}

main();
