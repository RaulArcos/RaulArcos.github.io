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
// Demos of the solids engine that also have water. They are in the menu at both-demos/.
const WITH_WATER = ['testzone', 'offroad', 'lake', 'island', 'coast', 'water-beach', 'water-dam', 'water-pour'];
const SKIP = ['index.html', 'gpu-check']; // the site has its own menu; gpu-check is a tool for developers
fs.mkdirSync(to, { recursive: true });
fs.rmSync(path.join(to, 'assets'), { recursive: true, force: true }); // old builds, under other hashed names
for (const name of fs.readdirSync(from)) {
  if (SKIP.includes(name)) continue;
  fs.cpSync(path.join(from, name), path.join(to, name), { recursive: true });
  const page = path.join(to, name, 'index.html');
  if (!fs.existsSync(page)) continue;
  const menu = engine === 'solids' && WITH_WATER.includes(name) ? '../../both-demos/' : '../';
  const html = fs.readFileSync(page, 'utf8').replaceAll('href="../"', `href="${menu}"`);
  // The big solids demos have no link of their own back to the menu.
  const hasLink = html.includes(`href="${menu}"`);
  fs.writeFileSync(page, hasLink ? html : html.replace('</body>', `  <a class="home" href="${menu}">← Demos</a>\n  </body>`));
}
require('node:child_process').execFileSync(process.execPath, [path.join(__dirname, 'add-analytics.cjs')]);
console.log('Updated ' + to);
