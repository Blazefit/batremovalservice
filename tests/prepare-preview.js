const fs = require('fs');
const path = require('path');

const site = path.resolve('_site');
if (!fs.existsSync(path.join(site, 'index.html'))) {
  console.error('Build the site before running tests: npm run build');
  process.exit(1);
}

const root = '/tmp/bat-preview';
fs.rmSync(root, { recursive: true, force: true });
fs.mkdirSync(root);
fs.symlinkSync(site, path.join(root, 'batremovalservice'));
