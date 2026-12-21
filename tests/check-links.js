const fs = require('fs');
const path = require('path');

const site = path.resolve('_site');
const origin = 'https://batremovalservice.com';
const prefix = '';

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

function fileFor(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (prefix && !clean.startsWith(prefix)) return null;
  let rel = (prefix ? clean.slice(prefix.length) : clean) || '/';
  if (!rel.startsWith('/')) return null;
  if (rel.endsWith('/')) rel += 'index.html';
  return path.join(site, rel);
}

if (!fs.existsSync(site)) {
  console.error('Build the site before checking links: npm run build');
  process.exit(1);
}

const broken = [];
const attr = /(?:href|src)="([^"]+)"/g;

for (const file of walk(site)) {
  const html = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = attr.exec(html))) {
    const raw = match[1];
    if (!raw || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('javascript:')) continue;
    let urlPath = raw;
    if (raw.startsWith(origin)) urlPath = raw.slice(origin.length) || '/';
    else if (/^[a-z]+:/i.test(raw)) continue;
    else if (raw.startsWith('#')) continue;
    else if (!raw.startsWith('/')) continue;
    const target = fileFor(urlPath.split('#')[0]);
    if (target && !fs.existsSync(target)) broken.push(`${path.relative(site, file)} -> ${raw}`);
  }
}

if (broken.length) {
  console.error(broken.join('\n'));
  process.exit(1);
}

console.log('Internal links resolved.');
