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
  for (const destination of ['both-demos/', 'https://github.com/RaulArcos/webgpu-water-physics', 'https://github.com/RaulArcos/webgpu-solids-physics', 'https://ircopilot.com', 'overlays/', 'https://github.com/RaulArcos/G24-Telemetry-Software', 'https://github.com/RaulArcos/TFG-differential-drive-robot']) {
    assert.ok(projects.includes('href="' + destination + '"'));
  }
  const clips = [...projects.matchAll(/<video data-loop-video muted loop playsinline preload="none" src="([^"]+)" poster="([^"]+)"/g)];
  assert.equal(clips.length, 6);
  assert.match(fs.readFileSync(path.join(root, 'portfolio-media.js'), 'utf8'), /video\.muted = video\.loop = video\.playsInline = true/);
  for (const [, clip, poster] of clips) {
    assert.ok(fs.existsSync(path.join(root, poster)), poster);
    assert.ok(fs.statSync(path.join(root, clip)).size < 2.5e6, clip + ' is too heavy');
  }
  for (const file of ['robot-2024.webp', 'robot-map.webp']) assert.ok(projects.includes('assets/' + file) && fs.existsSync(path.join(root, 'assets', file)));
  assert.ok(fs.existsSync(path.join(root, 'assets/ircopilot-interface.png')));
  for (const demo of ['free-roam-demo', 'coast-demo']) {
    const page = fs.readFileSync(path.join(root, demo, 'index.html'), 'utf8');
    for (const [, file] of page.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, demo, file)));
  }
});

test('smaller projects link to their repositories in both languages', () => {
  const list = html.slice(html.indexOf('class="more-list"'), html.indexOf('<section id="experience"'));
  assert.deepEqual([...list.matchAll(/href="https:\/\/github\.com\/RaulArcos\/([^"]+)"/g)].map(m => m[1]), ['OBS-video-stabilization-vr', 'carac-numismatica-software', 'IRL-RC-SimRacing']);
  for (const key of ['title', 'stab', 'carac', 'rc']) assert.equal(html.split(`'more.${key}':`).length, 3);
});
