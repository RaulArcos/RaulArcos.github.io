(function () {
  'use strict';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches, visible = false, mosaic = null, opener = null, position = 0;
  const spanish = () => document.documentElement.lang === 'es';
  const label = (en, es) => spanish() ? es : en;
  const dialog = document.createElement('dialog');
  dialog.className = 'photo-viewer';
  dialog.setAttribute('aria-labelledby', 'photo-viewer-title');
  const head = document.createElement('header'), title = document.createElement('h2');
  title.id = 'photo-viewer-title';
  const close = document.createElement('button');
  close.type = 'button';
  const figure = document.createElement('figure'), photo = document.createElement('img');
  const caption = document.createElement('figcaption'), foot = document.createElement('footer');
  const prev = document.createElement('button'), next = document.createElement('button');
  prev.type = next.type = 'button';
  head.append(title, close); figure.append(photo, caption); foot.append(prev, next);
  dialog.append(head, figure, foot);
  const images = () => [...document.querySelectorAll('#timeline .rah-tl-photos img')];
  function showPhoto(index) {
    const list = images();
    position = (index + list.length) % list.length;
    const image = list[position];
    photo.src = image.currentSrc || image.src; photo.alt = image.alt;
    caption.textContent = (image.dataset.place || image.closest('li').querySelector('h3').textContent) + ' · ' + (position + 1) + '/' + list.length;
  }
  // The photo grows out of the thumbnail that was clicked, cropped like it at first.
  function growFrom(rect) {
    if (motion.matches || typeof photo.animate !== 'function') return;
    const end = photo.getBoundingClientRect();
    if (!end.width || !end.height || !rect.width) return;
    const scale = Math.max(rect.width / end.width, rect.height / end.height);
    const x = rect.left + rect.width / 2 - end.left - end.width / 2, y = rect.top + rect.height / 2 - end.top - end.height / 2;
    const cutX = Math.max(0, (end.width - rect.width / scale) / 2), cutY = Math.max(0, (end.height - rect.height / scale) / 2);
    photo.animate([
      { transform: `translate(${x}px, ${y}px) scale(${scale})`, clipPath: `inset(${cutY}px ${cutX}px)` },
      { transform: 'none', clipPath: 'inset(0px 0px)' },
    ], { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
  function translate() {
    title.textContent = label('Photographs', 'Fotografías');
    close.textContent = label('Close', 'Cerrar');
    prev.textContent = label('Previous', 'Anterior'); next.textContent = label('Next', 'Siguiente');
    document.querySelectorAll('.photo-zoom').forEach(button => button.setAttribute('aria-label', label('Enlarge: ', 'Ampliar: ') + button.querySelector('img').alt));
    document.querySelectorAll('[data-media-label="source"]').forEach(el => { el.textContent = label('Source on GitHub ↗', 'Código en GitHub ↗'); });
    const control = document.getElementById('mosaic-playback');
    if (control) {
      control.textContent = paused ? label('Play demos', 'Reproducir demos') : label('Pause demos', 'Pausar demos');
      control.setAttribute('aria-pressed', String(!paused));
    }
    const status = document.querySelector('[data-media-label="simulation"]');
    if (status) status.textContent = label('Simulated telemetry, not a live race', 'Telemetría simulada, no es una carrera en directo');
    if (dialog.open) showPhoto(position);
  }
  close.addEventListener('click', () => dialog.close());
  prev.addEventListener('click', () => showPhoto(position - 1));
  next.addEventListener('click', () => showPhoto(position + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(position - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(position + 1); }
  });
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => { if (opener && opener.isConnected) opener.focus(); });
  function fitCell(cell) {
    const w = Number(cell.dataset.width), h = Number(cell.dataset.height);
    const scale = Math.min((cell.clientWidth - 16) / w, (cell.clientHeight - 36) / h, 1);
    cell.querySelectorAll('img, iframe').forEach(el => {
      el.style.width = w + 'px'; el.style.height = h + 'px';
      el.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
    });
  }
  // The demos are four embedded pages. They load one at a time, stay loaded, and
  // freeze while the page is scrolling so they never compete with it.
  let scrolling = false, scrollEnd = 0;
  function updateDemos() {
    if (!mosaic) return;
    const run = visible && !paused && !document.hidden && !scrolling;
    const cells = [...mosaic.querySelectorAll('[data-demo]')];
    cells.forEach(cell => {
      const frame = cell.querySelector('iframe');
      const demo = frame && cell.dataset.running && frame.contentWindow.RAHDemo;
      if (demo && demo.paused === run) demo[run ? 'resume' : 'pause']();
      fitCell(cell);
    });
    const next = cells.find(cell => !cell.dataset.running);
    if (!run || !next || next.querySelector('iframe')) return;
    const frame = document.createElement('iframe');
    frame.title = next.querySelector('span').textContent + ' simulated demo';
    frame.tabIndex = -1; frame.setAttribute('aria-hidden', 'true');
    frame.addEventListener('load', () => { if (frame.isConnected) { next.dataset.running = 'true'; updateDemos(); } });
    frame.src = 'overlays/demo/' + next.dataset.demo + '.html?demo=1&embed=1&theme=original&fps=12';
    next.append(frame);
    fitCell(next);
  }
  addEventListener('scroll', () => {
    if (!visible) return;
    clearTimeout(scrollEnd);
    scrollEnd = setTimeout(() => { scrolling = false; updateDemos(); }, 180);
    if (!scrolling) { scrolling = true; updateDemos(); }
  }, { passive: true });
  const resizer = new ResizeObserver(entries => entries.forEach(e => fitCell(e.target)));
  const watcher = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting; updateDemos();
  });
  function mount() {
    // <x-dc> is the raw template: anything added there is copied without its listeners.
    if (document.querySelector('x-dc')) return;
    document.querySelectorAll('[data-project]').forEach(card => {
      const links = [...card.querySelectorAll('a')].filter(a => !a.closest('video'));
      links.forEach((a, i) => a.classList.add(i === 0 ? 'project-primary' : 'project-secondary'));
    });
    document.querySelectorAll('#timeline .rah-tl-photos img').forEach(image => {
      if (image.parentElement.classList.contains('photo-zoom')) return;
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'photo-zoom'; button.style.setProperty('--ratio', image.getAttribute('width') / image.getAttribute('height'));
      image.replaceWith(button); button.append(image);
      button.addEventListener('click', () => {
        const from = button.getBoundingClientRect();
        opener = button; showPhoto(images().indexOf(image)); dialog.showModal();
        photo.decode().then(() => growFrom(from), () => {});
      });
    });
    const current = document.getElementById('project-overlay-mosaic');
    if (mosaic !== current) {
      if (mosaic) { watcher.unobserve(mosaic); mosaic.querySelectorAll('[data-demo]').forEach(c => resizer.unobserve(c)); }
      mosaic = current;
      if (mosaic) {
        watcher.observe(mosaic);
        mosaic.querySelectorAll('[data-demo]').forEach(c => resizer.observe(c));
        document.getElementById('mosaic-playback').addEventListener('click', () => { paused = !paused; updateDemos(); translate(); });
      }
    }
    translate();
  }
  document.body.append(dialog);
  const mounts = new MutationObserver(records => {
    if (records.some(r => [...r.addedNodes].some(n => n.nodeType === 1))) mount();
  });
  mounts.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', () => {
    updateDemos();
    if (document.hidden) document.querySelectorAll('.project-video').forEach(v => v.pause());
  });
  document.addEventListener('rah-lang', translate);
  motion.addEventListener('change', event => { paused = event.matches; updateDemos(); translate(); });
  mount();
}());
