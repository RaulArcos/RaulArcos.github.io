// Visit counter (GoatCounter, no cookies). Stats: https://raularcos.goatcounter.com
// Pages inside an iframe and local servers are not counted.
(() => {
  'use strict';
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.dataset.goatcounter = 'https://raularcos.goatcounter.com/count';
  window.goatcounter = { ...window.goatcounter, no_onload: true };

  // The address can hold the code of a private online room, so only the path is sent.
  const withoutQuery = url => {
    try { const u = new URL(url); return u.origin + u.pathname; } catch { return ''; }
  };
  const count = vars => window.goatcounter.count?.(vars);

  script.onload = () => {
    const getData = window.goatcounter.get_data;
    window.goatcounter.get_data = vars => {
      const data = getData(vars);
      data.q = '';
      if (!data.e) {
        data.p = location.pathname.replace(/index\.html$/, '');
        data.r = withoutQuery(document.referrer);
      }
      return data;
    };
    const visit = () => {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', visit);
      count();
    };
    document.addEventListener('visibilitychange', visit);
    visit();
  };

  // Links that leave the site. Links inside the site already count as visits.
  const onClick = event => {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin === location.origin) return;
    const name = link.protocol === 'mailto:' ? 'email' : link.hostname.replace(/^www\./, '') + link.pathname.replace(/\/$/, '');
    if (name) count({ event: true, path: 'click: ' + name, title: 'From ' + location.pathname });
  };
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);

  document.head.append(script);
})();
