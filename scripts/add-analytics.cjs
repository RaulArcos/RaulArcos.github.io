'use strict';
// Puts the visit counter (analytics.js) in every page that lacks it. Run it after
// replacing a built demo folder; update-demos.cjs already does.
// Usage: node scripts/add-analytics.cjs
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const TAG = '<script src="/analytics.js" defer></script>';

function pages() {
  const demos = fs.readdirSync(root).filter(name => /-demos?$/.test(name));
  const nested = demos.flatMap(demo => fs.readdirSync(path.join(root, demo)).filter(name => name !== 'check').map(name => `${demo}/${name}/index.html`));
  return ['index.html', 'overlays/index.html', ...demos.map(demo => demo + '/index.html'), ...nested].filter(page => fs.existsSync(path.join(root, page)));
}

if (require.main === module) {
  for (const page of pages()) {
    const file = path.join(root, page);
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes(TAG)) fs.writeFileSync(file, html.replace('</head>', TAG + '\n</head>'));
  }
}
module.exports = { TAG, pages };
