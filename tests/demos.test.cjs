'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const foldersOf = engine => fs.readdirSync(path.join(root, engine + '-demos'), { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== 'assets').map(d => `${engine}-demos/${d.name}/`);
const linksOf = menu => [...read(menu + '-demos/index.html').matchAll(/class="demo-card" href="([^"]+)"/g)].map(m => m[1]);

test('every demo is in exactly one menu', () => {
  assert.deepEqual(linksOf('water').filter(l => l !== 'boat-online-demo/').sort(), foldersOf('water').sort());
  // Still open by their address, but in no menu.
  const unlisted = ['coast', 'water-beach', 'water-dam', 'water-pour'].map(name => `solids-demos/${name}/`);
  assert.deepEqual(linksOf('both'), ['solids-demos/offroad/']);
  assert.deepEqual([...linksOf('solids'), ...linksOf('both'), ...unlisted].sort(), foldersOf('solids').sort());
});

for (const name of ['water', 'solids', 'both']) {
  const menu = read(name + '-demos/index.html');
  test(name + ' menu has a picture and both languages for every demo, and links to the other menus', () => {
    const links = linksOf(name);
    for (const link of links) assert.ok(fs.existsSync(path.join(root, link, 'index.html')), link);
    const pictures = [...menu.matchAll(/<img src="([^"]+)"/g)].map(m => m[1].split('?')[0]);
    assert.equal(pictures.length, links.length);
    for (const picture of pictures) assert.ok(fs.existsSync(path.join(root, picture)), picture);
    assert.ok([...menu.matchAll(/<(h[1-3]|p)[^>]*>/g)].every(m => m[0].includes('data-es=') || m[0] === '<p class="demo-lead">'));
    for (const other of ['water', 'solids', 'both']) assert.ok(menu.includes(`<a href="${other}-demos/"`), other);
  });
  test(name + ' demos have their files and a way back to the menu', () => {
    for (const demo of linksOf(name).filter(l => l !== 'boat-online-demo/')) {
      const page = read(demo + 'index.html');
      assert.ok(page.includes(name === 'both' ? 'href="../../both-demos/"' : 'href="../"'), demo);
      for (const [, file] of page.matchAll(/(?:src|href)="(\.[^"]+\.(?:js|css))"/g)) assert.ok(fs.existsSync(path.join(root, demo, file)), demo + file);
    }
  });
}

test('the menus and the overlays page have a button back to the main page, which links to both-demos/', () => {
  for (const name of ['water', 'solids', 'both']) assert.match(read(name + '-demos/index.html'), /<base href="..\/">[^]*class="demo-back" href=".\/" data-es=/);
  assert.match(read('overlays/index.html'), /top__back" href="..\/"/);
  assert.equal(read('index.html').split('href="both-demos/"').length, 4); // nav, water card, solids card
});
