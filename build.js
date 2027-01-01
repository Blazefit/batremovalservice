#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Building directory site...\n');

const config = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const contactEmail = String(config.contactEmail || '').trim();
const placeholderEmail = !contactEmail || /placeholder/i.test(contactEmail) || (!config.isDemo && /@example\.(com|org|net)$/i.test(contactEmail));
if (placeholderEmail) {
  console.error('Refusing to build: contactEmail in site.config.json is missing or still a placeholder. Set a real address before publishing.');
  process.exit(1);
}
const stateNames = require('./src/_data/stateNames.js');
const exclusionWindows = require('./src/_data/exclusionWindows.js');
const listings = JSON.parse(fs.readFileSync('listings.json', 'utf8'));

if (!Array.isArray(listings)) {
  console.error('listings.json must be a JSON array');
  process.exit(1);
}

const srcDir = path.join(__dirname, 'src');

// Fonts and photographs are stored as text so they can be committed through the API.
const encodedDir = path.join(__dirname, 'encoded-assets');
if (fs.existsSync(encodedDir)) {
  const assetDir = path.join(srcDir, 'assets');
  fs.mkdirSync(assetDir, { recursive: true });
  for (const name of fs.readdirSync(encodedDir)) {
    if (!name.endsWith('.b64')) continue;
    fs.writeFileSync(path.join(assetDir, name.slice(0, -4)), Buffer.from(fs.readFileSync(path.join(encodedDir, name), 'utf8'), 'base64'));
  }
}

const pagesDir = path.join(srcDir, 'pages');
const siteDir = path.join(__dirname, '_site');

fs.rmSync(siteDir, { recursive: true, force: true });
fs.mkdirSync(srcDir, { recursive: true });
fs.mkdirSync(pagesDir, { recursive: true });

function groupBy(array, key) {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) result[group] = [];
    result[group].push(item);
    return result;
  }, {});
}

function sanitizeForFilename(str) {
  return str.toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[.,']/g, '')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function yamlQuote(str) {
  return JSON.stringify(String(str ?? ''));
}

function capitalize(str) {
  const value = String(str || '');
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function removeGeneratedPages() {
  const keep = new Set(['404.md', 'about.md', 'get-featured.md', 'thank-you.md', 'thank-you.njk', 'claim-listing.njk', 'privacy.md', 'terms.md', 'bat-eviction-deadline.njk', 'eviction-deadline-state.njk']);

  fs.readdirSync(pagesDir, { withFileTypes: true }).forEach(entry => {
    if (keep.has(entry.name)) return;
    fs.rmSync(path.join(pagesDir, entry.name), { recursive: true, force: true });
  });
}

removeGeneratedPages();

const listingsByState = groupBy(listings, 'state');
const listingsByCity = {};

listings.forEach(listing => {
  const key = `${listing.state}|${listing.city}`;
  if (!listingsByCity[key]) listingsByCity[key] = [];
  listingsByCity[key].push(listing);
});

const listingServices = [...new Set(listings.flatMap(l => {
  if (Array.isArray(l.services)) {
    return l.services.map(s => String(s || '').trim());
  }
  return String(l.services || '').split(',').map(s => s.trim());
}))].filter(s => s.length > 0);

const services = listingServices.length > 0
  ? listingServices
  : (config.serviceTypes || []);

console.log(`Processing ${listings.length} listings across ${Object.keys(listingsByState).length} states`);

const copy = config.copy || {};
const contractorNoun = copy.contractorNoun || 'listing';
const contractorPlural = copy.contractorPlural || 'listings';
const primaryService = String(config.primaryService || '').toLowerCase();
const configuredServices = config.services || [];

function plural(n, noun, pluralNoun) {
  return `${n} ${n === 1 ? noun : (pluralNoun || noun + 's')}`;
}

function titleCase(str) {
  return String(str || '').replace(/\b[a-z]/g, c => c.toUpperCase());
}

function stateName(code) {
  return stateNames[code] || code;
}

// Canonical display names in config order, so filters and tags read the same everywhere.
function serviceList(listing) {
  const raw = (Array.isArray(listing.services) ? listing.services : String(listing.services || '').split(','))
    .map(s => String(s || '').trim().toLowerCase())
    .filter(Boolean);
  const known = configuredServices.filter(s => raw.includes(String(s.match || s.name).toLowerCase())).map(s => s.name);
  const knownMatches = configuredServices.map(s => String(s.match || s.name).toLowerCase());
  const extra = raw.filter(s => !knownMatches.includes(s)).map(capitalize);
  return [...known, ...extra];
}

function offersPrimary(listing) {
  return !!primaryService && listing.serviceList.some(s => s.toLowerCase() === primaryService);
}

const sourceConfig = config.sources || {};

listings.forEach(listing => {
  listing.serviceList = serviceList(listing);
  listing.stateName = stateName(listing.state);
  listing.citySlug = sanitizeForFilename(listing.city);
  listing.primary = offersPrimary(listing);
  if (listing.source) {
    const info = sourceConfig[listing.source] || {};
    listing.sourceLabel = info.profileLabel || info.label || listing.source;
  }
});

function distanceKm(a, b) {
  const rad = d => d * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

const cityMeta = {};
Object.entries(listingsByCity).forEach(([key, cityListings]) => {
  const [state, city] = key.split('|');
  const located = cityListings.filter(l => typeof l.lat === 'number' && typeof l.lng === 'number');
  cityMeta[key] = {
    state,
    city,
    slug: sanitizeForFilename(city),
    count: cityListings.length,
    primaryCount: cityListings.filter(offersPrimary).length,
    services: configuredServices
      .map(s => ({ name: s.name, count: cityListings.filter(l => l.serviceList.includes(s.name)).length }))
      .filter(s => s.count > 0),
    geo: located.length
      ? { lat: located.reduce((t, l) => t + l.lat, 0) / located.length, lng: located.reduce((t, l) => t + l.lng, 0) / located.length }
      : null
  };
});

Object.values(cityMeta).forEach(meta => {
  const others = Object.values(cityMeta).filter(m => m.state === meta.state && m.city !== meta.city);
  const located = meta.geo ? others.filter(m => m.geo) : [];
  meta.nearbyByDistance = located.length > 0;
  const picked = meta.nearbyByDistance
    ? located.sort((a, b) => distanceKm(meta.geo, a.geo) - distanceKm(meta.geo, b.geo))
    : others.sort((a, b) => b.count - a.count || a.city.localeCompare(b.city));
  meta.nearby = picked.slice(0, 6).map(m => ({ name: m.city, slug: m.slug, count: m.count }));
});

const stateMeta = {};
Object.entries(listingsByState).forEach(([state, stateListings]) => {
  const cities = [...new Set(stateListings.map(l => l.city))].sort();
  stateMeta[state] = {
    code: state,
    name: stateName(state),
    slug: state.toLowerCase(),
    count: stateListings.length,
    primaryCount: stateListings.filter(offersPrimary).length,
    services: configuredServices
      .map(s => ({ name: s.name, slug: sanitizeForFilename(s.name), count: stateListings.filter(l => l.serviceList.includes(s.name)).length }))
      .filter(s => s.count > 0),
    cities: cities.map(city => {
      const meta = cityMeta[`${state}|${city}`];
      return {
        name: city,
        slug: sanitizeForFilename(city),
        count: meta.count,
        serviceCounts: Object.fromEntries(meta.services.map(s => [sanitizeForFilename(s.name), s.count]))
      };
    })
  };
});

const statesSorted = Object.values(stateMeta).sort((a, b) => a.name.localeCompare(b.name));
const topState = [...statesSorted].sort((a, b) => b.count - a.count)[0] || null;
const topCities = Object.values(cityMeta)
  .sort((a, b) => b.count - a.count || a.city.localeCompare(b.city))
  .slice(0, 3)
  .map(m => ({ name: m.city, state: m.state, slug: m.slug, count: m.count }));

const sourceCounts = {};
listings.forEach(l => {
  if (l.source) sourceCounts[l.source] = (sourceCounts[l.source] || 0) + 1;
});
const sourceList = Object.entries(sourceCounts)
  .sort((a, b) => b[1] - a[1])
  .map(([name, count]) => {
    const info = sourceConfig[name] || {};
    const sample = listings.find(l => l.source === name && l.source_url);
    const isWebsite = info.profileLabel && !info.url;
    return { name, label: info.label || name, url: info.url || (!isWebsite && sample ? sample.source_url : ''), count };
  });
const licenseDataMatch = config.stateLicenseData && config.stateLicenseData.match;
const lastUpdated = listings.map(l => l.last_verified).filter(Boolean).sort().pop() || '';

const regionCodes = Object.keys(listingsByState);
const hasDC = regionCodes.includes('DC');
const stateCount = regionCodes.filter(code => code !== 'DC').length;
const coverage = hasDC
  ? `${plural(Object.keys(listingsByCity).length, 'city', 'cities')} in ${stateCount} states and D.C.`
  : `${plural(Object.keys(listingsByCity).length, 'city', 'cities')} and ${plural(stateCount, 'state')}`;

function normalizeBusinessName(name) {
  return String(name || '').toLowerCase().replace(/\b(llc|inc|corp|ltd)\b/g, '').replace(/[^a-z0-9]/g, '');
}
const duplicateGroups = new Map();
listings.forEach(listing => {
  const key = [normalizeBusinessName(listing.name), String(listing.city || '').toLowerCase(), String(listing.state || '').toLowerCase()].join('|');
  if (!duplicateGroups.has(key)) duplicateGroups.set(key, []);
  duplicateGroups.get(key).push(listing);
});
const potentialDuplicates = [...duplicateGroups.values()].filter(group => group.length > 1);
if (potentialDuplicates.length) {
  console.log('Potential duplicate listings (left unchanged):');
  potentialDuplicates.forEach(group => {
    console.log(' - ' + group.map(item => `${item.name} (${item.city}, ${item.state} ${item.zip || ''} ${item.phone || ''})`).join(' | '));
  });
}

function listingRank(listing) {
  return (listing.primary ? 0 : 2) + (listing.featured ? 0 : 1);
}

function pickMetroListings(pool) {
  const byCity = {};
  pool.forEach(listing => {
    if (!byCity[listing.city]) byCity[listing.city] = [];
    byCity[listing.city].push(listing);
  });
  const cityNames = Object.keys(byCity).sort((a, b) => byCity[b].length - byCity[a].length || a.localeCompare(b));
  const ranked = [...pool].sort((a, b) => listingRank(a) - listingRank(b) || a.name.localeCompare(b.name));
  const picks = [];
  const seen = new Set();
  const take = listing => {
    if (picks.length >= 3 || seen.has(listing.id)) return;
    picks.push(listing);
    seen.add(listing.id);
  };
  ranked.filter(listing => listing.featured).forEach(take);
  cityNames.forEach(city => {
    const choice = [...byCity[city]].sort((a, b) => listingRank(a) - listingRank(b) || a.name.localeCompare(b.name)).find(listing => !seen.has(listing.id));
    if (choice) take(choice);
  });
  return {
    cities: cityNames.map(city => ({ name: city, slug: sanitizeForFilename(city) })),
    picks
  };
}

const floridaMetroDefs = [
  { name: 'Tampa Bay', cities: ['Tampa', 'St. Petersburg', 'Largo', 'Plant City', 'Trinity', 'Tarpon Springs'] },
  { name: 'Orlando', cities: ['Orlando', 'Winter Park', 'Altamonte Springs', 'Oakland'] },
  { name: 'Jacksonville', cities: ['Jacksonville', 'Ponte Vedra Beach', 'St. Augustine'] }
];

function floridaMetros(all) {
  const florida = all.filter(listing => listing.state === 'FL');
  const mapped = new Set(floridaMetroDefs.flatMap(metro => metro.cities));
  const groups = floridaMetroDefs.map(metro => ({
    name: metro.name,
    ...pickMetroListings(florida.filter(listing => metro.cities.includes(listing.city)))
  }));
  const other = florida.filter(listing => !mapped.has(listing.city));
  if (other.length) groups.push({ name: 'Other Florida cities', ...pickMetroListings(other) });
  return groups.filter(metro => metro.picks.length);
}

const stats = {
  listings: listings.length,
  states: Object.keys(listingsByState).length,
  stateCount,
  hasDC,
  coverage,
  cities: Object.keys(listingsByCity).length,
  licensed: listings.filter(l => l.license).length,
  stateLicenseLinks: licenseDataMatch
    ? listings.filter(l => l.license && String(l.license_source_url || '').includes(licenseDataMatch)).length
    : 0,
  featured: listings.filter(l => l.featured).length,
  lastUpdated,
  sources: sourceCounts,
  sourceList
};

fs.writeFileSync(
  path.join(srcDir, 'listings-data.json'),
  JSON.stringify({
    listings, listingsByState, listingsByCity, services, config,
    stats, stateMeta, statesSorted, cityMeta, topState, topCities,
    floridaMetros: floridaMetros(listings)
  }, null, 2)
);

const searchIndex = listings.map(l => ({
  id: l.id,
  name: l.name,
  city: l.city,
  state: l.state,
  stateName: l.stateName,
  citySlug: l.citySlug,
  zip: l.zip || '',
  phone: l.phone || '',
  website: l.website || '',
  services: l.serviceList.join(', '),
  primary: l.primary,
  description: l.description ? String(l.description).slice(0, 240) : '',
  featured: !!l.featured,
  lat: typeof l.lat === 'number' ? l.lat : null,
  lng: typeof l.lng === 'number' ? l.lng : null
}));

fs.writeFileSync(
  path.join(srcDir, 'search-index.json'),
  JSON.stringify(searchIndex)
);

Object.keys(listingsByState).forEach(state => {
  const stateListings = listingsByState[state];
  const citiesInState = [...new Set(stateListings.map(l => l.city))].sort();

  const stateSlug = state.toLowerCase();
  const stateDir = path.join(pagesDir, stateSlug);
  fs.mkdirSync(stateDir, { recursive: true });

  const statePageContent = `---
layout: state.njk
state: ${yamlQuote(state)}
cities: ${JSON.stringify(citiesInState)}
title: ${yamlQuote(`${stateName(state)} ${titleCase(config.servicePlural)} by City`)}
description: ${yamlQuote(`Browse ${plural(stateListings.length, 'listing')} in ${plural(citiesInState.length, `${stateName(state)} city`, `${stateName(state)} cities`)}. Compare ${config.servicePlural} by service and call them directly.`)}
permalink: /${stateSlug}/index.html
---`;

  fs.writeFileSync(path.join(stateDir, 'index.md'), statePageContent);

  citiesInState.forEach(city => {
    const key = `${state}|${city}`;
    const cityListings = listingsByCity[key];
    const citySlug = sanitizeForFilename(city);
    const cityDir = path.join(stateDir, citySlug);
    fs.mkdirSync(cityDir, { recursive: true });
    const primaryCount = cityMeta[key].primaryCount;
    let primaryNote = '';
    if (primaryService && primaryCount > 0) {
      if (cityListings.length === 1) primaryNote = ` It lists ${primaryService}.`;
      else if (primaryCount === cityListings.length) primaryNote = ` All list ${primaryService}.`;
      else if (primaryCount === 1) primaryNote = ` One lists ${primaryService}.`;
      else primaryNote = ` ${primaryCount} list ${primaryService}.`;
    }

    const cityPageContent = `---
layout: city.njk
state: ${yamlQuote(state)}
city: ${yamlQuote(city)}
title: ${yamlQuote(`${titleCase(config.niche)} in ${city}, ${state}`)}
description: ${yamlQuote(`Compare ${plural(cityListings.length, `${city} ${contractorNoun}`, `${city} ${contractorPlural}`)} by service.${primaryNote} View business details, call directly and check license information.`)}
permalink: /${stateSlug}/${citySlug}/index.html
---`;

    fs.writeFileSync(path.join(cityDir, 'index.md'), cityPageContent);
  });
});

if (listings.length > 0) {
  const listingPagesDir = path.join(pagesDir, 'listing');
  fs.mkdirSync(listingPagesDir, { recursive: true });

  listings.forEach(listing => {
    const fallback = [
      `${listing.name} in ${listing.city}, ${listing.state}.`,
      listing.serviceList.length ? `Listed services: ${listing.serviceList.join(', ').toLowerCase()}.` : '',
      listing.phone ? `Call ${listing.phone}.` : ''
    ].filter(Boolean).join(' ');
    const desc = (listing.description || fallback).substring(0, 155);
    const listingPageContent = `---
layout: listing.njk
listingId: ${yamlQuote(listing.id)}
title: ${yamlQuote(`${listing.name} in ${listing.city}, ${listing.state}`)}
description: ${yamlQuote(desc)}
permalink: /listing/${listing.id}/index.html
---`;

    const listingDir = path.join(listingPagesDir, listing.id);
    fs.mkdirSync(listingDir, { recursive: true });
    fs.writeFileSync(path.join(listingDir, 'index.md'), listingPageContent);
  });
}

console.log('Generated page files. Running Eleventy...\n');

try {
  execSync('npx @11ty/eleventy', { stdio: 'inherit' });
  console.log('\nGenerating sitemap and robots.txt...');

  const urls = [
    '/',
    '/about/',
    '/get-featured/',
    '/claim-listing/',
    '/bat-eviction-deadline/',
    ...exclusionWindows.pages.map(page => `/bat-eviction-deadline/${page.slug}/`),
    '/privacy/',
    '/terms/',
    ...Object.keys(listingsByState).map(state => `/${state.toLowerCase()}/`),
    ...Object.keys(listingsByCity).map(key => {
      const [state, city] = key.split('|');
      return `/${state.toLowerCase()}/${sanitizeForFilename(city)}/`;
    }),
    ...listings.map(l => `/listing/${l.id}/`)
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${config.domain}${config.basePath || ''}${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(siteDir, 'sitemap.xml'), sitemap);

  const robots = `User-agent: *
Allow: /
Disallow: /*?

Sitemap: ${config.domain}${config.basePath || ''}/sitemap.xml`;

  fs.writeFileSync(path.join(siteDir, 'robots.txt'), robots);

  const cnameSrc = path.join(__dirname, 'CNAME');
  if (!fs.existsSync(cnameSrc)) {
    console.error('Refusing to build: CNAME is missing. GitHub Pages needs it to keep the custom domain.');
    process.exit(1);
  }
  fs.copyFileSync(cnameSrc, path.join(siteDir, 'CNAME'));

  const prohibited = [
    /\bseawalls?\b/i,
    /\bmarine\b/i,
    /\bdocks?\b/i,
    /\bwaterfront\b/i,
    /\bshores?\b/i,
    /\briprap\b/i,
    /\bbulkheads?\b/i,
    /\bboat lifts?\b/i,
    /\bcompanys\b/i
  ];
  const flagged = [];
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(html|css|js|svg|xml|txt|json)$/.test(entry.name)) {
        const text = fs.readFileSync(full, 'utf8');
        for (const pattern of prohibited) {
          if (pattern.test(text)) flagged.push(`${full} matched ${pattern}`);
        }
      }
    }
  };
  walk(siteDir);
  if (flagged.length) {
    console.error('Industry-copy audit failed:\n' + flagged.join('\n'));
    process.exit(1);
  }
  console.log('Industry-copy audit passed.');

  console.log('✓ Build complete!\n');
  console.log(`Generated ${urls.length} pages`);
  console.log(`Output: _site/`);
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}
