'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('portfolio mosaic identifies exactly four real demo routes including delta and inputs', () => {
  const mosaic = html.slice(html.indexOf('id="project-overlay-mosaic"'), html.indexOf('data-project="telemetry"'));
  const ids = [...mosaic.matchAll(/data-demo="([a-z_]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids, ['delta', 'input_telemetry', 'relative', 'radar']);
  for (const id of ids) {
    assert.ok(fs.existsSync(path.join(root, 'overlays/demo', id + '.html')));
    assert.ok(fs.existsSync(path.join(root, 'overlays/demo/assets', id, 'images/preview-original.png')));
  }
});

test('project destinations cover the owned products', () => {
  const projects = html.slice(html.indexOf('<section id="projects"'), html.indexOf('<section id="timeline"'));
  assert.deepEqual([...projects.matchAll(/data-project="([a-z]+)"/g)].map(m => m[1]), ['water', 'solids', 'ircopilot', 'overlays', 'telemetry', 'robot']);
  for (const destination of ['water-demos/', 'solids-demos/', 'both-demos/', 'https://github.com/RaulArcos/webgpu-water-physics', 'https://github.com/RaulArcos/webgpu-solids-physics', 'https://ircopilot.com', 'overlays/', 'https://github.com/RaulArcos/G24-Telemetry-Software', 'https://github.com/RaulArcos/TFG-differential-drive-robot']) {
    assert.ok(projects.includes('href="' + destination + '"'));
  }
  assert.doesNotMatch(projects, /<video/);
  for (const file of ['fs-telemetry.webp', 'fs-telemetry-still.webp', 'fs-wheel.webp', 'fs-wheel-still.webp', 'robot-2024.webp', 'robot-map.webp']) assert.ok(projects.includes('assets/' + file) && fs.existsSync(path.join(root, 'assets', file)));
  assert.ok(fs.existsSync(path.join(root, 'assets/ircopilot-interface.png')));
  for (const file of ['water', 'water-still', 'solids', 'solids-still']) assert.ok(fs.existsSync(path.join(root, `assets/webgpu-${file}.webp`)));
  for (const demo of ['free-roam-demo', 'testzone-demo', 'lake-demo', 'island-demo', 'coast-demo']) {
    const page = fs.readFileSync(path.join(root, demo, 'index.html'), 'utf8');
    for (const [, file] of page.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, demo, file)));
  }
});
