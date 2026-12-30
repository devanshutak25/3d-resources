// Catalog — single seam over the chunked data/ tree.
// All scripts read/write data/ through this module. See ADR-0001.

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const CHUNK_CAP = 50;

function loadYaml(p) {
  return yaml.load(fs.readFileSync(p, 'utf8'));
}

function dumpYaml(obj) {
  return yaml.dump(obj, { lineWidth: -1, noRefs: true });
}

function loadSections() {
  return loadYaml(path.join(DATA_DIR, 'sections.yml'));
}

function sectionFileFromSlug(slug) {
  const sections = loadSections();
  const meta = sections.sections.find(s => s.slug === slug);
  if (!meta) throw new Error(`Unknown section slug: ${slug}`);
  return meta.file;
}

function loadSection(slugOrFile) {
  const sections = loadSections();
  let meta = sections.sections.find(s => s.slug === slugOrFile || s.file === slugOrFile);
  if (!meta) throw new Error(`Unknown section: ${slugOrFile}`);
  const section = loadYaml(path.join(DATA_DIR, meta.file));
  return { ...section, _file: meta.file };
}

function chunkDir(sectionFile, subSlug) {
  return path.join(DATA_DIR, sectionFile.replace(/\.yml$/, ''), subSlug);
}

function chunkPath(sectionFile, subSlug, filename) {
  return path.join(chunkDir(sectionFile, subSlug), filename);
}

function chunkId(sectionFile, subSlug, filename) {
  // e.g. "01-assets/asset-marketplaces/01-asset-marketplaces"
  const sectionDir = sectionFile.replace(/\.yml$/, '');
  return `${sectionDir}/${subSlug}/${filename.replace(/\.yml$/, '')}`;
}

function parseChunkId(id) {
  // returns {sectionFile, subSlug, filename}
  const parts = id.split('/');
  if (parts.length !== 3) throw new Error(`Bad chunk id: ${id}`);
  const [sectionDir, subSlug, base] = parts;
  return {
    sectionFile: `${sectionDir}.yml`,
    subSlug,
    filename: `${base}.yml`
  };
}

function listChunkFiles(sectionFile, subSlug) {
  const dir = chunkDir(sectionFile, subSlug);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.yml')).sort();
}

function* listChunks() {
  const sections = loadSections();
  for (const meta of sections.sections) {
    const sectionPath = path.join(DATA_DIR, meta.file);
    if (!fs.existsSync(sectionPath)) continue;
    const section = loadYaml(sectionPath);
    for (const sub of section.subsections || []) {
      for (const filename of listChunkFiles(meta.file, sub.slug)) {
        yield {
          id: chunkId(meta.file, sub.slug, filename),
          sectionFile: meta.file,
          sectionSlug: section.slug,
          subSlug: sub.slug,
          filename
        };
      }
    }
  }
}

function loadChunkAt(sectionFile, subSlug, filename) {
  const p = chunkPath(sectionFile, subSlug, filename);
  const raw = loadYaml(p) || {};
  return {
    id: chunkId(sectionFile, subSlug, filename),
    sectionFile,
    subSlug,
    filename,
    entries: raw.entries || [],
    _path: p
  };
}

function loadChunk(id) {
  const { sectionFile, subSlug, filename } = parseChunkId(id);
  return loadChunkAt(sectionFile, subSlug, filename);
}

function saveChunk(chunk) {
  if (!chunk._path) throw new Error('saveChunk: chunk missing _path');
  const tmp = chunk._path + '.tmp';
  fs.writeFileSync(tmp, dumpYaml({ entries: chunk.entries }));
  fs.renameSync(tmp, chunk._path);
}

function* iterChunks() {
  for (const ref of listChunks()) {
    yield loadChunkAt(ref.sectionFile, ref.subSlug, ref.filename);
  }
}

function* iterEntries() {
  for (const chunk of iterChunks()) {
    for (const entry of chunk.entries) {
      yield {
        sectionFile: chunk.sectionFile,
        subSlug: chunk.subSlug,
        chunk,
        entry
      };
    }
  }
}

function appendEntry(sectionSlug, subSlug, entry) {
  entry = { ...entry, added_at: entry.added_at || new Date().toISOString() };
  const sectionFile = sectionFileFromSlug(sectionSlug);
  const files = listChunkFiles(sectionFile, subSlug);
  let target;
  if (files.length === 0) {
    const filename = `01-${subSlug}.yml`;
    const dir = chunkDir(sectionFile, subSlug);
    fs.mkdirSync(dir, { recursive: true });
    target = {
      id: chunkId(sectionFile, subSlug, filename),
      sectionFile, subSlug, filename,
      entries: [entry],
      _path: chunkPath(sectionFile, subSlug, filename)
    };
  } else {
    const lastFile = files[files.length - 1];
    const last = loadChunkAt(sectionFile, subSlug, lastFile);
    if (last.entries.length < CHUNK_CAP) {
      last.entries.push(entry);
      target = last;
    } else {
      const filename = `${nextChunkNumber(files)}-${subSlug}.yml`;
      target = {
        id: chunkId(sectionFile, subSlug, filename),
        sectionFile, subSlug, filename,
        entries: [entry],
        _path: chunkPath(sectionFile, subSlug, filename)
      };
    }
  }
  saveChunk(target);
  return target;
}

// Highest existing number + 1, never a count: with a gap in the numbering a count names a file that exists.
function nextChunkNumber(files) {
  return String(Math.max(0, ...files.map(f => parseInt(f, 10) || 0)) + 1).padStart(2, '0');
}

// Layout mistakes that hide data: the iterators above only read declared folders, *.yml names
// and the entries:/studios: key, and skip everything else without a word. Used by validate.js.
function layoutErrors() {
  const errors = [];
  const list = (...parts) => {
    const dir = path.join(DATA_DIR, ...parts);
    return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => !f.startsWith('.')) : [];
  };
  const checkFile = (dir, slug, filename, key) => {
    const loc = `${dir}/${filename}`;
    if (!/^\d{2,}-/.test(filename) || filename.replace(/^\d+-/, '') !== `${slug}.yml`) {
      errors.push(`${loc}: never read, file name must be NN-${slug}.yml`);
      return;
    }
    const doc = loadYaml(path.join(DATA_DIR, dir, filename)) || {};
    if (!Array.isArray(doc[key]) || Object.keys(doc).length !== 1) {
      errors.push(`${loc}: must hold one "${key}:" list and nothing else`);
    } else if (doc[key].length > CHUNK_CAP) {
      errors.push(`${loc}: ${doc[key].length} ${key} (cap ${CHUNK_CAP})`);
    }
  };

  const known = new Set(['sections.yml', 'aliases.yml', 'awesome-sources.yml', ...STUDIO_KINDS]);
  for (const { file } of loadSections().sections) {
    const sectionDir = file.replace(/\.yml$/, '');
    known.add(file).add(sectionDir);
    const subs = loadSection(file).subsections || [];
    for (const name of list(sectionDir)) {
      if (!subs.some(s => s.slug === name)) errors.push(`${sectionDir}/${name}: never read, not a subsection declared in ${file}`);
    }
    for (const sub of subs) {
      const files = list(sectionDir, sub.slug);
      for (const f of files) checkFile(`${sectionDir}/${sub.slug}`, sub.slug, f, 'entries');
    }
  }
  for (const kind of STUDIO_KINDS) for (const f of list(kind)) checkFile(kind, kind, f, 'studios');
  for (const name of list()) if (!known.has(name)) errors.push(`${name}: never read, not declared in sections.yml`);
  return errors;
}

// Optional top-level data files (not part of the section/chunk tree).
function loadOptional(file, key, fallback) {
  const p = path.join(DATA_DIR, file);
  if (!fs.existsSync(p)) return fallback;
  const doc = loadYaml(p);
  return (doc && doc[key]) || fallback;
}

// Count each source row once, including deprecated entries. Cross-listings
// and the two studio directories do not add to the catalog total.
function catalogCounts() {
  let total = 0, deprecated = 0;
  for (const { entry } of iterEntries()) {
    total++;
    if (entry.deprecated) deprecated++;
  }
  return { total, deprecated };
}

function publicCountLabel() {
  return catalogCounts().total.toLocaleString('en-US');
}

// { alias: canonicalName } for search (data/aliases.yml).
function loadAliases() {
  return loadOptional('aliases.yml', 'aliases', {});
}

// ['owner/repo', ...] awesome-lists credited in the README (data/awesome-sources.yml).
function loadAwesomeSources() {
  return loadOptional('awesome-sources.yml', 'sources', []);
}

// Studio directories: data/<kind>/NN-<kind>.yml, each { studios: [...] }, <= CHUNK_CAP.
// kind 'studios' = /studios/ (production studios), 'game-studios' = /game-studios/ (game developers).
// Separate from the section/chunk tree (not catalog entries).
const STUDIO_KINDS = ['studios', 'game-studios'];
const STUDIOS_DIR = path.join(DATA_DIR, 'studios');

function studioDir(kind) {
  if (!STUDIO_KINDS.includes(kind)) throw new Error(`Unknown studio kind: ${kind}`);
  return path.join(DATA_DIR, kind);
}

function listStudioFiles(kind = 'studios') {
  const dir = studioDir(kind);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith(`-${kind}.yml`) && /^\d+-/.test(f)).sort();
}

// [{ file, studios }] in file order.
function loadStudioChunks(kind = 'studios') {
  return listStudioFiles(kind).map(file => ({
    file,
    studios: (loadYaml(path.join(studioDir(kind), file)) || {}).studios || []
  }));
}

function loadStudios(kind = 'studios') {
  return loadStudioChunks(kind).flatMap(c => c.studios);
}

function saveStudioChunk(file, studios, kind = 'studios') {
  const dir = studioDir(kind);
  fs.mkdirSync(dir, { recursive: true });
  const p = path.join(dir, file);
  fs.writeFileSync(p + '.tmp', dumpYaml({ studios }));
  fs.renameSync(p + '.tmp', p);
}

function appendStudio(studio, kind = 'studios') {
  studio = { ...studio, added_at: studio.added_at || new Date().toISOString() };
  const chunks = loadStudioChunks(kind);
  const last = chunks[chunks.length - 1];
  if (last && last.studios.length < CHUNK_CAP) {
    last.studios.push(studio);
    saveStudioChunk(last.file, last.studios, kind);
    return last.file;
  }
  const file = `${nextChunkNumber(chunks.map(c => c.file))}-${kind}.yml`;
  saveStudioChunk(file, [studio], kind);
  return file;
}

// Entries named by a section's `featured` list in sections.yml, matched on the exact
// name anywhere in the catalog (most featured software lives in Software Reference).
let _byName = null;
function featuredEntries(meta) {
  if (!_byName) {
    _byName = new Map();
    for (const { entry } of iterEntries()) {
      const k = String(entry.name || '').toLowerCase();
      if (!entry.deprecated && !_byName.has(k)) _byName.set(k, entry);
    }
  }
  return (meta.featured || []).map(n => _byName.get(String(n).toLowerCase())).filter(Boolean);
}

module.exports = {
  CHUNK_CAP,
  STUDIOS_DIR,
  STUDIO_KINDS,
  loadStudioChunks,
  loadStudios,
  saveStudioChunk,
  appendStudio,
  DATA_DIR,
  loadSections,
  loadSection,
  listChunks,
  loadChunk,
  saveChunk,
  iterChunks,
  iterEntries,
  featuredEntries,
  appendEntry,
  layoutErrors,
  loadAliases,
  loadAwesomeSources,
  catalogCounts, publicCountLabel
};
