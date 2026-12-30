'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { TAG, pages } = require('../scripts/add-analytics.cjs');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('every page has the visit counter once (if not: node scripts/add-analytics.cjs)', () => {
  assert.ok(pages().length > 30);
  for (const page of pages()) assert.equal(read(page).split(TAG).length, 2, page);
});

test('room codes stay out of the visit counter, and links out are counted', () => {
  const sent = [], listeners = {};
  let script;
  const location = new URL('https://raularcos.github.io/coast-demo/index.html?room=secret');
  const window = {};
  const document = {
    visibilityState: 'visible', referrer: 'https://raularcos.github.io/coast-demo/?room=secret',
    createElement: () => (script = { dataset: {} }), head: { append() {} },
    addEventListener: (type, fn) => { listeners[type] = fn; }, removeEventListener() {},
  };
  vm.runInNewContext(read('analytics.js'), { window, document, location, URL });
  window.goatcounter.get_data = (vars = {}) => ({ p: vars.path ?? location.pathname + location.search, r: document.referrer, e: !!vars.event, q: location.search });
  window.goatcounter.count = vars => sent.push(window.goatcounter.get_data(vars));
  script.onload();
  const click = href => listeners.click({ type: 'click', target: { closest: () => new URL(href) } });
  click('https://github.com/RaulArcos/');
  click('mailto:someone@example.com');
  click('https://raularcos.github.io/overlays/');
  assert.deepEqual(sent.map(hit => hit.p), ['/coast-demo/', 'click: github.com/RaulArcos', 'click: email']);
  assert.equal(sent[0].r, 'https://raularcos.github.io/coast-demo/');
  assert.doesNotMatch(JSON.stringify(sent[0]), /secret/);
  assert.ok(sent.every(hit => hit.q === ''));
});
