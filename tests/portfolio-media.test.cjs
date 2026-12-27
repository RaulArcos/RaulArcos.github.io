'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('portfolio mosaic identifies exactly four real demo routes including delta and inputs', () => {
  const mosaic = html.slice(html.indexOf('id="project-overlay-mosaic"'), html.indexOf('class="mosaic-status"'));
  const ids = [...mosaic.matchAll(/data-demo="([a-z_]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids, ['delta', 'input_telemetry', 'relative', 'radar']);
  for (const id of ids) {
    assert.ok(fs.existsSync(path.join(root, 'overlays/demo', id + '.html')));
    assert.ok(fs.existsSync(path.join(root, 'overlays/demo/assets', id, 'images/preview-original.png')));
  }
});

test('project destinations cover the owned products without replacing video controls', () => {
  const projects = html.slice(html.indexOf('<section id="projects"'), html.indexOf('<section id="timeline"'));
  assert.deepEqual([...projects.matchAll(/data-project="([a-z]+)"/g)].map(m => m[1]), ['coast', 'ircopilot', 'overlays', 'telemetry', 'robot']);
  for (const destination of ['coast-demo/', 'https://ircopilot.com', 'overlays/', 'https://github.com/RaulArcos/G24-Telemetry-Software', 'https://github.com/RaulArcos/TFG-differential-drive-robot']) {
    assert.ok(projects.includes('href="' + destination + '"'));
  }
  assert.match(projects, /<video[^>]+controls[^>]+preload="none"/);
  assert.ok(fs.existsSync(path.join(root, 'assets/fs-telemetry.mp4')));
  assert.ok(fs.existsSync(path.join(root, 'assets/ircopilot-interface.png')));
  assert.ok(fs.existsSync(path.join(root, 'assets/coast-demo.webp')));
  const coast = fs.readFileSync(path.join(root, 'coast-demo/index.html'), 'utf8');
  for (const [, file] of coast.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, 'coast-demo', file)));
});
