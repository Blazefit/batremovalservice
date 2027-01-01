const fs = require('fs');
const path = require('path');

const site = path.resolve('_site');
const robotsPath = path.join(site, 'robots.txt');
const sitemapPath = path.join(site, 'sitemap.xml');

if (!fs.existsSync(robotsPath) || !fs.existsSync(sitemapPath)) {
  console.error('Build the site before checking robots.txt: npm run build');
  process.exit(1);
}

const robots = fs.readFileSync(robotsPath, 'utf8');
const lines = robots.split(/\r?\n/).map((line) => line.trim());

if (!lines.includes('Disallow: /*?')) {
  console.error('robots.txt must include: Disallow: /*?');
  process.exit(1);
}

if (!lines.some((line) => line.startsWith('Sitemap:'))) {
  console.error('robots.txt must keep a Sitemap line');
  process.exit(1);
}

const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const withQuery = locs.filter((url) => url.includes('?'));
if (withQuery.length) {
  console.error('sitemap.xml must not include query-string URLs:\n' + withQuery.join('\n'));
  process.exit(1);
}

console.log('robots.txt crawl rules and sitemap URLs look good.');
