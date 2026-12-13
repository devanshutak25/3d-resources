#!/usr/bin/env node
// Emit /privacy/. The text describes what assets/js/analytics.js and the page shells
// really load, so a change there needs a change here (and a new UPDATED date).

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { pageShell, SITE_URL, REPO_URL } = require('./lib/page-shell');

const UPDATED = '2026-12-13'; // also the sitemap <lastmod>
const EMAIL = '3dresources@devanshutak.xyz'; // same contact as SECURITY.md

const canonicalUrl = `${SITE_URL}/privacy/`;
const pageTitle = 'Privacy · 3D Resources';
const desc = 'What this site records when you visit, where that data goes, and how to turn it off.';

const htmlBody = `<h1>Privacy</h1>
      <p>${desc} Text last changed ${UPDATED}.</p>

      <h2>In short</h2>
      <ul>
        <li>There are no accounts, and no form asks for your name or email.</li>
        <li>The site uses Mixpanel to record visits, including session recordings. This starts after the page loads, without asking you first.</li>
        <li>If your browser sends the Global Privacy Control signal, Mixpanel does not load at all.</li>
      </ul>

      <h2>What Mixpanel records</h2>
      <p>The Mixpanel script runs on every page except the graph view and the "page not found" page. It loads from <code>mp.devanshutak.xyz</code>, which passes the data on to Mixpanel. The session recorder loads from <code>cdn.mxpnl.com</code>, a Mixpanel address. They record:</p>
      <ul>
        <li><strong>Page views:</strong> page address and title, time, the site you came from, browser, operating system and screen size.</li>
        <li><strong>Actions:</strong> clicks, scrolling, and which form fields you change.</li>
        <li><strong>Links you open:</strong> the address, with the name, type and license of the resource or the name of the studio.</li>
        <li><strong>Filters:</strong> which ones you turn on or off.</li>
        <li><strong>Searches:</strong> the words you type, as readable text, with the number of results. The words are also part of the page address, such as <code>/?q=hdri</code>. Do not type anything private into the search box.</li>
        <li><strong>Session recordings:</strong> recording is on for every visit. A recording replays the page layout, mouse movement, clicks and scrolling, and includes browser console messages. Page text and typed text show as asterisks, and images are left out. Page and link addresses stay readable, and those can contain your search words.</li>
      </ul>
      <p>Like any web request, these carry your IP address. Mixpanel's default setting is on, which lets it work out a rough location from that address.</p>
      <p>The data shows which resources people open and which searches find nothing.</p>

      <h2>Cookie and browser storage</h2>
      <ul>
        <li>Mixpanel sets one cookie, named <code>mp_</code>, then a project code, then <code>_mixpanel</code>. It lasts 365 days. It holds a random ID for your browser and the site you first came from. It is set for <code>devanshutak.xyz</code>, so other sites on that domain receive it too.</li>
        <li>Mixpanel also uses your browser's local storage, session storage and IndexedDB for a tab ID and for data it has not sent yet.</li>
        <li>The graph view saves one value in local storage, to remember that you closed its introduction.</li>
      </ul>

      <h2>Cloudflare</h2>
      <p>Cloudflare hosts this site, so it handles every request, including your IP address. It also adds its own analytics script, from <code>static.cloudflareinsights.com</code>, to pages it serves. That script reports page views and loading speed to Cloudflare. The Global Privacy Control check on this site does not cover it. A content blocker can.</p>

      <h2>Other services</h2>
      <p>Your browser also contacts these services to show the pages, and each one receives your IP address:</p>
      <ul>
        <li>Fonts: Google Fonts and Fontshare.</li>
        <li>Badge images on the home page: shields.io and GitHub.</li>
        <li>Code for the graph view: esm.sh.</li>
      </ul>

      <h2>How to turn Mixpanel off</h2>
      <ul>
        <li><strong>Global Privacy Control:</strong> turn it on in your browser or with an extension. Mixpanel then does not load, nothing is sent to it, and this site deletes the Mixpanel cookie if you already have one.</li>
        <li><strong>Do Not Track:</strong> the Mixpanel script still loads, but it sends nothing and sets no cookie.</li>
        <li><strong>A content blocker:</strong> search, filters and all pages work without Mixpanel.</li>
        <li><strong>To remove what is stored in your browser:</strong> clear the site data for <code>devanshutak.xyz</code>.</li>
      </ul>

      <h2>Questions</h2>
      <p>Email <a href="mailto:${EMAIL}">${EMAIL}</a>, or <a href="${REPO_URL}/issues">open an issue on GitHub</a>. Issues are public. The script that does this is <a href="${REPO_URL}/blob/main/assets/js/analytics.js">analytics.js</a>.</p>`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Privacy', item: canonicalUrl }
      ]
    },
    {
      '@type': 'WebPage',
      '@id': canonicalUrl,
      url: canonicalUrl,
      name: pageTitle,
      description: desc,
      dateModified: UPDATED,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en'
    }
  ]
};

function lastUpdatedDate() {
  try {
    return execSync('git log -1 --format=%cs HEAD', { encoding: 'utf8' }).trim()
      || new Date().toISOString().slice(0, 10);
  } catch (_) { return new Date().toISOString().slice(0, 10); }
}

function main() {
  const out = path.join(__dirname, '..', '_site', 'privacy', 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, pageShell({
    canonicalUrl, ogImage: `${SITE_URL}/assets/og-image.png`, pageTitle, desc, noindex: false, jsonLd,
    breadcrumbHtml: '<a href="/">3D Resources</a> / <span>Privacy</span>',
    headerHtml: `<p class="view"><a href="/">← Home</a></p>\n      <p class="view"><a href="${REPO_URL}">View on GitHub</a></p>`,
    htmlBody,
    navHtml: '<a class="section-nav-prev" href="/">← Home</a>',
    lastUpdated: lastUpdatedDate(),
    analyticsContext: { pageType: 'privacy' }
  }));
  console.log('Built _site/privacy/index.html');
}

if (require.main === module) main();

module.exports = { UPDATED };
