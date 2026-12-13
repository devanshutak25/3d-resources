#!/usr/bin/env node
// Link checker: GET all URLs in data/*.yml, and read the start of each HTML page.
// Updates link-health fields. Editorial deprecation is changed only by review.
// Pages that look hijacked, parked or spammed (lib/page-signals.js) are only listed in the report.
// Writes to _maintenance/:
//   link-check-YYYY-MM-DD.md        every problem link
//   link-check-YYYY-MM-DD-issue.md  shortened copy that fits in a GitHub issue body
//
// Flags:
//   --dry-run              check and report, write nothing to data/
//   --only-missing         only entries with no url_status yet (new entries)
//   --status=a,b           only entries whose url_status is one of these
//
// Any non-OK or blocked result is retried once with a browser User-Agent and a longer
// timeout before it is reported: many CDNs/WAFs reject non-browser clients,
// which used to surface as false "broken" links (Brandfetch, IEEE, SourceForge).

const fs = require('fs');
const path = require('path');
const catalog = require('./lib/catalog');
const { isOtherSite, readHtml, pageSignals } = require('./lib/page-signals');

const CONCURRENCY = 16;
const TIMEOUT_MS = 15000;
const RETRY_TIMEOUT_MS = 30000;
const BROWSER_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
// GitHub rejects issue bodies over 65,536 characters. Six sections of this size fit.
const ISSUE_SECTION_CHARS = 10000;
const TODAY = new Date().toISOString().slice(0, 10);

// Release the socket: an unread body keeps the connection busy until GC.
async function discard(res) {
  try { if (res && res.body) await res.body.cancel(); } catch (e) { /* already closed */ }
}

async function check(url) {
  const first = await checkOnce(url, { timeout: TIMEOUT_MS });
  if ((first.status === 'ok' || first.status === 'redirect') && first.note !== 'bot-blocked') return first;
  const retry = await checkOnce(url, { timeout: RETRY_TIMEOUT_MS, headers: { 'User-Agent': BROWSER_UA, 'Accept': 'text/html,*/*' } });
  // The browser answer wins, unless it is only a timeout or server error.
  return retry.status === 'unreachable' ? first : retry;
}

async function checkOnce(url, { timeout, headers = {} }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow', signal: controller.signal, headers });
    const isPage = res.ok && res.status !== 202; // 202 is an empty bot challenge (AWS WAF)
    const html = isPage ? await readHtml(res) : null;
    await discard(res);
    clearTimeout(timer);
    if (isPage) {
      const signals = html === null ? [] : pageSignals(html, res.url);
      return { status: res.redirected ? 'redirect' : 'ok', code: res.status, finalUrl: res.url, signals };
    }
    if (res.status >= 300 && res.status < 400) return { status: 'redirect', code: res.status, finalUrl: res.url };
    // 202/401/403/405/429/451/999 = bot-block, auth wall, or rate-limit — URL is alive, just not readable.
    // Keep protected sites out of the broken-link report.
    if ([202, 401, 403, 405, 429, 451, 999].includes(res.status)) {
      return { status: 'ok', code: res.status, finalUrl: res.url, note: 'bot-blocked' };
    }
    if (res.status >= 500 || res.status === 408 || res.status === 425) {
      return { status: 'unreachable', code: res.status, finalUrl: res.url, error: `HTTP ${res.status} (temporary failure)` };
    }
    return { status: 'broken', code: res.status, finalUrl: res.url };
  } catch (e) {
    clearTimeout(timer);
    return { status: 'unreachable', error: (e.cause && e.cause.code) || e.message };
  } finally {
    // cancel() can leave the socket of a partly read body open, and node then never exits.
    controller.abort();
  }
}

async function pool(items, worker) {
  const results = new Array(items.length);
  let next = 0;
  const runners = new Array(Math.min(CONCURRENCY, items.length)).fill(0).map(async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await worker(items[i], i);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const onlyMissing = process.argv.includes('--only-missing');
  const statusArg = process.argv.find(a => a.startsWith('--status='));
  const onlyStatus = statusArg ? new Set(statusArg.slice('--status='.length).split(',')) : null;
  const updateFiles = !dryRun;

  const subTitle = new Map();
  for (const meta of catalog.loadSections().sections) {
    for (const s of catalog.loadSection(meta.file).subsections || []) {
      subTitle.set(`${meta.file}::${s.slug}`, s);
    }
  }
  const allEntries = [];
  for (const ie of catalog.iterEntries()) {
    if (onlyMissing && ie.entry.url_status) continue;
    if (onlyStatus && !onlyStatus.has(ie.entry.url_status)) continue;
    allEntries.push({
      entry: ie.entry,
      sub: subTitle.get(`${ie.sectionFile}::${ie.subSlug}`) || { slug: ie.subSlug },
      chunk: ie.chunk,
      metaFile: ie.sectionFile
    });
  }
  // Studio directories (data/studios/, data/game-studios/) get the same scan.
  for (const kind of catalog.STUDIO_KINDS || ['studios']) {
    for (const c of catalog.loadStudioChunks(kind)) {
      const chunk = { _path: `${kind}/${c.file}`, studioFile: c.file, studioKind: kind, studios: c.studios };
      for (const s of c.studios) {
        if (s.closed) continue; // nothing links to a closed studio's URL
        if (onlyMissing && s.url_status) continue;
        if (onlyStatus && !onlyStatus.has(s.url_status)) continue;
        allEntries.push({ entry: s, sub: { slug: kind }, chunk, metaFile: chunk._path });
        // Careers links have no status field: this copy is only for the report and is never saved.
        if (s.careers && s.careers !== s.url) {
          allEntries.push({ entry: { name: `${s.name} (careers)`, url: s.careers }, sub: { slug: kind }, chunk, metaFile: chunk._path });
        }
      }
    }
  }

  console.log(`Checking ${allEntries.length} URLs (concurrency ${CONCURRENCY}, timeout ${TIMEOUT_MS}ms)...`);

  let done = 0;
  const results = await pool(allEntries, async (item) => {
    const r = await check(item.entry.url);
    done++;
    if (done % 50 === 0) console.log(`  ${done}/${allEntries.length}`);
    return r;
  });

  const broken = [];
  const redirects = [];
  const unreachable = [];
  const suspicious = [];
  const blocked = [];

  for (let i = 0; i < allEntries.length; i++) {
    const item = allEntries[i];
    const r = results[i];
    const entry = item.entry;
    entry.url_last_verified = TODAY;
    entry.url_status = r.status;

    if (r.signals && r.signals.length) suspicious.push({ ...item, result: r });
    if (r.note === 'bot-blocked') blocked.push({ ...item, result: r });
    if (r.status === 'broken') {
      broken.push({ ...item, result: r });
    } else if (r.status === 'unreachable') {
      unreachable.push({ ...item, result: r });
    } else if (r.status === 'redirect') {
      redirects.push({ ...item, result: r });
    }
  }

  if (updateFiles) {
    // Mutations were done in-place on entry refs into each chunk; save touched chunks.
    const touched = new Map(); // chunk._path → chunk
    for (const item of allEntries) touched.set(item.chunk._path, item.chunk);
    for (const chunk of touched.values()) {
      if (chunk.studioFile) catalog.saveStudioChunk(chunk.studioFile, chunk.studios, chunk.studioKind);
      else catalog.saveChunk(chunk);
    }
  }

  // Write reports
  const reportDir = path.join(__dirname, '..', '_maintenance');
  fs.mkdirSync(reportDir, { recursive: true });
  const reportPath = path.join(reportDir, `link-check-${TODAY}.md`);
  const groups = { suspicious, broken, redirects, unreachable, blocked };
  fs.writeFileSync(reportPath, buildReport(allEntries.length, groups));
  fs.writeFileSync(reportPath.replace(/\.md$/, '-issue.md'), buildReport(allEntries.length, groups, ISSUE_SECTION_CHARS));
  console.log(`\nReport → ${reportPath}`);
  console.log(`Suspicious: ${suspicious.length} | Broken: ${broken.length} | Unreachable: ${unreachable.length} | Redirects: ${redirects.length} | Blocked: ${blocked.length}`);
}

// With maxChars, each section stops at that size and says how many rows it left out.
function buildReport(total, { suspicious, broken, redirects, unreachable, blocked }, maxChars = Infinity) {
  // Suspicious and redirect targets are in code style, so the report does not link to a harmful page.
  const name = (x) => x.entry.name + (x.entry.deprecated ? ' (already deprecated)' : '');
  const where = (x) => `in \`${x.metaFile}\` :: \`${x.sub.slug}\``;
  const redirectRow = (r) => `- ${name(r)}: ${r.entry.url} → \`${r.result.finalUrl}\``;
  const offSite = redirects.filter(r => isOtherSite(r.entry.url, r.result.finalUrl));
  const sameSite = redirects.filter(r => !offSite.includes(r));
  const sections = [
    ['Suspicious: automatic guess, needs human review', suspicious.map(s =>
      `- **${name(s)}**: \`${s.entry.url}\` (${s.result.signals.join('; ')}) ${where(s)}`)],
    ['Broken: needs human review', broken.map(b =>
      `- **${name(b)}**: ${b.entry.url} (HTTP ${b.result.code}) ${where(b)}`)],
    ['Redirects to a different domain (moved, sold or hijacked: check each)', offSite.map(redirectRow)],
    ['Unreachable (may be transient: network or timeout)', unreachable.map(u =>
      `- ${name(u)}: ${u.entry.url} (${u.result.error})`)],
    ['Redirects on the same domain (consider updating URL)', sameSite.map(redirectRow)],
    ['Blocked (site refuses automated checks, page not verified)', blocked.map(b =>
      `- ${name(b)}: ${b.entry.url} (HTTP ${b.result.code})`)]
  ];

  const lines = [
    `# Link check: ${TODAY}`,
    '',
    `- Total URLs: ${total}`,
    `- OK: ${total - broken.length - redirects.length - unreachable.length - blocked.length}`,
    `- Blocked, stored as ok: ${blocked.length}`,
    `- Redirects: ${redirects.length} (${offSite.length} to a different domain)`,
    `- Unreachable: ${unreachable.length}`,
    `- **Broken (needs review): ${broken.length}**`,
    `- **Suspicious (needs review, also counted above): ${suspicious.length}**`,
    ''
  ];
  for (const [title, rows] of sections) {
    if (!rows.length) continue;
    lines.push(`## ${title}`, '');
    let shown = 0;
    for (let size = 0; shown < rows.length; shown++) {
      size += rows[shown].length + 1;
      if (size > maxChars) break;
      lines.push(rows[shown]);
    }
    if (shown < rows.length) lines.push(`- ${rows.length - shown} of ${rows.length} not shown. Full list: \`link-check-${TODAY}.md\``);
    lines.push('');
  }
  return lines.join('\n');
}

main().catch(e => { console.error(e); process.exit(1); });
