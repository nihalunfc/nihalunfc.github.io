/* Site header, footer and light/dark theme for nihalsulaiman.com. One file for every page.

   How a page uses it:
     in <head>, after the stylesheet: a plain script tag loading /assets/header.js (not deferred)
     <body> <site-header></site-header> ... page ... <site-footer></site-footer>
   A full-screen app can leave out <site-header>: the script then only applies the saved theme.

   URL scheme (one site, root-relative links, every page is a folder with index.html):
     /                                home
     /<section>/                      section index: projects, tools, learn, blog, sectors, about, now, log
     /<section>/<item>/               one item: /projects/bi-toolkit/, /tools/shift-scheduler/, /blog/<post>/
     /<section>/<item>/<page>/        a page of that item: /tools/shift-scheduler/hotels/ (an edition),
                                      /swarm/grid-batteries/ (a demo)
     /tools/<tool>/<edition>/<view>/  a view inside a tool app (no #/ routes)
   Full map and rules: /site-structure.md. A #fragment only ever points inside the same page.

   Theme: three choices, cycled by the header button: light, dark and night (red). Saved in
   localStorage "nihal.theme" ("light", "dark" or "red"); with nothing saved the page follows the
   device's light or dark setting. Set as <html data-theme="light|dark">; night mode is dark plus
   <html data-night="red">, so every dark-theme rule still applies and a red filter layer on top
   (CSS below) takes out blue and green light. A "themechange" event is sent on window when it
   changes. */
(function () {
  'use strict';
  var KEY = 'nihal.theme';
  var root = document.documentElement;

  var THEMES = ['light', 'dark', 'red'];
  var NAMES = { light: 'light', dark: 'dark', red: 'night (red)' };
  var current = 'light';
  function systemTheme() { try { return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  function savedTheme() {
    var t = null;
    try { t = localStorage.getItem(KEY); } catch (e) {}
    return THEMES.indexOf(t) > -1 ? t : systemTheme();
  }
  function applyTheme(t) {
    current = t;
    var dark = t !== 'light';
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (t === 'red') root.setAttribute('data-night', 'red'); else root.removeAttribute('data-night');
    root.style.colorScheme = dark ? 'dark' : 'light';
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m && document.head) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
    if (m) m.setAttribute('content', t === 'red' ? '#000000' : dark ? '#09090b' : '#ffffff');
    document.querySelectorAll('.sh-theme').forEach(label);
  }
  function label(btn) {
    var next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    var text = 'Theme: ' + NAMES[current] + '. Switch to ' + NAMES[next];
    btn.setAttribute('aria-label', text); btn.title = text;
  }
  applyTheme(savedTheme());
  /* Follow the device setting while the visitor has not picked a theme. */
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { var s = null; try { s = localStorage.getItem(KEY); } catch (e) {} if (THEMES.indexOf(s) < 0) { applyTheme(systemTheme()); window.dispatchEvent(new Event('themechange')); } }); } catch (e) {}
  window.addEventListener('storage', function (e) { if (e.key === KEY) { applyTheme(savedTheme()); window.dispatchEvent(new Event('themechange')); } });

  /* ---------------------------------------------------------------- data */
  var GH = 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z';

  var SITES = {
    portfolio: {
      home: '/', name: 'Nihal', sub: 'Portfolio',
      /* Plain links, no drop-downs: every section has its own card-style index page. */
      nav: [
        { label: 'Home', sub: 'Start here', href: '/', exact: true },
        { label: 'Swarm', sub: 'Flagship multi-agent demos', href: '/swarm/', match: ['/swarm/'] },
        { label: 'N Prime', sub: 'Research on prime formulas', href: '/n-prime/', match: ['/n-prime/'] },
        { label: 'Publications', sub: 'Papers, preprints and DOIs', href: '/publications/', match: ['/publications/'] },
        { label: 'Projects', sub: 'Write-ups and results', href: '/projects/', match: ['/projects/'] },
        { label: 'Kaggle', sub: 'Competitions, ranks and write-ups', href: '/kaggle/', match: ['/kaggle/'] },
        { label: 'Courses', sub: 'Free courses I built, on fibub', href: '/learn/', match: ['/learn/'] },
        { label: 'Blog', sub: 'Notes from the work', href: '/blog/', match: ['/blog/'] },
        { label: 'About', sub: 'Background and CV', href: '/about/', match: ['/about/', '/disclaimer/', '/contact/', '/search/', '/sitemap/', '/log/'] }
      ],
      /* The CV link points straight at the PDF file: no page, no redirect. */
      actions: [{ label: 'CV (PDF)', href: '/nihal-sulaiman-cv.pdf', pdf: true }, { label: 'Contact', href: '/contact/' }]
    }
  };
  var src = (document.currentScript && document.currentScript.src) || '';
  var SITE = SITES.portfolio;

  /* --------------------------------------------------------------- styles */
  var CSS = [
    'site-header{display:block;position:sticky;top:0;z-index:50;min-height:64px;background:var(--sh-bg);border-bottom:1px solid var(--sh-line);font-family:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    'site-footer{display:block}',
    ':root{--sh-bg:#fff;--sh-ink:#09090b;--sh-ink-2:#3f3f46;--sh-ink-3:#71717a;--sh-line:#e4e4e7;--sh-hover:#f4f4f5;--sh-brand:#09090b;--sh-brand-soft:#f4f4f5;--sh-hotel:#52525b;--sh-hotel-soft:#f4f4f5;--sh-shadow:0 12px 32px rgba(17,24,39,.12),0 2px 6px rgba(17,24,39,.06);--sh-foot:#fafafa}',
    ':root[data-theme="dark"]{--sh-bg:#09090b;--sh-ink:#fafafa;--sh-ink-2:#d4d4d8;--sh-ink-3:#a1a1aa;--sh-line:#27272a;--sh-hover:#1c1c1f;--sh-brand:#fafafa;--sh-brand-soft:rgba(250,250,250,.08);--sh-hotel:#a1a1aa;--sh-hotel-soft:rgba(250,250,250,.06);--sh-shadow:0 12px 32px rgba(0,0,0,.45);--sh-foot:#09090b}',
    '.sh-in{max-width:1180px;margin:0 auto;padding:0 16px;height:64px;display:flex;align-items:center;gap:24px}',
    '.sh-brand{display:inline-flex;align-items:center;gap:10px;color:var(--sh-ink);font-weight:700;font-size:16.5px;letter-spacing:-.01em;white-space:nowrap;text-decoration:none}',
    '.sh-brand:hover{text-decoration:none}',
    '.sh-brand svg{width:28px;height:28px;flex:none}',
    '.sh-brand small{font-weight:500;color:var(--sh-ink-3);font-size:13px;letter-spacing:0;margin-left:2px}',
    '.sh-nav{display:flex;align-items:center;gap:2px;height:100%;flex:1;min-width:0}',
    '.sh-nav>a,.sh-dd>button{position:relative;display:inline-flex;align-items:center;gap:5px;height:100%;padding:0 12px;font:inherit;font-size:14.5px;font-weight:500;color:var(--sh-ink-2);background:none;border:0;cursor:pointer;white-space:nowrap;text-decoration:none}',
    '.sh-nav>a:hover,.sh-dd>button:hover,.sh-dd>button[aria-expanded="true"]{color:var(--sh-ink);text-decoration:none}',
    '.sh-nav>a.on,.sh-dd>button.on{color:var(--sh-brand);font-weight:600}',
    '.sh-nav>a.on::after,.sh-dd>button.on::after{content:"";position:absolute;left:12px;right:12px;bottom:-1px;height:2px;border-radius:2px;background:var(--sh-brand)}',
    '.sh-dd{position:relative;height:100%;display:flex}',
    '.sh-dd>button svg{width:12px;height:12px;transition:transform .15s}',
    '.sh-dd>button[aria-expanded="true"] svg{transform:rotate(180deg)}',
    '.sh-menu{position:absolute;top:calc(100% + 6px);left:0;min-width:280px;max-width:calc(100vw - 32px);background:var(--sh-bg);border:1px solid var(--sh-line);border-radius:10px;box-shadow:var(--sh-shadow);padding:8px;z-index:60}',
    '.sh-menu[hidden]{display:none}',
    '.sh-menu.wide{width:760px}',
    '.sh-cols{display:grid;gap:4px 12px}',
    '.sh-menu.wide .sh-cols{grid-template-columns:repeat(var(--cols),minmax(0,1fr))}',
    '.sh-group{font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--sh-ink-3);padding:8px 10px 4px;display:flex;align-items:center;gap:6px}',
    '.sh-group i{width:8px;height:8px;border-radius:2px;background:var(--sh-brand);flex:none}',
    '.sh-group.hotel i{background:var(--sh-hotel)}',
    '.sh-menu a{display:block;padding:8px 10px;border-radius:7px;color:var(--sh-ink);font-size:14px;font-weight:600;text-decoration:none;line-height:1.35}',
    '.sh-menu a span{display:block;font-weight:400;font-size:12.5px;color:var(--sh-ink-3);margin-top:1px}',
    '.sh-menu a:hover,.sh-menu a:focus-visible{background:var(--sh-hover);outline:none;text-decoration:none}',
    '.sh-menu a.here{background:var(--sh-brand-soft)}',
    '.sh-menu .hotel a.here{background:var(--sh-hotel-soft)}',
    '.sh-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;border-top:1px solid var(--sh-line);margin-top:6px;padding-top:4px}',
    '.sh-foot a{font-size:13.5px;color:var(--sh-brand);display:inline-block}',
    '.sh-foot a.x{color:var(--sh-ink-3);font-weight:500}',
    '.sh-right{display:flex;align-items:center;gap:8px;margin-left:auto}',
    '.sh-act{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 12px;border:1px solid var(--sh-line);border-radius:8px;color:var(--sh-ink);font-size:14px;font-weight:500;text-decoration:none;white-space:nowrap}',
    '.sh-act:hover{background:var(--sh-hover);text-decoration:none}',
    '.sh-act svg{width:16px;height:16px}',
    '.sh-icon{display:inline-grid;place-items:center;width:36px;height:36px;border:1px solid var(--sh-line);border-radius:8px;background:none;color:var(--sh-ink-2);cursor:pointer;padding:0}',
    '.sh-icon:hover{background:var(--sh-hover);color:var(--sh-ink)}',
    '.sh-icon svg{width:18px;height:18px}',
    /* The button shows the theme it switches to next: moon, then red moon, then sun. */
    '.sh-theme svg{display:none}.sh-theme .moon{display:block}',
    ':root[data-theme="dark"] .sh-theme .moon{display:none}:root[data-theme="dark"] .sh-theme .night{display:block;color:#ff5a36}',
    ':root[data-night="red"] .sh-theme .night{display:none}:root[data-night="red"] .sh-theme .sun{display:block}',
    /* Night mode: a fixed layer that multiplies every pixel by red, so no blue or green light
       reaches the eye. pointer-events:none keeps everything underneath clickable. */
    ':root[data-night="red"]::after{content:"";position:fixed;inset:0;background:#ff3c00;mix-blend-mode:multiply;pointer-events:none;z-index:2147483647}',
    '.sh-burger{display:none}',
    '@media (max-width:900px){',
    ' .sh-in{gap:12px}',
    ' .sh-burger{display:inline-grid}',
    ' .sh-act{display:none}',
    ' .sh-right .sh-act.cv{display:inline-flex;padding:0 10px}',
    ' .sh-nav{display:none;position:fixed;top:64px;left:0;right:0;bottom:0;height:auto;flex-direction:column;align-items:stretch;gap:0;padding:8px 16px 24px;background:var(--sh-bg);overflow-y:auto;border-top:1px solid var(--sh-line)}',
    ' site-header.open .sh-nav{display:flex}',
    ' .sh-nav>a,.sh-dd>button{height:auto;padding:14px 4px;font-size:16px;border-bottom:1px solid var(--sh-line);justify-content:space-between;width:100%}',
    ' .sh-nav>a.on::after,.sh-dd>button.on::after{left:-16px;right:auto;top:10px;bottom:10px;width:3px;height:auto}',
    ' .sh-dd{height:auto;flex-direction:column}',
    ' .sh-menu,.sh-menu.wide{position:static;width:auto;min-width:0;max-width:none;box-shadow:none;border:0;border-radius:0;padding:4px 0 10px;border-bottom:1px solid var(--sh-line)}',
    ' .sh-menu.wide .sh-cols{grid-template-columns:1fr}',
    ' .sh-nav .sh-mact{display:flex}',
    '}',
    '.sh-mact{display:none;gap:8px;padding-top:16px}',
    '.sh-nav>a small{display:none}',
    '@media (max-width:900px){.sh-nav>a small{display:block}}',
    /* Phones (2026-11-05): app-style chrome. A slimmer header, a bottom tab bar for the
       main sections and a menu sheet of tiles. Desktop is unchanged. */
    '.sh-tabbar{display:none}',
    '@media (max-width:900px){',
    ' site-header{min-height:56px}',
    ' .sh-in{height:56px;gap:10px}',
    ' .sh-brand svg{width:26px;height:26px}',
    ' .sh-icon{width:38px;height:38px;border-radius:10px}',
    ' .sh-right .sh-act.cv{height:38px;border-radius:10px;font-size:13.5px}',
    ' site-header.has-tabs .sh-right .sh-burger{display:none}',
    ' .sh-nav{top:56px;bottom:calc(60px + env(safe-area-inset-bottom));display:none;grid-template-columns:1fr 1fr;align-content:start;gap:10px;padding:16px 16px 24px}',
    ' site-header.open .sh-nav{display:grid}',
    ' .sh-nav>a{height:auto;min-height:72px;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;padding:12px 14px;font-size:15.5px;font-weight:600;color:var(--sh-ink);border:1px solid var(--sh-line);border-radius:12px;background:var(--sh-bg);white-space:normal}',
    ' .sh-nav>a small{font-size:12.5px;font-weight:400;color:var(--sh-ink-3);line-height:1.3}',
    ' .sh-nav>a.on{border-color:var(--sh-ink);background:var(--sh-hover)}',
    ' .sh-nav>a.on::after{display:none}',
    ' .sh-nav .sh-mact{grid-column:1/-1;padding-top:6px}',
    ' .sh-nav .sh-mact .sh-act{flex:1;justify-content:center;height:44px;border-radius:10px}',
    ' .sh-tabbar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:55;background:var(--sh-bg);border-top:1px solid var(--sh-line);padding:0 4px env(safe-area-inset-bottom);font-family:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    ' .sh-tabbar a,.sh-tabbar button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;height:60px;font:inherit;font-size:11px;font-weight:500;color:var(--sh-ink-3);background:none;border:0;padding:0;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent}',
    ' .sh-tabbar svg{width:22px;height:22px}',
    ' .sh-tabbar .on{color:var(--sh-ink);font-weight:600}',
    ' .sh-tabbar .on svg{stroke-width:2.2}',
    ' .sh-tabbar.menu-open a.on{color:var(--sh-ink-3);font-weight:500}',
    ' .sh-tabbar.menu-open a.on svg{stroke-width:1.7}',
    ' body.sh-has-tabs{padding-bottom:calc(60px + env(safe-area-inset-bottom))}',
    '}',
    '@media (max-width:420px){.sh-brand small{display:none}}',
    '.sh-mact .sh-act{display:inline-flex}',
    '@media print{site-header,site-footer{display:none!important}}',
    /* footer */
    '.sf{background:var(--sh-foot);border-top:1px solid var(--sh-line);color:var(--sh-ink-2);font-size:14px;margin-top:56px;font-family:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    '.sf-in{max-width:1180px;margin:0 auto;padding:40px 16px 24px;display:grid;gap:28px;grid-template-columns:1.5fr 1fr 1fr 1fr 1fr}',
    '.sf p{margin:10px 0 0;max-width:24rem;line-height:1.55;color:var(--sh-ink-3)}',
    '.sf h2{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--sh-ink);margin:4px 0 10px;font-weight:600}',
    '.sf a{color:var(--sh-ink-2);display:block;padding:3px 0;text-decoration:none}',
    '.sf a:hover{color:var(--sh-brand);text-decoration:none}',
    '.sf a.sh-brand{display:inline-flex;padding:0;color:var(--sh-ink)}',
    '.sf-legal{grid-column:1/-1;border-top:1px solid var(--sh-line);padding-top:18px;font-size:13px;color:var(--sh-ink-3);display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 18px}',
    '.sf-legal a{display:inline;color:var(--sh-ink-3);text-decoration:underline}',
    '@media (max-width:760px){.sf{margin-top:40px}.sf-in{grid-template-columns:1fr 1fr;gap:20px 16px;padding:28px 16px 20px}.sf-in>div:first-child{grid-column:1/-1}.sf-in>div:nth-child(3){display:none}.sf a{padding:6px 0}.sf-legal{padding-top:14px;font-size:12.5px}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'site-chrome-css';
  style.textContent = CSS;
  (document.head || root).appendChild(style);

  /* --------------------------------------------------------------- render */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function norm(p) { return p.replace(/index\.html$/, '').replace(/#.*$/, ''); }
  var here = norm(location.pathname);
  function isHere(href) { return /^\//.test(href) && norm(href) === here; }
  function isOn(item) {
    if (item.exact) return here === norm(item.href);
    if ((item.match || []).some(function (m) { return here.indexOf(norm(m)) === 0; })) return true;
    return (item.menu || []).some(function (g) { return g.items.some(function (i) { return isHere(i.href); }); });
  }
  var CHEV = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5 6 7.5l3-3"/></svg>';
  var MARK = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" style="fill:var(--sh-ink)"/><g style="stroke:var(--sh-bg)" stroke-width="1.6" opacity=".6"><line x1="10" y1="11" x2="22" y2="11"/><line x1="10" y1="11" x2="16" y2="22"/><line x1="22" y1="11" x2="16" y2="22"/></g><g style="fill:var(--sh-bg)"><circle cx="10" cy="11" r="3"/><circle cx="22" cy="11" r="3"/><circle cx="16" cy="22" r="3"/></g></svg>';
  var GHSVG = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="' + GH + '"/></svg>';
  var THEME = '<button class="sh-icon sh-theme" type="button" aria-label="Switch theme" title="Switch theme">' +
    '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
    '<svg class="night" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
    '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>';
  var BURGER = '<button class="sh-icon sh-burger" type="button" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>';
  function action(a) { return '<a class="sh-act' + (a.pdf ? ' cv' : '') + '" href="' + esc(a.href) + '"' + (a.pdf ? ' type="application/pdf"' : '') + '>' + (/github\.com/.test(a.href) ? GHSVG : '') + esc(a.label) + '</a>'; }
  function actions() { return SITE.actions.map(action).join(''); }

  function menuHTML(item, id) {
    var groups = item.menu, cols = groups.length;
    var body = '<div class="sh-cols" style="--cols:' + Math.min(cols, 3) + '">' + groups.map(function (g) {
      return '<div class="' + (g.tag || '') + '">' + (g.group ? '<div class="sh-group ' + (g.tag || '') + '"><i></i>' + esc(g.group) + '</div>' : '') +
        g.items.map(function (i) { return '<a href="' + esc(i.href) + '"' + (isHere(i.href) ? ' class="here" aria-current="page"' : '') + '>' + esc(i.label) + (i.sub ? '<span>' + esc(i.sub) + '</span>' : '') + '</a>'; }).join('') + '</div>';
    }).join('') + '</div>';
    var foot = (item.all || item.extra) ? '<div class="sh-foot">' + (item.all ? '<a href="' + esc(item.all.href) + '">' + esc(item.all.label) + ' →</a>' : '') + (item.extra ? '<a class="x" href="' + esc(item.extra.href) + '">' + esc(item.extra.label) + ' →</a>' : '') + '</div>' : '';
    return '<div class="sh-menu' + (item.wide && cols > 1 ? ' wide' : '') + '" id="' + id + '" hidden>' + body + foot + '</div>';
  }
  function headerHTML() {
    var nav = SITE.nav.map(function (item, n) {
      var on = isOn(item) ? ' on' : '';
      if (!item.menu) return '<a class="' + on.trim() + '" href="' + esc(item.href) + '"' + (on && isHere(item.href) ? ' aria-current="page"' : '') + '>' + esc(item.label) + (item.sub ? '<small>' + esc(item.sub) + '</small>' : '') + '</a>';
      return '<div class="sh-dd"><button type="button" class="' + on.trim() + '" aria-expanded="false" aria-controls="sh-m' + n + '">' + esc(item.label) + CHEV + '</button>' + menuHTML(item, 'sh-m' + n) + '</div>';
    }).join('');
    return '<div class="sh-in"><a class="sh-brand" href="' + esc(SITE.home) + '">' + MARK + esc(SITE.name) + ' <small>' + esc(SITE.sub) + '</small></a>' +
      '<nav class="sh-nav" aria-label="Main">' + nav + '<div class="sh-mact">' + actions() + '</div></nav>' +
      '<div class="sh-right">' + actions() + THEME + BURGER + '</div></div>';
  }
  /* Bottom tab bar on phones: the four most visited sections and a Menu tab that opens the
     sheet with everything else. */
  var TABICONS = {
    Home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    Projects: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h8"/>',
    Tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    Learn: '<path d="M2 8.5 12 4l10 4.5-10 4.5z"/><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5"/>',
    Swarm: '<circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="7" r="2.2"/><circle cx="12" cy="17" r="2.2"/><path d="M8.2 7h7.6M7.1 9l3.8 6.1M16.9 9l-3.8 6.1"/>',
    'N Prime': '<path d="M5 20V4l14 16V4"/>',
    Menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  function tabIcon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + TABICONS[k] + '</svg>'; }
  function tabbarHTML() {
    /* Tabs are looked up by their label in SITE.nav; a label that is no longer in the menu is
       skipped instead of breaking the header (the whole header, menu and theme button stopped
       working from 22 November to 6 December 2026 because 'Tools' and 'Learn' had left the menu). */
    var TABS = ['Home', 'Swarm', 'N Prime', 'Projects'];
    var items = TABS.map(function (k) { return SITE.nav.filter(function (n) { return n.label === k; })[0]; }).filter(Boolean);
    var tabs = items.map(function (item) {
      var on = isOn(item);
      return '<a href="' + esc(item.href) + '"' + (on ? ' class="on"' : '') + (on && isHere(item.href) ? ' aria-current="page"' : '') + '>' + tabIcon(TABICONS[item.label] ? item.label : 'Menu') + esc(item.label) + '</a>';
    }).join('');
    var other = !items.some(isOn);
    return tabs + '<button type="button" class="sh-tabmenu' + (other ? ' on' : '') + '" aria-label="Menu: all sections" aria-expanded="false">' + tabIcon('Menu') + 'Menu</button>';
  }
  function footerHTML() {
    var hotel = /^\/(tools\/[^/]+\/hotels|projects\/hospitality-bi)\//.test(location.pathname);
    var col = function (title, links) { return '<div><h2>' + title + '</h2>' + links.map(function (l) { return '<a href="' + esc(l[0]) + '">' + esc(l[1]) + '</a>'; }).join('') + '</div>'; };
    return '<div class="sf-in"><div><a class="sh-brand" href="/">' + MARK + 'Nihal <small>Portfolio</small></a>' +
      '<p>Data, business intelligence and applied AI. Projects and free tools with live results you can explore.</p></div>' +
      col('Work', [['/swarm/', 'Swarm Intelligence'], ['/n-prime/', 'N Prime research'], ['/publications/', 'Publications'], ['/projects/', 'Projects'], ['/kaggle/', 'Kaggle'], ['/blog/', 'Blog'], ['/log/', 'Activity log'], ['/rss.xml', 'RSS feed']]) +
      col('Free on fibub', [['https://fibub.com/', 'fibub.com: free tools'], ['/learn/', 'Courses I built'], ['https://fibub.com/learn/courses/', 'All fibub courses'], ['https://fibub.com/blog/', 'fibub blog']]) +
      col('Site', [['/about/', 'About'], ['/about/cv/', 'CV'], ['/nihal-sulaiman-cv.pdf', 'CV (PDF)'], ['/contact/', 'Contact'], ['/search/', 'Search'], ['/sitemap/', 'Site map'], ['/disclaimer/', 'Disclaimer and privacy']]) +
      '<div class="sf-legal"><span>© 2026 Nihal.' + (hotel ? ' All hotels, guests, staff and figures on this site are fictional samples.' : '') + '</span>' +
      '<span><span data-views hidden></span><span class="pv-dot" hidden> · </span>Built with the help of AI tools. <a href="/disclaimer/">Credits</a></span></div></div>';
  }

  /* ------------------------------------------------------------ behaviour */
  function wire(el) {
    var open = null;
    function close() { if (!open) return; open.btn.setAttribute('aria-expanded', 'false'); open.menu.hidden = true; open = null; }
    function fit(menu) {
      if (matchMedia('(max-width:900px)').matches) return;
      menu.style.left = '0px';
      var r = menu.getBoundingClientRect(), over = r.right - (window.innerWidth - 16);
      if (over > 0) menu.style.left = (-over) + 'px';
    }
    el.querySelectorAll('.sh-dd').forEach(function (dd) {
      var btn = dd.querySelector('button'), menu = dd.querySelector('.sh-menu');
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (open && open.btn === btn) { close(); return; }
        close(); menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); open = { btn: btn, menu: menu }; fit(menu);
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); if (!open || open.btn !== btn) btn.click(); var a = menu.querySelector('a'); if (a) a.focus(); }
      });
      menu.addEventListener('keydown', function (e) {
        var links = [].slice.call(menu.querySelectorAll('a')), i = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
      });
    });
    document.addEventListener('click', function (e) { if (open && !open.menu.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (open) { var b = open.btn; close(); b.focus(); } else if (el.classList.contains('open')) burger.click();
    });
    window.addEventListener('resize', close);
    var burger = el.querySelector('.sh-burger');
    var tabbar = document.createElement('nav');
    tabbar.className = 'sh-tabbar';
    tabbar.setAttribute('aria-label', 'Sections');
    tabbar.innerHTML = tabbarHTML();
    el.insertAdjacentElement('afterend', tabbar);
    el.classList.add('has-tabs');
    document.body.classList.add('sh-has-tabs');
    var tabmenu = tabbar.querySelector('.sh-tabmenu');
    var tabmenuOn = tabmenu.classList.contains('on');
    burger.addEventListener('click', function () {
      var on = el.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(on));
      tabmenu.setAttribute('aria-expanded', String(on));
      tabmenu.classList.toggle('on', on || tabmenuOn);
      tabbar.classList.toggle('menu-open', on);
      document.body.style.overflow = on ? 'hidden' : '';
    });
    tabmenu.addEventListener('click', function () { burger.click(); });
    el.querySelectorAll('.sh-nav a').forEach(function (a) { a.addEventListener('click', function () { if (el.classList.contains('open')) burger.click(); }); });
  }

  /* Wired before the menus, so a problem elsewhere in the header can't take the theme button down with it. */
  function wireTheme(el) {
    var btn = el.querySelector('.sh-theme');
    label(btn);
    btn.addEventListener('click', function () {
      var t = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
      try { localStorage.setItem(KEY, t); } catch (e) {}
      applyTheme(t);
      window.dispatchEvent(new Event('themechange'));
    });
  }

  function define(name, render) {
    if (!window.customElements || customElements.get(name)) return;
    customElements.define(name, class extends HTMLElement {
      connectedCallback() { if (this.dataset.done) return; this.dataset.done = '1'; render(this); }
    });
  }
  define('site-header', function (el) { phoneCSS(); el.setAttribute('role', 'banner'); el.innerHTML = headerHTML(); wireTheme(el); wire(el); });
  define('site-footer', function (el) { el.setAttribute('role', 'contentinfo'); el.classList.add('sf'); el.innerHTML = footerHTML(); });
  /* Hand-written pages under public/ (tool apps, swarm demos) that show the site header also
     get the phone layout from mobile.css, which Astro pages link in their head. */
  function phoneCSS() {
    if (document.querySelector('link[href*="/assets/mobile.css"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/assets/mobile.css'; document.head.appendChild(l);
  }
  /* Every page counts its views: load the counter on pages that don't include it. */
  function loadCounter() {
    if (window.__siteCounter || document.querySelector('script[src*="/assets/counter.js"]')) return;
    var sc = document.createElement('script'); sc.src = '/assets/counter.js'; sc.defer = true; document.head.appendChild(sc);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadCounter); else loadCounter();
  /* theme() stays "light" or "dark" (night counts as dark) for the apps that draw charts;
     mode() gives the full choice: "light", "dark" or "red". */
  window.SiteChrome = { sites: SITES, theme: function () { return root.getAttribute('data-theme'); }, mode: function () { return current; } };
})();
