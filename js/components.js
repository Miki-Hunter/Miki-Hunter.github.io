/* ============================================================
   Fly2Sun.eu.org — Shared Component Loader
   Injects nav, footer, starfield canvas, and overlays.
   Uses i18n via _t() for bilingual text.
   ============================================================ */

(function () {
  var path = window.location.pathname;
  var isSubPage = path.indexOf('/pages/') !== -1;
  var currentPage = path.split('/').pop() || 'index.html';
  var prefix = isSubPage ? '../' : '';
  var pagePrefix = isSubPage ? '' : 'pages/';

  var homeHref = isSubPage ? '../index.html' : './';

  // ── Nav items (i18n keys) ──
  var navDefs = [
    { href: homeHref,                 key: 'nav.home',      match: ['index.html', ''] },
    { href: pagePrefix + 'planets.html',   key: 'nav.planets',    match: ['planets.html'] },
    { href: pagePrefix + 'gallery.html',   key: 'nav.gallery',    match: ['gallery.html'] },
    { href: pagePrefix + 'missions.html',  key: 'nav.missions',   match: ['missions.html'] },
    { href: pagePrefix + 'knowledge.html', key: 'nav.knowledge',  match: ['knowledge.html'] },
    { href: pagePrefix + 'observe.html',   key: 'nav.observe',    match: ['observe.html'] },
    { href: pagePrefix + 'links.html',     key: 'nav.links',      match: ['links.html'] },
    { href: pagePrefix + 'about.html',     key: 'nav.about',      match: ['about.html'] }
  ];

  function isActive(item) {
    for (var j = 0; j < item.match.length; j++) {
      if (currentPage === item.match[j]) return true;
    }
    return (currentPage === '' && item.match[0] === 'index.html');
  }

  function buildNav() {
    var links = '';
    for (var i = 0; i < navDefs.length; i++) {
      var d = navDefs[i];
      links += '<a href="' + d.href + '"' + (isActive(d) ? ' class="active"' : '') + ' data-i18n="' + d.key + '">' + (window._t ? _t(d.key) : d.key) + '</a>';
      if (i < navDefs.length - 1) links += '\n                ';
    }
    var logoHref = isSubPage ? '../index.html' : './';
    return '<nav class="site-nav">\n' +
      '    <a href="' + logoHref + '" class="nav-logo" data-i18n="nav.logo">' + (window._t ? _t('nav.logo') : 'Fly2Sun') + '</a>\n' +
      '    <button class="nav-toggle" aria-label="Menu" title="' + (window._t ? _t('lang.switchTo') : '') + '">\n' +
      '        <span></span><span></span><span></span>\n' +
      '    </button>\n' +
      '    <div class="nav-links">\n' +
      '        ' + links + '\n' +
      '        <button class="lang-switch" data-i18n-title="lang.switchTo" title="' + (window._t ? _t('lang.switchTo') : 'Switch Language') + '" onclick="if(window._toggleLang)_toggleLang()" data-i18n="lang.label">' + (window._t ? _t('lang.label') : 'EN') + '</button>\n' +
      '    </div>\n' +
      '</nav>';
  }

  function buildFooter() {
    return '<footer class="site-footer">\n' +
      '    <div class="footer-social">\n' +
      '        <a class="footer-github" href="https://github.com/Miki-Hunter" target="_blank" rel="noopener noreferrer">\n' +
      '            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>\n' +
      '            <span data-i18n="footer.github">' + (window._t ? _t('footer.github') : 'GitHub · Miki-Hunter') + '</span>\n' +
      '        </a>\n' +
      '    </div>\n' +
      '    <p data-i18n="footer.line1">' + (window._t ? _t('footer.line1') : '') + '</p>\n' +
      '    <p data-i18n="footer.line2">' + (window._t ? _t('footer.line2') : '') + '</p>\n' +
      '    <p style="font-size:0.65rem;color:var(--text-muted);" data-i18n="footer.data">' + (window._t ? _t('footer.data') : '') + '</p>\n' +
      '</footer>';
  }

  var overlayHTML = '<canvas id="starCanvas"></canvas>\n<div class="scanlines"></div>';

  function inject() {
    var body = document.body;
    if (!body) return;
    body.insertAdjacentHTML('afterbegin', overlayHTML);
    var pw = body.querySelector('.page-wrap');
    if (pw) {
      pw.insertAdjacentHTML('beforebegin', buildNav());
      pw.insertAdjacentHTML('afterend', buildFooter());
    }
  }

  // ── Rebuild on language change ──
  function rebuildNavFooter() {
    var oldNav = document.querySelector('.site-nav');
    var oldFooter = document.querySelector('.site-footer');
    var pw = document.querySelector('.page-wrap');
    if (!pw) return;
    if (oldNav) oldNav.remove();
    if (oldFooter) oldFooter.remove();
    pw.insertAdjacentHTML('beforebegin', buildNav());
    pw.insertAdjacentHTML('afterend', buildFooter());
    // Re-init nav toggle listeners (from main.js)
    if (window._reinitNav) window._reinitNav();
  }

  window.addEventListener('langchange', rebuildNavFooter);

  if (document.body) {
    inject();
  } else {
    document.addEventListener('DOMContentLoaded', inject);
  }
})();
