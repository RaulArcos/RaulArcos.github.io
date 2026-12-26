/* Style switcher. The chosen style is a data-ui attribute on <html>; themes.css does the rest.
   Glass and metal also need a live background, which only exists while that style is on. */
(function () {
  'use strict';
  const root = document.documentElement;
  const STYLES = [
    ['normal', 'Normal', 'Normal'],
    ['glass', 'Glass', 'Cristal'],
    ['metal', 'Liquid metal', 'Metal líquido'],
    ['light', 'Light', 'Claro']
  ];
  const known = id => STYLES.some(s => s[0] === id);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let stored = null;
  try { stored = localStorage.getItem('rah-ui'); } catch (error) { /* storage blocked: start on normal */ }
  const asked = new URLSearchParams(location.search).get('ui');
  let onMount = null; // what a style has to add once the page is there
  let current = known(asked) ? asked : known(stored) ? stored : 'normal';
  root.dataset.ui = current;

  function layer(tag, className) {
    const el = document.createElement(tag);
    el.className = className; el.setAttribute('aria-hidden', 'true');
    document.body.prepend(el);
    return el;
  }

  /* One triangle that covers the canvas, and a program to paint it with. */
  function link(gl, vertex, fragment) {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, 'p');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    return program;
  }
  function release(gl) { const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); }

  /* Glass: the timeline photos, always slightly out of focus, change as the page scrolls.
     The change follows the iPhone Duo unfolding: blur and shade sweep across the photo from the
     fold, it stretches, and the next one comes into focus behind it. The blur curve comes from
     github.com/chuspeeism/iphone-duo (MIT). Nothing is drawn while the page is still. */
  function glass() {
    const ORDER = ['fs-germany-2022', 'riyadh-2025', 'fs-spain-2024-1', 'graduation-2024', 'fs-spain-2024-2']; // and round again
    const TRAVEL = 1.7; // screens of scrolling from one photo to the next
    let PHOTOS = [ORDER[0]];
    const canvas = layer('canvas', 'ui-surface');
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false });
    if (!gl) return () => canvas.remove(); // themes.css shows the first photo, blurred
    const program = link(gl, `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`, `#version 300 es
precision highp float;
uniform sampler2D a, b; uniform vec2 r, sa, sb; uniform float t;
out vec4 o;
const float SOFT = 7.;
vec3 photo(sampler2D m, vec2 size, vec2 uv, float stretch, float radius){
  float view = r.x/r.y, own = size.x/size.y;
  vec2 fit = view > own ? vec2(1., own/view) : vec2(view/own, 1.);
  uv.x = 1. - (1. - uv.x)/stretch;
  vec2 st = (uv - .5)*fit + .5;
  float lod = max(0., log2(radius/2.2));
  vec3 c = vec3(0.);
  for (int i = 0; i < 16; i++) {
    float k = float(i) + .5, d = sqrt(k/16.)*radius, w = k*2.39996;
    c += textureLod(m, st + vec2(cos(w), sin(w))*d/size, lod).rgb;
  }
  return c/16.;
}
void main(){
  vec2 uv = gl_FragCoord.xy/r;
  // The fold leads on the right and the left follows.
  float q = clamp(t*1.6 - .6*(1. - uv.x), 0., 1.);
  float fold = sin(q*3.14159265);
  float radius = SOFT + 65.*pow(fold, 1.35);
  float mixAB = smoothstep(.38, .62, q);
  vec3 c = vec3(0.);
  if (mixAB < 1.) c += (1. - mixAB)*photo(a, sa, uv, 1. + .16*q, radius);
  if (mixAB > 0.) c += mixAB*photo(b, sb, uv, 1. + .16*(1. - q), radius);
  // Highlights are held down so white text reads on any photo; hues stay as they are.
  float l = max(dot(c, vec3(.2126, .7152, .0722)), .001);
  c = mix(vec3(l), c, 1.2)*(.40*(1. - exp(-l/.38))/l);
  c *= 1. - .55*pow(fold, 1.6);
  o = vec4(clamp(c, 0., 1.), 1.);
}`);
    if (!program) return () => canvas.remove();
    const u = {};
    ['a', 'b', 'r', 'sa', 'sb', 't'].forEach(name => { u[name] = gl.getUniformLocation(program, name); });
    gl.uniform1i(u.a, 0); gl.uniform1i(u.b, 1);
    const photos = new Map(); // index -> { texture, size } once loaded, null while loading
    let at = 0, target = 0, frame = 0, last = 0, off = false;

    async function load(i) {
      if (photos.has(i) || i < 0 || i >= PHOTOS.length) return;
      photos.set(i, null);
      const name = PHOTOS[i];
      try {
        const reply = await fetch('assets/glass/' + name + '.webp');
        if (!reply.ok) throw new Error(reply.status);
        const image = await createImageBitmap(await reply.blob(), { imageOrientation: 'flipY' });
        if (off || PHOTOS[i] !== name || !photos.has(i)) return;
        const texture = gl.createTexture();
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
        photos.set(i, { texture, size: [image.width, image.height] });
        image.close();
        request();
      } catch (error) { photos.delete(i); }
    }
    function keepNear(i) {
      [i, i + 1, i - 1, i + 2].forEach(load);
      photos.forEach((photo, n) => {
        if (photo && Math.abs(n - i) > 3) { gl.deleteTexture(photo.texture); photos.delete(n); }
      });
    }
    function draw() {
      const i = Math.min(PHOTOS.length - 2, Math.floor(at)), part = at - i;
      keepNear(Math.round(at));
      const first = photos.get(i), second = photos.get(i + 1);
      if (!first && !second) return;
      // Each photo rests for a while; the fold takes the middle of the way to the next.
      let t = Math.min(1, Math.max(0, (part - .06) / .88));
      if (still.matches) t = Math.round(t);
      if (!first) t = 1; else if (!second) t = 0;
      [[first || second, u.sa], [second || first, u.sb]].forEach(([photo, size], unit) => {
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, photo.texture);
        gl.uniform2fv(size, photo.size);
      });
      gl.uniform2f(u.r, canvas.width, canvas.height); gl.uniform1f(u.t, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function step(now) {
      frame = 0;
      if (off) return;
      // Drift towards the scroll position, at the same pace on any screen.
      const passed = last ? Math.min(50, now - last) : 16;
      last = now;
      const gap = target - at;
      at = still.matches || Math.abs(gap) < .002 ? target : at + gap * (1 - Math.exp(-passed / 280));
      draw();
      if (at !== target) request(); else last = 0;
    }
    // As many photos as fit the page at that pace, going round the list.
    function pick(room) {
      const count = Math.max(2, Math.round(room / (innerHeight * TRAVEL)) + 1);
      if (count === PHOTOS.length) return;
      at *= (count - 1) / Math.max(1, PHOTOS.length - 1);
      PHOTOS = Array.from({ length: count }, (_, i) => ORDER[i % ORDER.length]);
      photos.forEach(photo => { if (photo) gl.deleteTexture(photo.texture); });
      photos.clear();
    }
    function request() { if (!frame && !off) frame = requestAnimationFrame(step); }
    function onScroll() {
      const room = document.documentElement.scrollHeight - innerHeight;
      pick(room);
      target = room > 0 ? Math.min(1, Math.max(0, scrollY / room)) * (PHOTOS.length - 1) : 0;
      request();
    }
    function size() {
      const scale = Math.min(.5, 960 / innerWidth); // the photo is soft anyway
      canvas.width = Math.round(innerWidth * scale); canvas.height = Math.round(innerHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      onScroll();
    }
    size();
    at = target;
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', size);
    return () => {
      off = true; cancelAnimationFrame(frame);
      removeEventListener('scroll', onScroll); removeEventListener('resize', size);
      release(gl); canvas.remove();
    };
  }

  /* Liquid metal: the timeline as a Cover Flow standing on a polished floor, after the
     one in affectUI (MIT). It is built from the timeline list, which stays as the source of
     the photos and texts, and goes round in a loop. */
  function coverFlow() {
    const list = document.querySelector('#timeline ol');
    if (!list || list.closest('x-dc')) return null;
    // Looked up each time: the page can rebuild the list while it starts.
    const photos = () => [...document.querySelectorAll('#timeline ol .rah-tl-photos img')];
    const count = photos().length;
    if (!count) return null;
    const flow = document.createElement('div');
    flow.className = 'ui-flow';
    flow.innerHTML = '<div class="ui-flow-stage" role="group"></div><div class="ui-flow-foot"><button type="button" class="ui-flow-nav">\u2039</button>'
      + '<div class="ui-flow-text" aria-live="polite"><h3></h3><p></p></div><button type="button" class="ui-flow-nav">\u203a</button></div>';
    const stage = flow.firstChild, [back, forward] = flow.querySelectorAll('.ui-flow-nav');
    const heading = flow.querySelector('h3'), text = flow.querySelector('p');
    const covers = photos().map((img, i) => {
      const cover = document.createElement('button');
      cover.type = 'button'; cover.className = 'ui-flow-cover'; cover.draggable = false;
      const face = img.cloneNode(); face.removeAttribute('style'); face.draggable = false;
      const mirror = face.cloneNode(); mirror.alt = '';
      const floor = document.createElement('span');
      floor.className = 'ui-flow-mirror'; floor.append(mirror);
      cover.append(face, floor);
      cover.addEventListener('click', () => { if (!moved) { if (i === front()) open(i); else go(target + offset(i, target)); } });
      stage.append(cover);
      return cover;
    });
    let pos = 0, target = 0, speed = 0, frame = 0, last = 0, shown = -1, width = 0, moved = false, drag = null;
    // Shortest way round the loop from a position to a cover.
    const offset = (i, from) => { const d = ((i - from) % count + count) % count; return d > count / 2 ? d - count : d; };
    const front = () => ((Math.round(target) % count) + count) % count;

    function open(i) {
      const zoom = photos()[i].closest('button');
      if (!zoom) return;
      zoom.click();
      const viewer = document.querySelector('.photo-viewer');
      if (viewer) viewer.addEventListener('close', () => covers[front()].focus(), { once: true });
    }
    function describe() {
      const li = photos()[shown].closest('li'), date = li.querySelector('[data-i18n$=".date"]').textContent;
      heading.textContent = li.querySelector('h3').textContent;
      text.textContent = date + '. ' + li.querySelector('p').textContent;
      const es = root.lang === 'es';
      stage.setAttribute('aria-label', es ? 'Fotos de la trayectoria' : 'Timeline photos');
      back.setAttribute('aria-label', es ? 'Anterior' : 'Previous');
      forward.setAttribute('aria-label', es ? 'Siguiente' : 'Next');
    }
    function paint() {
      covers.forEach((cover, i) => {
        const d = offset(i, pos), far = Math.abs(d), turn = Math.min(far, 1), side = Math.sign(d);
        const hidden = far > 4;
        cover.style.visibility = hidden ? 'hidden' : '';
        if (hidden) return;
        const x = side * (turn * width * .74 + Math.max(far - 1, 0) * width * .25);
        cover.style.transform = `translate3d(${x.toFixed(1)}px,0,${(-turn * width * .6).toFixed(1)}px) rotateY(${(-side * turn * 58).toFixed(2)}deg)`;
        cover.style.zIndex = 100 - Math.round(far * 10);
        cover.style.opacity = Math.min(1, 4 - far).toFixed(2);
        cover.style.setProperty('--away', turn.toFixed(2));
      });
      const now = ((Math.round(pos) % count) + count) % count;
      if (now === shown) return;
      shown = now;
      covers.forEach((cover, i) => { cover.tabIndex = i === now ? 0 : -1; });
      describe();
    }
    function step(now) {
      const dt = Math.min(now - last, 32) / 1000;
      last = now;
      speed += (190 * (target - pos) - 25.4 * speed) * dt;
      pos += speed * dt;
      if (Math.abs(target - pos) < .001 && Math.abs(speed) < .005) { pos = target; speed = 0; frame = 0; paint(); return; }
      paint();
      frame = requestAnimationFrame(step);
    }
    function go(to) {
      target = Math.round(to);
      if (still.matches) { pos = target; speed = 0; paint(); return; }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    }
    back.addEventListener('click', () => go(target - 1));
    forward.addEventListener('click', () => go(target + 1));
    stage.addEventListener('keydown', event => {
      const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!move) return;
      event.preventDefault(); go(target + move); covers[front()].focus({ preventScroll: true });
    });
    stage.addEventListener('pointerdown', event => {
      moved = false;
      if (event.button === 0) drag = { id: event.pointerId, x: event.clientX, from: pos, lastX: event.clientX, time: event.timeStamp, flick: 0 };
    });
    stage.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId) return;
      if (!moved && Math.abs(event.clientX - drag.x) < 6) return;
      if (!moved) { moved = true; stage.setPointerCapture(event.pointerId); }
      cancelAnimationFrame(frame); frame = 0; speed = 0;
      drag.flick = (drag.lastX - event.clientX) / Math.max(1, event.timeStamp - drag.time);
      drag.lastX = event.clientX; drag.time = event.timeStamp;
      pos = target = drag.from - (event.clientX - drag.x) / (width * .5);
      paint();
    });
    const drop = () => { if (drag && moved) go(pos + Math.max(-2, Math.min(2, drag.flick * .6))); drag = null; };
    stage.addEventListener('pointerup', drop);
    stage.addEventListener('pointercancel', drop);
    const fit = new ResizeObserver(() => {
      width = Math.min(480, flow.clientWidth * .66);
      flow.style.setProperty('--w', Math.round(width) + 'px');
      paint();
    });
    document.addEventListener('rah-lang', describe);
    list.after(flow);
    fit.observe(flow);
    return { flow, stop() { cancelAnimationFrame(frame); fit.disconnect(); document.removeEventListener('rah-lang', describe); flow.remove(); } };
  }

  /* Liquid metal: one iridescent liquid that runs through the edges of the interface. It is
     drawn once, small, in page coordinates; every edge on screen shows its own piece of it, so
     the colours carry on from one element to the next. The edge is thin, pools in places and
     swells towards the pointer. One shared drawing for all the edges is the idea of metal-fx
     (github.com/Jakubantalik/metal-fx, MIT); the code is ours. */
  function liquidEdges() {
    // selector, thickness at rest, how much it pools, how far it may bulge outwards
    const KINDS = [
      ['.rah-hero-photo', 5, 17, 18], ['[data-project]', 1.6, 7, 0], ['.rl-card', 1.6, 6, 0],
      ['.rah-email-cta', 2, 2.5, 5], ['.rl-hero-cta', 1.4, 2.5, 4], ['.rl-card .rl-btn', 1.2, 2, 0],
      ['.ui-picker summary', 1.2, 1.8, 0], ['#rah-lang', 1.2, 1.8, 0], ['.ui-flow-nav', 1.6, 2.5, 3], ['.ui-drop', 1.5, 2.2, 0]
    ];
    const source = document.createElement('canvas');
    const gl = source.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    const program = gl && link(gl, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', `precision highp float;
uniform vec2 r, view; uniform float t, top;
vec3 ramp(float x){
  vec3 a = vec3(.05,.03,.12), b = vec3(.42,.20,.86), c = vec3(.22,.42,.98), d = vec3(.92,.94,1.), e = vec3(1.,.72,.44);
  x = fract(x)*5.;
  float s = smoothstep(.08, .92, fract(x));
  if (x < 1.) return mix(a, b, s);
  if (x < 2.) return mix(b, c, s);
  if (x < 3.) return mix(c, d, s);
  if (x < 4.) return mix(d, e, s);
  return mix(e, a, s);
}
void main(){
  vec2 p = vec2(gl_FragCoord.x/r.x*view.x, (1. - gl_FragCoord.y/r.y)*view.y + top)/420.;
  p += .34*sin(p.yx*1.9 + vec2(t*.33, -t*.27));
  p += .17*sin(p.yx*4.1 + vec2(-t*.41, t*.36) + 1.7);
  float v = .34*p.x + .27*p.y + .15*sin(p.x*2.3 - p.y*1.7 + t*.22);
  // Red and blue run slightly ahead and behind, like the edge of a lens.
  gl_FragColor = vec4(ramp(v - .012).r, ramp(v).g, ramp(v + .012).b, 1.);
}`);
    if (!program) return { find() {}, stop() {} }; // themes.css leaves a plain glint on every edge
    const u = {};
    ['r', 'view', 't', 'top'].forEach(name => { u[name] = gl.getUniformLocation(program, name); });
    const edges = new Map(); // element -> its edge
    let time = 6, timer = 0, scrollEnd = 0, scrolling = false, off = false, mouse = null, last = 0;

    function outline(edge) {
      const { host, canvas, out } = edge, w = host.offsetWidth, h = host.offsetHeight;
      if (!w || !h) return;
      const scale = Math.min(devicePixelRatio || 1, w * h > 120000 ? 1.25 : 2);
      canvas.width = Math.round((w + out * 2) * scale); canvas.height = Math.round((h + out * 2) * scale);
      canvas.style.cssText = `left:${-out - host.clientLeft}px;top:${-out - host.clientTop}px;width:${w + out * 2}px;height:${h + out * 2}px`;
      const round = Math.min(parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0, w / 2, h / 2);
      const points = [], straight = (x1, y1, x2, y2, nx, ny) => {
        const steps = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 16));
        for (let i = 0; i < steps; i++) points.push([x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps, nx, ny]);
      }, corner = (x, y, from) => {
        const steps = Math.max(2, Math.round(round * 1.57 / 7));
        for (let i = 0; i < steps; i++) { const a = from + Math.PI / 2 * i / steps; points.push([x + Math.cos(a) * round, y + Math.sin(a) * round, Math.cos(a), Math.sin(a)]); }
      };
      straight(round, 0, w - round, 0, 0, -1); corner(w - round, round, -Math.PI / 2);
      straight(w, round, w, h - round, 1, 0); corner(w - round, h - round, 0);
      straight(w - round, h, round, h, 0, 1); corner(round, h - round, Math.PI / 2);
      straight(0, h - round, 0, round, -1, 0); corner(round, round, Math.PI);
      Object.assign(edge, { w, h, scale, round, points });
    }
    function trace(c, spots) {
      const n = spots.length, mid = i => [(spots[i][0] + spots[(i + 1) % n][0]) / 2, (spots[i][1] + spots[(i + 1) % n][1]) / 2];
      let [x, y] = mid(n - 1);
      c.moveTo(x, y);
      for (let i = 0; i < n; i++) { [x, y] = mid(i); c.quadraticCurveTo(spots[i][0], spots[i][1], x, y); }
      c.closePath();
    }
    function paint(edge, box) {
      const { c, w, h, out, scale, round, points, thin, pool } = edge;
      if (!points) return;
      const reach = Math.max(70, Math.min(170, w * .4)), inner = [], outer = [];
      const near = mouse && mouse.x > box.left - reach && mouse.x < box.right + reach && mouse.y > box.top - reach && mouse.y < box.bottom + reach;
      const px = box.left + scrollX, py = box.top + scrollY;
      for (const [x, y, nx, ny] of points) {
        const wave = Math.sin((px + x) * .024 + (py + y) * .009 + time * .8) + Math.sin((py + y) * .029 - time * .63 + (px + x) * .011) + .5 * Math.sin((px + x - py - y) * .047 + time * 1.1);
        let swell = Math.max(0, wave * .44) ** 1.7 * pool;
        if (near) { const d = ((box.left + x - mouse.x) ** 2 + (box.top + y - mouse.y) ** 2) / (reach * reach); swell += pool * .9 * edge.pull * Math.exp(-d * 3); }
        const depth = thin + swell * (out ? .55 : 1);
        inner.push([x - nx * depth, y - ny * depth]);
        if (out) { const rise = Math.min(out - 1, swell * .75); outer.push([x + nx * rise, y + ny * rise]); }
      }
      c.setTransform(scale, 0, 0, scale, out * scale, out * scale);
      c.globalCompositeOperation = 'source-over';
      c.clearRect(-out, -out, w + out * 2, h + out * 2);
      c.beginPath();
      if (out) trace(c, outer); else c.roundRect(0, 0, w, h, round);
      trace(c, inner);
      c.fill('evenodd');
      c.globalCompositeOperation = 'source-in';
      const kx = source.width / innerWidth, ky = source.height / innerHeight;
      c.drawImage(source, (box.left - out) * kx, (box.top - out) * ky, (w + out * 2) * kx, (h + out * 2) * ky, -out, -out, w + out * 2, h + out * 2);
      // A bright lip on the inner side gives the liquid some volume.
      c.globalCompositeOperation = 'source-atop';
      c.beginPath(); trace(c, inner);
      c.strokeStyle = thin < 1.5 ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.5)'; c.lineWidth = thin > 3 ? 2 : 1; c.stroke();
    }
    function draw() {
      const live = [...edges.values()].filter(edge => edge.seen && edge.host.isConnected);
      if (!live.length) return;
      const boxes = live.map(edge => edge.host.getBoundingClientRect());
      gl.uniform1f(u.t, time); gl.uniform1f(u.top, scrollY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      live.forEach((edge, i) => {
        const b = boxes[i], over = mouse && mouse.x > b.left - 60 && mouse.x < b.right + 60 && mouse.y > b.top - 60 && mouse.y < b.bottom + 60;
        edge.pull += ((over ? 1 : 0) - edge.pull) * .18;
        if (b.bottom > -40 && b.top < innerHeight + 40) paint(edge, b);
      });
    }
    function loop() {
      clearTimeout(timer);
      if (off || scrolling || still.matches || document.hidden) return;
      timer = setTimeout(() => requestAnimationFrame(now => {
        if (off) return;
        time += Math.min(.1, (now - last) / 1000); last = now;
        draw(); loop();
      }), 26);
    }
    const sizes = new ResizeObserver(entries => {
      entries.forEach(entry => { const edge = edges.get(entry.target); if (edge) outline(edge); });
      draw();
    });
    const watch = new IntersectionObserver(entries => {
      entries.forEach(entry => { const edge = edges.get(entry.target); if (edge) edge.seen = entry.isIntersecting; });
      draw();
    }, { rootMargin: '120px' });
    function find() {
      edges.forEach((edge, host) => {
        if (host.isConnected) { if (edge.canvas.parentNode !== host) host.append(edge.canvas); return; }
        sizes.unobserve(host); watch.unobserve(host); edges.delete(host);
      });
      for (const [selector, thin, pool, out] of KINDS) document.querySelectorAll(selector).forEach(host => {
        if (edges.has(host)) return;
        const canvas = document.createElement('canvas');
        canvas.className = 'ui-edge'; canvas.setAttribute('aria-hidden', 'true');
        edges.set(host, { host, canvas, c: canvas.getContext('2d'), thin, pool, out, pull: 0, seen: false });
        host.append(canvas);
        sizes.observe(host, { box: 'border-box' }); watch.observe(host);
      });
    }
    function fit() {
      source.width = Math.round(innerWidth / 3); source.height = Math.round(innerHeight / 3);
      gl.viewport(0, 0, source.width, source.height);
      gl.uniform2f(u.r, source.width, source.height); gl.uniform2f(u.view, innerWidth, innerHeight);
      draw();
    }
    function onScroll() {
      scrolling = true; clearTimeout(scrollEnd);
      scrollEnd = setTimeout(() => { scrolling = false; if (still.matches) draw(); loop(); }, 120);
    }
    const onMove = event => { mouse = event.pointerType === 'touch' ? null : { x: event.clientX, y: event.clientY }; };
    const onLeave = () => { mouse = null; };
    fit(); find(); loop();
    addEventListener('resize', fit);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', loop);
    still.addEventListener('change', loop);
    return { find, stop() {
      off = true; clearTimeout(timer); clearTimeout(scrollEnd); sizes.disconnect(); watch.disconnect();
      removeEventListener('resize', fit); removeEventListener('scroll', onScroll); removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', loop); still.removeEventListener('change', loop);
      edges.forEach(edge => edge.canvas.remove()); release(gl);
    } };
  }

  /* Liquid metal: a drop in the menu that marks the section on screen and runs to the link
     under the pointer or the focus. */
  function menuDrop() {
    const nav = document.querySelector('.rah-nav');
    if (!nav || nav.closest('x-dc')) return null;
    const drop = document.createElement('span');
    drop.className = 'ui-drop'; drop.setAttribute('aria-hidden', 'true');
    nav.append(drop);
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    let held = null, shown = null, frame = 0;
    function current() {
      let found = null;
      links.forEach(a => { const s = document.getElementById(a.hash.slice(1)); if (s && s.getBoundingClientRect().top < innerHeight * .4) found = a; });
      if (scrollY + innerHeight > root.scrollHeight - 4) found = links[links.length - 1];
      return found;
    }
    function place() {
      frame = 0;
      const link = held || current();
      if (!link) { drop.style.opacity = 0; shown = null; return; }
      const x = link.offsetLeft, w = link.offsetWidth;
      drop.style.top = link.offsetTop + link.offsetHeight / 2 + 'px';
      if (!held && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: x + w / 2 - nav.clientWidth / 2, behavior: still.matches ? 'auto' : 'smooth' });
      if (!shown) { drop.style.transition = 'none'; }
      drop.style.width = w + 'px'; drop.style.transform = `translateX(${x}px)`;
      if (!shown) { drop.offsetWidth; drop.style.transition = ''; }
      drop.style.opacity = 1; shown = link;
    }
    const ask = () => { if (!frame) frame = requestAnimationFrame(place); };
    const over = event => { const a = event.target.closest('a'); if (a) { held = a; ask(); } };
    const leave = () => { held = null; ask(); };
    nav.addEventListener('pointerover', over); nav.addEventListener('pointerleave', leave);
    nav.addEventListener('focusin', over); nav.addEventListener('focusout', leave);
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    document.addEventListener('rah-lang', ask);
    place();
    return { drop, stop() {
      cancelAnimationFrame(frame);
      nav.removeEventListener('pointerover', over); nav.removeEventListener('pointerleave', leave);
      nav.removeEventListener('focusin', over); nav.removeEventListener('focusout', leave);
      removeEventListener('scroll', ask); removeEventListener('resize', ask);
      document.removeEventListener('rah-lang', ask); drop.remove();
    } };
  }

  function metal() {
    let flow = null, drop = null, edges = null;
    onMount = () => {
      if (document.querySelector('x-dc')) return;
      if (!flow || !flow.flow.isConnected) { if (flow) flow.stop(); flow = coverFlow(); }
      if (!drop || !drop.drop.isConnected) { if (drop) drop.stop(); drop = menuDrop(); }
      if (!edges) edges = liquidEdges(); else edges.find();
    };
    onMount();
    return () => { onMount = null; [flow, drop, edges].forEach(part => { if (part) part.stop(); }); };
  }

  const BACKGROUNDS = { glass, metal };
  let stop = null;
  function background() {
    if (stop) { stop(); stop = null; }
    if (BACKGROUNDS[current]) stop = BACKGROUNDS[current]();
  }
  function choose(id) {
    if (!known(id) || id === current) return;
    current = id;
    try { localStorage.setItem('rah-ui', id); } catch (error) { /* it still applies to this visit */ }
    const apply = () => { root.dataset.ui = id; background(); };
    if (document.startViewTransition && !still.matches) document.startViewTransition(apply); else apply();
  }

  /* The menu sits beside the language button: native radios, so arrows and Tab just work. */
  const picker = document.createElement('details');
  picker.className = 'ui-picker';
  picker.innerHTML = '<summary></summary><fieldset><legend></legend>' + STYLES.map(([id]) =>
    '<label><input type="radio" name="rah-ui" value="' + id + '"><i data-swatch="' + id + '"></i><span></span></label>').join('') + '</fieldset>';
  function translate(event) {
    let lang = event && event.detail && event.detail.lang;
    try { lang = lang || localStorage.getItem('rah-lang'); } catch (error) { /* English */ }
    const es = lang === 'es';
    picker.querySelector('summary').textContent = es ? 'Estilo' : 'Style';
    picker.querySelector('legend').textContent = es ? 'Estilo de la web' : 'Site style';
    picker.querySelectorAll('label').forEach((label, i) => { label.querySelector('span').textContent = STYLES[i][es ? 2 : 1]; });
  }
  picker.addEventListener('change', event => choose(event.target.value));
  document.addEventListener('pointerdown', event => { if (picker.open && !picker.contains(event.target)) picker.open = false; });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) { picker.open = false; picker.querySelector('summary').focus(); }
  });
  function mount() {
    if (onMount) onMount();
    // <x-dc> is the raw template, read once and then replaced: wait for the real header.
    const slot = document.getElementById('ui-slot');
    if (!slot || slot.contains(picker) || slot.closest('x-dc')) return;
    slot.append(picker);
    picker.querySelector('[value="' + current + '"]').checked = true;
    translate();
  }
  document.addEventListener('rah-lang', translate);
  function start() {
    background(); mount();
    new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
}());
