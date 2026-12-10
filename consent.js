/* Cookie consent for Google Analytics (GA4, G-Q8YD4TDRXT).
   Loaded by one line in every page head: <script src="/consent.js?v=1" defer></script>
   - Nothing is requested from Google and no cookie is set until the visitor accepts.
   - The choice is kept in localStorage ("nutgraf-consent", a technical item) and asked
     again after six months.
   - Reject and Accept look the same. The banner links to the privacy page.
   - A "Cookie settings" link is added to the footer, after the Privacy link; any
     [data-consent-open] element or link to #cookie-settings reopens the banner.
   - Withdrawing consent switches GA off for the page and deletes its cookies.
   - window.gtag stays defined for the pages' own events (film_open, report_page_open);
     events from before a yes are dropped, not replayed.
   Texts follow <html lang>: Italian for "it", English otherwise. */
(function () {
  var ID = 'G-Q8YD4TDRXT';
  var KEY = 'nutgraf-consent';
  var MAX_AGE = 182 * 24 * 60 * 60 * 1000; // six months
  var IT = /^it\b/i.test(document.documentElement.lang || '');
  var T = IT ? {
    label: 'Consenso ai cookie',
    text: 'Usiamo Google Analytics per contare le visite. Imposta i suoi cookie solo se accettate.',
    policy: 'Informativa privacy',
    href: '/it/privacy/',
    reject: 'Rifiuta',
    accept: 'Accetta',
    granted: 'Ora sono accettati.',
    denied: 'Ora sono rifiutati.',
    settings: 'Impostazioni cookie'
  } : {
    label: 'Cookie consent',
    text: 'We use Google Analytics to count visits. It sets its cookies only if you accept.',
    policy: 'Privacy policy',
    href: '/privacy/',
    reject: 'Reject',
    accept: 'Accept',
    granted: 'You have accepted them.',
    denied: 'You have rejected them.',
    settings: 'Cookie settings'
  };

  window.dataLayer = window.dataLayer || [];
  function push() { window.dataLayer.push(arguments); }

  var state = read();
  var loaded = false;
  var banner = null;

  /* The pages call gtag() for their own events: pass them on only after a yes. */
  window.gtag = function () {
    if (state === 'granted') window.dataLayer.push(arguments);
  };

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && (v.c === 'granted' || v.c === 'denied') && Date.now() - v.t < MAX_AGE) return v.c;
    } catch (e) {}
    return null;
  }
  function save(c) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
  }

  function startAnalytics() {
    window['ga-disable-' + ID] = false;
    if (loaded) {
      push('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    loaded = true;
    push('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted'
    });
    push('js', new Date());
    push('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function stopAnalytics() {
    window['ga-disable-' + ID] = true;
    if (loaded) push('consent', 'update', { analytics_storage: 'denied' });
    var names = document.cookie.split(';').map(function (c) {
      return c.split('=')[0].trim();
    }).filter(function (n) { return /^_ga(_|$)/.test(n); });
    var parts = location.hostname.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++) domains.push('; domain=.' + parts.slice(i).join('.'));
    names.forEach(function (n) {
      domains.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  function choose(c) {
    state = c;
    save(c);
    if (c === 'granted') startAnalytics(); else stopAnalytics();
    close();
  }

  /* ---------- Banner ---------- */
  var CSS = [
    '.nc-banner{position:fixed;left:1rem;bottom:1rem;z-index:140;box-sizing:border-box;width:min(26rem,calc(100% - 2rem));',
    'padding:1.125rem 1.25rem 1.25rem;background:#0A0A0A;color:#EDE9E1;border:1px solid rgba(237,233,225,.18);',
    'font-family:var(--font-body,"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif);',
    'font-size:.875rem;line-height:1.5;text-align:left;animation:nc-in .35s cubic-bezier(.2,.7,.2,1) both}',
    '.nc-banner[hidden]{display:none}',
    '.nc-banner p{margin:0}',
    '.nc-banner a{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}',
    '.nc-banner a:hover{color:#9FF29A}',
    '.nc-banner .nc-status{margin-top:.5rem;color:rgba(237,233,225,.6)}',
    '.nc-banner .nc-status:empty{display:none}',
    '.nc-actions{display:flex;gap:.625rem;margin-top:1rem}',
    '.nc-actions button{flex:1;margin:0;padding:.6rem 1rem;font:inherit;font-weight:700;letter-spacing:.02em;',
    'color:#EDE9E1;background:transparent;border:1px solid #EDE9E1;border-radius:999px;cursor:pointer;',
    'transition:background-color .15s,color .15s,border-color .15s}',
    '.nc-actions button:hover{background:#9FF29A;border-color:#9FF29A;color:#0A0A0A}',
    '.nc-banner :focus-visible{outline:2px solid #9FF29A;outline-offset:2px}',
    '@keyframes nc-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}',
    '@media (max-width:599px){.nc-banner{left:.75rem;bottom:.75rem;width:calc(100% - 1.5rem)}}',
    '@media (prefers-reduced-motion:reduce){.nc-banner{animation:none}.nc-actions button{transition:none}}',
    '@media print{.nc-banner{display:none}}'
  ].join('');

  function build() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    banner = document.createElement('div');
    banner.className = 'nc-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', T.label);
    banner.hidden = true;
    banner.innerHTML =
      '<p>' + T.text + ' <a href="' + T.href + '">' + T.policy + '</a></p>' +
      '<p class="nc-status" aria-live="polite"></p>' +
      '<div class="nc-actions">' +
        '<button type="button" data-nc="denied">' + T.reject + '</button>' +
        '<button type="button" data-nc="granted">' + T.accept + '</button>' +
      '</div>';
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nc]');
      if (b) choose(b.getAttribute('data-nc'));
    });
    document.body.appendChild(banner);
  }

  function open(focus) {
    if (!banner) build();
    banner.querySelector('.nc-status').textContent = state ? T[state] : '';
    banner.hidden = false;
    if (focus) banner.querySelector('button').focus();
  }
  function close() {
    if (banner) banner.hidden = true;
  }

  /* Footer: "Cookie settings" after the Privacy link, styled like it */
  function addFooterLink() {
    var meta = document.querySelector('.footer-meta');
    if (!meta || meta.querySelector('a[href="#cookie-settings"]')) return;
    var a = document.createElement('a');
    a.href = '#cookie-settings';
    a.setAttribute('data-consent-open', '');
    a.textContent = T.settings;
    var legal = meta.querySelector('.footer-legal');
    if (legal) {
      a.className = legal.className;
      legal.insertAdjacentElement('afterend', a);
    } else {
      meta.appendChild(a);
    }
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-consent-open], a[href="#cookie-settings"]');
    if (!t) return;
    e.preventDefault();
    open(true);
  });

  function init() {
    addFooterLink();
    if (state === 'granted') startAnalytics();
    else if (!state) open(false);
    if (location.hash === '#cookie-settings') open(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
