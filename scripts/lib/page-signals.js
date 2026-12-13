// Hints that a page was hijacked, parked or spammed, for the link-check report.
// A hint asks a person to look. It never changes url_status or `deprecated`.
// Pages are read as text and matched with regexes; nothing in them is executed.
// Tag patterns use [^<>], not [^>]: otherwise a page of repeated "<" takes minutes and blocks every timeout.

// Enough to catch links injected in the footer. The rest of the page is not downloaded.
const MAX_BYTES = 512 * 1024;

// Whole words only: "cialis" also sits inside the French "spécialisée".
const SPAM_WORD = /(?<![\p{L}\p{N}])(?:casinos?|gacor|togel|slot online|online slots?|sportsbook|bahis|casibom|bookmakers?|baccarat|gampang menang|viagra|cialis|kamagra|steroids|payday loans?|replica watches|казино|букмекер|пин[ -]?ап|카지노|바카라|토토사이트|カジノ|博彩|赌场|娱乐城|สล็อต|บาคาร่า|คาสิโน)(?![\p{L}\p{N}])/iu;
// Host names run words together, so these match anywhere in the host.
const SPAM_HOST = /casino|kasyno|gacor|togel|sbobet|casibom|jojobet|1xbet|mostbet|melbet|vavada|pharmac|viagra|(?<!a)steroid|royalreels/i;
const PARKED = /["'][^"'\s]{0,80}\/lander\b|sedoparking|parkingcrew|bodis\.com|parklogic|window\.park\b|domain (?:name )?is (?:available )?for sale|this domain (?:may be|is) (?:for sale|available)|buy this domain|domain (?:has )?expired|[-|] domain reserved|(?:web ?page|domain) is parked|domain parking/i;
// An inline style that puts a block far off screen or shrinks its text to nothing.
const HIDDEN_BLOCK = /<(div|p|span|ul|section)\b[^>]{0,300}?style\s*=\s*["'][^"'>]{0,300}?(?:(?:left|top|text-indent)\s*:\s*-\d{4,}px|font-size\s*:\s*0(?:px)?\s*[;"'])[^>]{0,300}>([\s\S]{0,3000})/gi;
const OFF_SITE_LINK = /<a\s[^<>]{0,500}?href\s*=\s*["']?(https?:[^"'\s<>]{1,500})[^<>]{0,1000}>([^<]{0,200})/gi;

// shortcut: short list of two-part suffixes, use the Public Suffix List if flags get noisy.
const TWO_PART_SUFFIX = /\.(?:co|com|net|org|gov|edu|ac|or|ne|go|gob)\.[a-z]{2}$/;

function registrableDomain(url) {
  let host;
  try { host = new URL(url).hostname; } catch { return ''; }
  return host.split('.').slice(TWO_PART_SUFFIX.test(host) ? -3 : -2).join('.');
}

function isOtherSite(from, to) {
  const a = registrableDomain(from), b = registrableDomain(to);
  return Boolean(a && b && a !== b);
}

// Reads at most MAX_BYTES of an HTML response. Returns null for other content types.
async function readHtml(res) {
  if (!res.body || !/html/i.test(res.headers.get('content-type') || '')) return null;
  const chunks = [];
  let size = 0;
  try {
    for await (const chunk of res.body) {
      chunks.push(chunk);
      size += chunk.length;
      if (size >= MAX_BYTES) break; // leaving the loop cancels the stream
    }
  } catch (e) {
    if (!size) return null; // timeout or reset before any content: nothing to judge
  }
  return Buffer.concat(chunks).subarray(0, MAX_BYTES).toString('utf8');
}

// Returns short reasons. They quote only words from the lists above and host names, never page text.
function pageSignals(html, pageUrl) {
  const reasons = [];
  const offSiteLinks = (text) => [...text.matchAll(OFF_SITE_LINK)].filter(m => isOtherSite(pageUrl, m[1]));

  if (PARKED.test(html)) reasons.push('parked or for-sale page');

  const title = (html.match(/<title[^>]{0,200}>([^<]{0,500})/i) || [])[1] || '';
  const titleWord = title.match(SPAM_WORD);
  if (titleWord) reasons.push(`spam word in title: "${titleWord[0].toLowerCase()}"`);

  const spamLinks = offSiteLinks(html)
    .map(m => m[2].match(SPAM_WORD) || new URL(m[1]).hostname.match(SPAM_HOST))
    .filter(Boolean);
  if (spamLinks.length) reasons.push(`off-site spam links: ${spamLinks.length}, such as "${spamLinks[0][0].toLowerCase()}"`);

  let hidden = 0;
  for (const [, tag, after] of html.matchAll(HIDDEN_BLOCK)) {
    hidden += offSiteLinks(after.split(new RegExp(`</${tag}`, 'i'))[0]).length;
  }
  if (hidden) reasons.push(`off-site links hidden from view: ${hidden}`);

  const refresh = html.match(/<meta[^>]{0,200}http-equiv\s*=\s*["']?refresh[^>]{0,200}?url\s*=\s*["']?(https?:[^"'\s>]{1,500})/i);
  // Short pages only: a full page can mention location.href in code that never runs on load.
  const script = html.length < 5000
    && html.match(/\blocation(?:\.href\s*=|\s*=|\.replace\(|\.assign\()\s*["'](https?:[^"']{1,500})/);
  const jump = (refresh || script || [])[1];
  if (isOtherSite(pageUrl, jump)) reasons.push(`page jumps to ${new URL(jump).hostname}`);

  if (!title.trim() && !/<(?:script|i?frame|img|svg|object|embed|video|canvas)\b|http-equiv\s*=\s*["']?refresh/i.test(html)
    && !html.replace(/<style\b[^<>]*>[^<]*|<[^<>]*>/gi, '').trim()) reasons.push('empty page');

  return reasons;
}

module.exports = { MAX_BYTES, registrableDomain, isOtherSite, readHtml, pageSignals };
