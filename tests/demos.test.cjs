'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

for (const engine of ['water', 'solids']) {
  const menu = read(engine + '-demos/index.html');
  test(engine + ' menu lists every demo in its folder, with a picture and both languages', () => {
    const links = [...menu.matchAll(/class="demo-card" href="([^"]+)"/g)].map(m => m[1]);
    const folders = fs.readdirSync(path.join(root, engine + '-demos'), { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== 'assets').map(d => `${engine}-demos/${d.name}/`);
    assert.deepEqual(links.filter(l => l !== 'boat-online-demo/').sort(), folders.sort());
    for (const link of links) assert.ok(fs.existsSync(path.join(root, link, 'index.html')), link);
    const pictures = [...menu.matchAll(/<img src="([^"]+)"/g)].map(m => m[1]);
    assert.equal(pictures.length, links.length);
    for (const picture of pictures) assert.ok(fs.existsSync(path.join(root, picture)), picture);
    assert.ok([...menu.matchAll(/<(h[1-3]|p)[^>]*>/g)].every(m => m[0].includes('data-es=') || m[0] === '<p class="demo-lead">'));
  });
  test(engine + ' demos have their files and a way back to the menu', () => {
    for (const [, demo] of menu.matchAll(/href="((?:water|solids)-demos\/[^"]+)"/g)) {
      const page = read(demo + 'index.html');
      assert.ok(page.includes('href="../"'), demo);
      for (const [, file] of page.matchAll(/(?:src|href)="(\.[^"]+\.(?:js|css))"/g)) assert.ok(fs.existsSync(path.join(root, demo, file)), demo + file);
    }
  });
}
