#!/usr/bin/env node
/*
 * tools/generate.js
 * Rebuilds the files that are made FROM assets/data/site-data.js:
 *   resume.json                        (JSON Resume format, https://jsonresume.org/schema)
 *   assets/docs/sayak-pari.vcf         ("Save contact" card, vCard 3.0)
 *   assets/images/portfolio-qr.svg     (QR code for the site address, shown on the site)
 *   assets/images/portfolio-qr.png     (600 x 600 QR code for your printed resume)
 *
 * Run it from the project folder after every change to site-data.js:
 *   node tools/generate.js
 * Needs Node.js 18+ and an internet connection the first time (npx downloads the "qrcode" tool).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const rel = (p) => path.join(ROOT, p);

/* ---------- 1. read site-data.js (it sets window.SITE_DATA) ---------- */

function loadData() {
  const file = rel('assets/data/site-data.js');
  const code = fs.readFileSync(file, 'utf8');
  const sandbox = { window: {} };
  try {
    vm.runInNewContext(code, sandbox, { filename: file });
  } catch (err) {
    // Node puts "file:LINE" on the first line of the stack for syntax errors.
    const m = String(err.stack || '').match(/site-data\.js:(\d+)/);
    console.error('\n✖ assets/data/site-data.js has a mistake, so nothing was generated.');
    console.error('  ' + err.message + (m ? '  (near line ' + m[1] + ')' : ''));
    if (m) {
      const lines = code.split(/\r?\n/), n = Number(m[1]);
      for (let i = Math.max(1, n - 2); i <= Math.min(lines.length, n); i++) console.error('  ' + String(i).padStart(4) + ' | ' + lines[i - 1]);
    }
    console.error('  Common causes: a missing comma between items, or a missing quote.\n');
    process.exit(1);
  }
  if (!sandbox.window.SITE_DATA) {
    console.error('✖ site-data.js did not set window.SITE_DATA.');
    process.exit(1);
  }
  return sandbox.window.SITE_DATA;
}

const has = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== '');
const absolute = (base, p) => (has(p) ? new URL(p, base).href : undefined);

/* ---------- 2. resume.json ---------- */

function parseLocation(text) {
  const parts = String(text || '').split(',').map((s) => s.trim()).filter(Boolean);
  const loc = {};
  if (parts[0]) loc.city = parts[0];
  if (parts.length > 2) loc.region = parts[1];
  if (/india/i.test(parts[parts.length - 1] || '')) loc.countryCode = 'IN';
  return loc;
}

function years(text) {
  const m = String(text || '').match(/(\d{4})\D*(\d{4})?/);
  if (!m) return {};
  return m[2] ? { startDate: m[1], endDate: m[2] } : { endDate: m[1] };
}

function username(url) {
  try { return new URL(url).pathname.split('/').filter(Boolean).pop().replace(/^@/, ''); } catch (e) { return undefined; }
}

function buildResumeJson(D) {
  const P = D.profile || {};
  const L = P.links || {};
  const url = D.site.url;
  const profiles = [['LinkedIn', L.linkedin], ['GitHub', L.github], ['Medium', L.medium]]
    .filter(([, u]) => has(u))
    .map(([network, u]) => ({ network, username: username(u), url: u }));

  const summary = [P.role ? P.role + '.' : '']
    .concat((P.highlights || []).map((h) => h.replace(/\.?$/, '.')))
    .filter(Boolean).join(' ');

  const resume = {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: P.name,
      label: P.role,
      image: absolute(url, P.heroImage),
      email: P.email,
      phone: has(P.phone) ? P.phone : undefined,
      url,
      summary,
      location: parseLocation(P.location),
      profiles
    },
    work: [],
    education: (D.education || []).map((e) => Object.assign({
      institution: e.place,
      area: e.title
    }, years(e.years))),
    skills: (D.skillLayers || []).map((l) => ({
      name: l.layer,
      keywords: (l.items || []).map((i) => i.name + (i.learning ? ' (learning)' : ''))
    })).concat(
      has(D.languages) ? [{ name: 'Languages', keywords: D.languages }] : [],
      has(D.fundamentals) ? [{ name: 'Fundamentals', keywords: D.fundamentals }] : []
    ),
    projects: (D.projects || []).map((p) => ({
      name: p.title,
      description: [p.summary, p.status ? 'Status: ' + p.status + '.' : ''].filter(Boolean).join(' '),
      highlights: p.points || [],
      keywords: p.tech || [],
      url: has(p.live) ? p.live : has(p.github) ? p.github : undefined
    })),
    meta: {
      canonical: new URL('resume.json', url).href,
      version: 'v1.0.0',
      lastModified: new Date().toISOString().slice(0, 10)   // date only, so re-running does not change the file every time
    }
  };
  return JSON.stringify(resume, null, 2) + '\n';
}

/* ---------- 3. vCard 3.0 ---------- */

const vEscape = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

function buildVcard(D) {
  const P = D.profile || {};
  const L = P.links || {};
  const names = String(P.name || '').trim().split(/\s+/);
  const last = names.length > 1 ? names.pop() : '';
  const first = names.join(' ');
  const loc = parseLocation(P.location);
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:' + vEscape(last) + ';' + vEscape(first) + ';;;',
    'FN:' + vEscape(P.name),
    has(P.role) ? 'TITLE:' + vEscape(P.role) : null,
    has(P.email) ? 'EMAIL;TYPE=INTERNET:' + P.email : null,
    has(P.phone) ? 'TEL;TYPE=CELL:' + P.phone : null,
    'URL:' + D.site.url,
    has(L.linkedin) ? 'item1.URL:' + L.linkedin : null,
    has(L.linkedin) ? 'item1.X-ABLabel:LinkedIn' : null,
    'ADR;TYPE=HOME:;;;' + vEscape(loc.city || '') + ';' + vEscape(loc.region || '') + ';;' + (loc.countryCode === 'IN' ? 'India' : ''),
    'END:VCARD'
  ].filter(Boolean);
  return lines.join('\r\n') + '\r\n';
}

/* ---------- 4. QR codes (black on white, error correction H, 4-module quiet zone) ---------- */

function buildQr(url) {
  const svg = rel('assets/images/portfolio-qr.svg');
  const png = rel('assets/images/portfolio-qr.png');
  const common = '-e H -q 4 -d 000000ff -l ffffffff';
  const run = (cmd) => execSync(cmd, { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'], shell: true });
  run(`npx --yes qrcode -t svg ${common} -o "${svg}" "${url}"`);
  run(`npx --yes qrcode -t png -w 600 ${common} -o "${png}" "${url}"`);
}

/* ---------- 5. warn if the HTML still points at an old address ---------- */

function checkUrls(url) {
  const files = ['index.html', 'robots.txt', 'sitemap.xml'];
  const stale = files.filter((f) => {
    try { return !fs.readFileSync(rel(f), 'utf8').includes(url); } catch (e) { return false; }
  });
  if (stale.length) {
    console.warn('\n! site.url is ' + url + ' but these files do not contain it yet: ' + stale.join(', '));
    console.warn('  Update them by hand (see "Change the site URL" in HOW-TO-UPDATE.md).');
  }
}

/* ---------- run ---------- */

const D = loadData();
if (!D.site || !has(D.site.url)) {
  console.error('✖ site.url is empty in site-data.js.');
  process.exit(1);
}
const url = new URL(D.site.url).href;

fs.writeFileSync(rel('resume.json'), buildResumeJson(D));
console.log('✔ resume.json');
fs.writeFileSync(rel('assets/docs/sayak-pari.vcf'), buildVcard(D));
console.log('✔ assets/docs/sayak-pari.vcf');
try {
  buildQr(url);
  console.log('✔ assets/images/portfolio-qr.svg and portfolio-qr.png  ->  ' + url);
} catch (err) {
  console.error('✖ QR code not made (is npx available and are you online?): ' + err.message);
  process.exitCode = 1;
}
checkUrls(url);
