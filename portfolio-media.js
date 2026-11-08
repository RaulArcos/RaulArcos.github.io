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
    caption.textContent = image.closest('li').querySelector('h3').textContent + ' · ' + (position + 1) + '/' + list.length;
  }
  function translate() {
    title.textContent = label('Photographs', 'Fotografías');
    close.textContent = label('Close', 'Cerrar');
    prev.textContent = label('Previous', 'Anterior'); next.textContent = label('Next', 'Siguiente');
    document.querySelectorAll('.photo-zoom').forEach(button => button.setAttribute('aria-label', label('Enlarge: ', 'Ampliar: ') + button.querySelector('img').alt));
    document.querySelectorAll('[data-media-label="source"]').forEach(el => { el.textContent = label('Project source ↗', 'Código del proyecto ↗'); });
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
  function updateDemos() {
    if (!mosaic) return;
    mosaic.querySelectorAll('[data-demo]').forEach(cell => {
      let frame = cell.querySelector('iframe');
      if (visible && !paused && !document.hidden) {
        if (!frame) {
          frame = document.createElement('iframe');
          frame.title = cell.querySelector('span').textContent + ' simulated demo';
          frame.tabIndex = -1; frame.setAttribute('aria-hidden', 'true');
          frame.addEventListener('load', () => { if (frame.isConnected) cell.dataset.running = 'true'; });
          frame.src = 'overlays/demo/' + cell.dataset.demo + '.html?demo=1&embed=1&theme=original';
          cell.append(frame);
        }
      } else {
        if (frame) frame.remove();
        delete cell.dataset.running;
      }
      fitCell(cell);
    });
  }
  const resizer = new ResizeObserver(entries => entries.forEach(e => fitCell(e.target)));
  const watcher = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting; updateDemos();
  });
  function mount() {
    document.querySelectorAll('[data-project]').forEach(card => {
      const links = [...card.querySelectorAll('a')].filter(a => !a.closest('video'));
      links.forEach((a, i) => a.classList.add(i === 0 ? 'project-primary' : 'project-secondary'));
    });
    document.querySelectorAll('#timeline .rah-tl-photos img').forEach(image => {
      if (image.parentElement.classList.contains('photo-zoom')) return;
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'photo-zoom';
      image.replaceWith(button); button.append(image);
      button.addEventListener('click', () => {
        opener = button; showPhoto(images().indexOf(image)); dialog.showModal();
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
