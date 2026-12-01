// Post-build checks for dist/ (runs offline, also in CI):
//  - every internal href/src (under the base path) points to a file that exists
//  - every #anchor points to an id on the page
//  - required SEO tags are present
//  - no phone number leaks into the public site
//  - no em dash (U+2014) in the published text
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const BASE = '/Portofolio';
const errors = [];

const htmlFiles = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) htmlFiles.push(p);
  }
})(DIST);

if (htmlFiles.length === 0) errors.push('no HTML files in dist/; run the build first');

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('#')) {
      if (url.length > 1 && !ids.has(url.slice(1))) errors.push(`${file}: missing anchor ${url}`);
      continue;
    }
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (!url.startsWith(`${BASE}/`) && url !== BASE) {
      errors.push(`${file}: internal link outside base path: ${url}`);
      continue;
    }
    let rel = url.slice(BASE.length).split(/[?#]/)[0] || '/';
    let target = join(DIST, rel);
    if (rel.endsWith('/')) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`${file}: broken internal link ${url}`);
  }

  for (const tag of ['<title>', 'name="description"', 'rel="canonical"', 'property="og:title"', 'application/ld+json']) {
    if (!html.includes(tag)) errors.push(`${file}: missing ${tag}`);
  }

  if (html.includes('\u2014')) errors.push(`${file}: contains an em dash (U+2014); use a comma, colon or parentheses`);
  if (/(\+62|\b08)[\d\s-]{8,}/.test(html.replace(/<[^>]+>/g, ' '))) errors.push(`${file}: looks like a phone number is published`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${htmlFiles.length} page(s) checked: internal links, anchors, SEO tags, no phone number, no em dash`);
