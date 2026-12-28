'use strict';
// Copies the built demos of an engine next to its menu page.
// Usage: node scripts/update-demos.cjs <water|solids> <path to dist-demos>
const fs = require('node:fs');
const path = require('node:path');
const [engine, from] = process.argv.slice(2);
if (!['water', 'solids'].includes(engine) || !from || !fs.existsSync(path.join(from, 'assets'))) {
  console.error('Usage: node scripts/update-demos.cjs <water|solids> <path to dist-demos>');
  process.exit(1);
}
const to = path.resolve(__dirname, '..', engine + '-demos');
const SKIP = ['index.html', 'gpu-check']; // the site has its own menu; gpu-check is a tool for developers
fs.mkdirSync(to, { recursive: true });
fs.rmSync(path.join(to, 'assets'), { recursive: true, force: true }); // old builds, under other hashed names
for (const name of fs.readdirSync(from)) {
  if (SKIP.includes(name)) continue;
  fs.cpSync(path.join(from, name), path.join(to, name), { recursive: true });
  const page = path.join(to, name, 'index.html');
  if (!fs.existsSync(page)) continue;
  const html = fs.readFileSync(page, 'utf8');
  // The big solids demos have no link of their own back to the menu.
  if (!html.includes('href="../"')) fs.writeFileSync(page, html.replace('</body>', '  <a class="home" href="../">← Demos</a>\n  </body>'));
}
console.log('Updated ' + to);
