/* Language of the demo menus (shared with the portfolio) and a note for browsers without WebGPU. */
(function () {
  'use strict';
  const nodes = [...document.querySelectorAll('[data-es]')], title = document.title;
  nodes.forEach(node => { node.dataset.en = node.textContent; });
  const button = document.getElementById('rah-lang'), heading = document.querySelector('h1');
  function show(lang) {
    document.documentElement.lang = lang;
    nodes.forEach(node => { node.textContent = node.dataset[lang]; });
    document.title = lang === 'es' ? heading.dataset.es + ' | Raúl Arcos' : title;
    button.textContent = lang === 'es' ? 'ES / EN' : 'EN / ES';
    document.dispatchEvent(new CustomEvent('rah-lang', { detail: { lang } }));
  }
  button.addEventListener('click', () => {
    const lang = document.documentElement.lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('rah-lang', lang); } catch (error) { /* it still applies to this visit */ }
    show(lang);
  });
  let stored = null;
  try { stored = localStorage.getItem('rah-lang'); } catch (error) { /* storage blocked: English */ }
  show(stored === 'es' ? 'es' : 'en');
  document.getElementById('no-webgpu').hidden = !!navigator.gpu;
}());
