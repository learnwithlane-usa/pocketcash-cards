/**
 * Pocket Cash Cards - Shared Site Header
 * Single source of truth for top navigation across all pages.
 * Edit this file once to update the header sitewide.
 */
(function () {
  var scriptEl = document.currentScript;
  var scriptSrc = (scriptEl && scriptEl.getAttribute('src')) || '';
  var baseMatch = scriptSrc.match(/^(.*?)assets\/js\/header\.js/);
  var base = baseMatch ? baseMatch[1] : '';

  var path = (window.location.pathname || '').toLowerCase();
  var active = 'home';
  if (path.indexOf('/checklists/') !== -1 || /\/checklists$/.test(path)) {
    active = 'checklists';
  } else if (/\/supplies(\.html)?$/.test(path)) {
    active = 'supplies';
  } else if (/\/ardmore(\.html)?$/.test(path)) {
    active = 'stores';
  } else if (/\/(consignment|sell-cards)(\.html)?$/.test(path)) {
    active = 'consign';
  }
  var isArdmore = /\/ardmore(\.html)?$/.test(path);
  var homeHref = base ? base : './';

  function desktopLinkClass(key, extra) {
    var baseCls = active === key
      ? 'text-brand-primary'
      : 'hover:text-brand-primary transition-colors';
    return extra ? baseCls + ' ' + extra : baseCls;
  }

  function mobileLinkClass(key, extra) {
    var baseCls = active === key
      ? 'block py-2 px-3 rounded-lg text-brand-primary font-bold text-sm bg-brand-primary/10'
      : 'block py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-brand-primary font-bold text-sm';
    return extra ? baseCls + ' ' + extra : baseCls;
  }

  function ariaCurrent(key) {
    return active === key ? ' aria-current="page"' : '';
  }

  var ebayUrl = 'https://www.ebay.com/str/pocketcash?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339204284&customid=nav_ebay_store&toolid=10001&mkevt=1';
  var whatsNewUrl = 'https://shop.getpocketcash.com/?view=whats-new';
  var singlesUrl = 'https://shop.getpocketcash.com/?view=singles';

  var affText = 'As an eBay Partner Network Affiliate and Amazon Associate, Pocket Cash earns from qualifying purchases.';

  // Scoped dropdown styles (works independently of precompiled Tailwind classes)
  if (!document.getElementById('pcHeaderDropdownStyles')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'pcHeaderDropdownStyles';
    styleEl.textContent = [
      '.pc-stores-dd{position:relative;display:inline-flex;align-items:center;}',
      '.pc-stores-trigger{display:inline-flex;align-items:center;gap:0.25rem;background:transparent;border:0;padding:0.25rem 0;font:inherit;color:inherit;cursor:pointer;white-space:nowrap;}',
      '.pc-stores-trigger:hover,.pc-stores-dd.is-open .pc-stores-trigger{color:#7bbe81;}',
      '.pc-stores-chevron{width:0.85rem;height:0.85rem;transition:transform 0.16s ease;}',
      '.pc-stores-dd.is-open .pc-stores-chevron,.pc-stores-dd:hover .pc-stores-chevron{transform:rotate(180deg);}',
      '.pc-stores-menu{position:absolute;top:100%;left:0;min-width:170px;padding-top:0.5rem;opacity:0;visibility:hidden;transform:translateY(4px);transition:opacity 0.15s ease,transform 0.15s ease,visibility 0.15s ease;z-index:80;}',
      '.pc-stores-dd:hover .pc-stores-menu,.pc-stores-dd:focus-within .pc-stores-menu,.pc-stores-dd.is-open .pc-stores-menu{opacity:1;visibility:visible;transform:translateY(0);}',
      '.pc-stores-panel{background:#181e29;border:1px solid #263042;border-radius:12px;padding:0.4rem;box-shadow:0 18px 40px rgba(0,0,0,0.48);display:flex;flex-direction:column;gap:0.15rem;}',
      '.pc-stores-item{display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.55rem 0.75rem;border-radius:8px;font-size:0.82rem;font-weight:700;color:#e2e8f0;text-decoration:none;white-space:nowrap;transition:background 0.14s ease,color 0.14s ease;}',
      '.pc-stores-item:hover{background:rgba(123,190,129,0.14);color:#7bbe81;}',
      '.pc-stores-item.is-active{background:rgba(123,190,129,0.14);color:#7bbe81;}',
      '.pc-mobile-sub{padding-left:0.9rem;margin-top:0.2rem;display:flex;flex-direction:column;gap:0.2rem;}',
      '.pc-mobile-sub[hidden]{display:none;}',
      '.pc-mobile-stores-btn{width:100%;display:flex;align-items:center;justify-content:space-between;border:0;background:transparent;text-align:left;cursor:pointer;}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(styleEl);
  }

  var headerHtml = [
    '<header id="pcSiteHeader" class="sticky top-0 z-50 bg-brand-navy/95 backdrop-blur-lg border-b border-brand-border">',
    '  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">',
    '    <a href="' + homeHref + '" class="flex items-center space-x-3 shrink-0 group">',
    '      <img src="' + base + 'assets/images/logo.png" alt="Pocket Cash Cards Logo" class="h-12 sm:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300">',
    '    </a>',
    '',
    '    <!-- Desktop Nav -->',
    '    <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-bold text-slate-200 whitespace-nowrap">',
    '      <a href="' + homeHref + '" class="' + desktopLinkClass('home') + '"' + ariaCurrent('home') + '>Home</a>',
    '      <a href="' + whatsNewUrl + '" class="hover:text-brand-primary transition-colors">What&rsquo;s New</a>',
    '      <a href="' + singlesUrl + '" class="hover:text-brand-primary transition-colors">Singles</a>',
    '      <a href="' + base + 'supplies.html" class="' + desktopLinkClass('supplies') + '"' + ariaCurrent('supplies') + '>Supplies</a>',
    '      <a href="' + base + 'checklists/" class="' + desktopLinkClass('checklists') + '"' + ariaCurrent('checklists') + '>Checklists &amp; Guides</a>',
    '      <div class="pc-stores-dd" id="pcStoresDropdown">',
    '        <button type="button" id="pcStoresBtn" class="pc-stores-trigger ' + desktopLinkClass('stores') + '" aria-haspopup="true" aria-expanded="false" aria-controls="pcStoresMenu">',
    '          <span>Our Stores</span>',
    '          <svg class="pc-stores-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>',
    '        </button>',
    '        <div class="pc-stores-menu" id="pcStoresMenu" role="menu" aria-label="Our Stores">',
    '          <div class="pc-stores-panel">',
    '            <a href="' + ebayUrl + '" target="_blank" rel="sponsored noopener noreferrer" class="pc-stores-item" role="menuitem"><span>eBay</span><span aria-hidden="true">↗</span></a>',
    '            <a href="' + base + 'ardmore.html" class="pc-stores-item' + (isArdmore ? ' is-active' : '') + '" role="menuitem"' + (isArdmore ? ' aria-current="page"' : '') + '><span>Ardmore</span></a>',
    '          </div>',
    '        </div>',
    '      </div>',
    '      <a href="' + base + 'consignment.html" class="' + (active === 'consign' ? 'text-brand-primary' : 'text-amber-300 hover:text-amber-200 transition-colors') + ' font-black"' + ariaCurrent('consign') + '>Consign With Us</a>',
    '    </nav>',
    '',
    '    <!-- Mobile Menu Button -->',
    '    <button id="pcMobileMenuBtn" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="pcMobileMenu" class="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary">',
    '      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">',
    '        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>',
    '      </svg>',
    '    </button>',
    '  </div>',
    '',
    '  <!-- Mobile Drawer -->',
    '  <div id="pcMobileMenu" class="hidden lg:hidden bg-brand-navy border-b border-brand-border px-4 pt-3 pb-5 space-y-2">',
    '    <a href="' + homeHref + '" class="' + mobileLinkClass('home') + '"' + ariaCurrent('home') + '>Home</a>',
    '    <a href="' + whatsNewUrl + '" class="block py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-brand-primary font-bold text-sm">What&rsquo;s New</a>',
    '    <a href="' + singlesUrl + '" class="block py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-brand-primary font-bold text-sm">Singles</a>',
    '    <a href="' + base + 'supplies.html" class="' + mobileLinkClass('supplies') + '"' + ariaCurrent('supplies') + '>Supplies</a>',
    '    <a href="' + base + 'checklists/" class="' + mobileLinkClass('checklists') + '"' + ariaCurrent('checklists') + '>Checklists &amp; Guides</a>',
    '    <div>',
    '      <button type="button" id="pcMobileStoresBtn" class="' + mobileLinkClass('stores', 'pc-mobile-stores-btn') + '" aria-expanded="' + (isArdmore ? 'true' : 'false') + '" aria-controls="pcMobileStoresMenu">',
    '        <span>Our Stores</span>',
    '        <svg class="pc-stores-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>',
    '      </button>',
    '      <div id="pcMobileStoresMenu" class="pc-mobile-sub"' + (isArdmore ? '' : ' hidden') + '>',
    '        <a href="' + ebayUrl + '" target="_blank" rel="sponsored noopener noreferrer" class="block py-2 px-3 rounded-lg text-brand-secondary hover:bg-slate-800 font-bold text-sm">eBay ↗</a>',
    '        <a href="' + base + 'ardmore.html" class="' + mobileLinkClass(isArdmore ? 'stores' : '') + '"' + (isArdmore ? ' aria-current="page"' : '') + '>Ardmore</a>',
    '      </div>',
    '    </div>',
    '    <a href="' + base + 'consignment.html" class="' + (active === 'consign' ? 'block py-2 px-3 rounded-lg text-brand-primary font-bold text-sm bg-brand-primary/10' : 'block py-2 px-3 rounded-lg text-amber-300 hover:bg-slate-800 font-bold text-sm') + '"' + ariaCurrent('consign') + '>Consign With Us</a>',
    '  </div>',
    '</header>',
    '<div aria-label="Affiliate disclosure" class="bg-slate-950/90 border-b border-brand-border/50 px-4 py-1 text-center text-[11px] text-slate-400">',
    '  <span><strong class="text-brand-cream">Affiliate Disclosure:</strong> ' + affText + '</span>',
    '</div>'
  ].join('\n');

  if (scriptEl && scriptEl.parentNode) {
    scriptEl.insertAdjacentHTML('afterend', headerHtml);
  } else if (document.body) {
    document.body.insertAdjacentHTML('afterbegin', headerHtml);
  }

  var btn = document.getElementById('pcMobileMenuBtn');
  var menu = document.getElementById('pcMobileMenu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var isHidden = menu.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
    });
  }

  var storesDd = document.getElementById('pcStoresDropdown');
  var storesBtn = document.getElementById('pcStoresBtn');
  if (storesDd && storesBtn) {
    storesBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = storesDd.classList.toggle('is-open');
      storesBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!storesDd.contains(e.target)) {
        storesDd.classList.remove('is-open');
        storesBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var mobileStoresBtn = document.getElementById('pcMobileStoresBtn');
  var mobileStoresMenu = document.getElementById('pcMobileStoresMenu');
  if (mobileStoresBtn && mobileStoresMenu) {
    mobileStoresBtn.addEventListener('click', function () {
      var isHidden = mobileStoresMenu.hidden;
      mobileStoresMenu.hidden = !isHidden;
      mobileStoresBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (menu && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
      if (storesDd && storesDd.classList.contains('is-open')) {
        storesDd.classList.remove('is-open');
        if (storesBtn) storesBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });
})();
