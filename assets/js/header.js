/**
 * Pocket Cash Cards - Shared Site Header (3-tier Burbank-style layout)
 * Single source of truth for top navigation across all pages on getpocketcash.com.
 * Mirrors shop.getpocketcash.com exactly.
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

  var ebayUrl = 'https://www.ebay.com/str/pocketcash?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339204284&customid=nav_ebay_store&toolid=10001&mkevt=1';
  var shopBase = 'https://shop.getpocketcash.com/';
  var whatsNewUrl = shopBase + '?view=whats-new';
  var singlesUrl = shopBase + '?view=singles';
  var affText = 'As an eBay Partner Network Affiliate and Amazon Associate, Pocket Cash earns from qualifying purchases.';

  // Ensure Instrument Sans is loaded on pages that didn't already include it
  if (!document.querySelector('link[href*="Instrument+Sans"]')) {
    var fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap';
    (document.head || document.documentElement).appendChild(fontLink);
  }

  // Self-contained header CSS (matches shop.getpocketcash.com 1:1)
  if (!document.getElementById('pcHeaderUnifiedStyles')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'pcHeaderUnifiedStyles';
    styleEl.textContent = [
      '#pcSiteHeader{position:sticky;top:0;z-index:60;font-family:"Instrument Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#f1f5f9;background:#181e29;box-shadow:0 8px 28px rgba(0,0,0,0.35);}',
      '#pcSiteHeader *{box-sizing:border-box;}',
      '#pcSiteHeader a{text-decoration:none;}',
      '.pc-topbar{background:#07090c;min-height:32px;padding:0.3rem 1rem;font-size:0.74rem;color:#94a3b8;display:flex;align-items:center;justify-content:center;position:relative;}',
      '.pc-topbar-inner{width:min(1280px,100%);margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:1rem;}',
      '.pc-topbar-social{display:inline-flex;align-items:center;gap:0.65rem;flex-shrink:0;}',
      '.pc-topbar-social a{color:#e2e8f0;display:inline-flex;align-items:center;opacity:0.85;transition:opacity .15s,color .15s;}',
      '.pc-topbar-social a:hover{opacity:1;color:#7bbe81;}',
      '.pc-topbar-msg{text-align:center;flex:1;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0.45rem;line-height:1.3;}',
      '.pc-topbar-msg strong{color:#eed9a5;margin-right:0.2em;font-weight:700;}',
      '.pc-topbar-msg .sep{opacity:0.45;}',
      '.pc-topbar-spacer{width:64px;flex-shrink:0;}',
      '.pc-main-row{background:#181e29;box-shadow:inset 0 -1px 0 rgba(255,255,255,0.09);}',
      '.pc-main-inner{width:min(1280px,100%);margin:0 auto;padding:0.75rem 1.25rem;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;}',
      '.pc-brand{display:inline-flex;align-items:center;flex-shrink:0;}',
      '.pc-logo{height:52px;width:auto;object-fit:contain;display:block;transition:transform .2s ease;}',
      '.pc-brand:hover .pc-logo{transform:scale(1.04);}',
      '.pc-hdr-search{flex:1;max-width:640px;position:relative;display:flex;align-items:center;}',
      '.pc-hdr-search input{width:100%;height:42px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.48);color:#ffffff;font-family:inherit;font-size:0.9rem;padding:0 3rem 0 1rem;outline:none;transition:border-color .15s,background .15s;}',
      '.pc-hdr-search input::placeholder{color:rgba(255,255,255,0.58);}',
      '.pc-hdr-search input:focus{border-color:#7bbe81;background:rgba(0,0,0,0.68);}',
      '.pc-hdr-search button{position:absolute;right:4px;top:4px;width:34px;height:34px;border:0;border-radius:6px;background:transparent;color:rgba(255,255,255,0.82);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:color .15s,background .15s;}',
      '.pc-hdr-search button:hover{color:#7bbe81;background:rgba(255,255,255,0.06);}',
      '.pc-hdr-utils{display:inline-flex;align-items:center;gap:0.9rem;flex-shrink:0;}',
      '.pc-util-cart{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:0.35rem;color:#f1f5f9;background:transparent;border:1px solid transparent;border-radius:8px;padding:0.42rem 0.55rem;font-family:inherit;font-size:0.86rem;font-weight:600;cursor:pointer;transition:color .15s,background .15s,border-color .15s;}',
      '.pc-util-cart:hover{color:#7bbe81;background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.12);}',
      '.pc-util-help{display:inline-flex;align-items:center;gap:0.32rem;background:transparent;border:0;color:#f1f5f9;font-family:inherit;font-size:0.86rem;font-weight:600;padding:0.4rem 0.45rem;border-radius:8px;cursor:pointer;transition:color .15s,background .15s;}',
      '.pc-util-help:hover,.pc-dd.is-open .pc-util-help{color:#7bbe81;background:rgba(255,255,255,0.06);}',
      '.pc-nav-row{background:#141922;border-top:1px solid rgba(255,255,255,0.06);}',
      '.pc-nav-inner{width:min(1280px,100%);margin:0 auto;padding:0 1.25rem;display:flex;align-items:stretch;justify-content:center;min-height:48px;}',
      '.pc-nav-item{display:inline-flex;align-items:center;justify-content:center;padding:0 1.35rem;min-height:48px;font-size:0.92rem;font-weight:600;color:#ffffff;white-space:nowrap;transition:color .15s,background .15s;}',
      '.pc-nav-item:hover{color:#7bbe81;}',
      '.pc-nav-item.is-active{color:#7bbe81;}',
      '.pc-nav-consign-cta{background:#f1654c;color:#ffffff !important;font-weight:700;padding:0 1.55rem;margin-left:0.5rem;}',
      '.pc-nav-consign-cta:hover{background:#fa7a62;color:#ffffff !important;}',
      '.pc-dd{position:relative;display:inline-flex;align-items:stretch;}',
      '.pc-dd-trigger{display:inline-flex;align-items:center;gap:0.3rem;background:transparent;border:0;font-family:inherit;cursor:pointer;white-space:nowrap;}',
      '.pc-dd-chevron{width:0.88rem;height:0.88rem;transition:transform .16s ease;}',
      '.pc-dd.is-open .pc-dd-chevron,.pc-dd:hover .pc-dd-chevron{transform:rotate(180deg);}',
      '.pc-dd-menu{position:absolute;top:100%;left:0;min-width:190px;padding-top:0.2rem;opacity:0;visibility:hidden;transform:translateY(4px);transition:opacity .15s ease,transform .15s ease,visibility .15s ease;z-index:90;}',
      '.pc-dd-menu-right{left:auto;right:0;min-width:225px;}',
      '.pc-dd:hover .pc-dd-menu,.pc-dd:focus-within .pc-dd-menu,.pc-dd.is-open .pc-dd-menu{opacity:1;visibility:visible;transform:translateY(0);}',
      '.pc-dd-panel{background:#181e29;border:1px solid #263042;border-radius:10px;padding:0.4rem;box-shadow:0 18px 40px rgba(0,0,0,0.52);display:flex;flex-direction:column;gap:0.15rem;}',
      '.pc-dd-link{display:flex;align-items:center;justify-content:space-between;gap:0.65rem;padding:0.55rem 0.78rem;border-radius:7px;font-size:0.84rem;font-weight:600;color:#e2e8f0;white-space:nowrap;transition:background .14s,color .14s;}',
      '.pc-dd-link:hover,.pc-dd-link.is-active{background:rgba(123,190,129,0.14);color:#7bbe81;}',
      '.pc-mobile-btn{display:none;padding:0.45rem;border-radius:8px;background:#0f172a;border:1px solid #263042;color:#e2e8f0;cursor:pointer;align-items:center;justify-content:center;}',
      '.pc-mobile-menu{background:#141922;border-top:1px solid #263042;border-bottom:1px solid #263042;padding:0.75rem 1rem 1.15rem;display:grid;gap:0.3rem;}',
      '.pc-mobile-menu[hidden]{display:none;}',
      '.pc-mobile-menu a,.pc-mobile-stores-btn{display:flex;align-items:center;justify-content:space-between;width:100%;border:0;background:transparent;text-align:left;color:#f1f5f9;font-family:inherit;font-size:0.94rem;font-weight:600;padding:0.6rem 0.8rem;border-radius:8px;cursor:pointer;}',
      '.pc-mobile-menu a:hover,.pc-mobile-stores-btn:hover{background:rgba(255,255,255,0.06);color:#7bbe81;}',
      '.pc-mobile-menu a.is-active{background:rgba(123,190,129,0.14);color:#7bbe81;}',
      '.pc-mobile-menu a.pc-mobile-consign{background:#f1654c;color:#ffffff;font-weight:700;margin-top:0.25rem;justify-content:center;}',
      '.pc-mobile-menu a.pc-mobile-consign:hover{background:#fa7a62;color:#ffffff;}',
      '.pc-mobile-sub{padding-left:0.9rem;display:grid;gap:0.15rem;}',
      '.pc-mobile-sub[hidden]{display:none;}',
      '.pc-aff-strip{background:#0b0e13;border-bottom:1px solid rgba(38,48,66,0.55);padding:0.26rem 1rem;text-align:center;font-size:11px;color:#94a3b8;font-family:"Instrument Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
      '.pc-aff-strip strong{color:#eed9a5;}',
      '@media (max-width:1180px){.pc-nav-item{padding:0 0.95rem;font-size:0.86rem;}.pc-nav-consign-cta{padding:0 1.15rem;}}',
      '@media (max-width:960px){.pc-nav-row{display:none;}.pc-mobile-btn{display:inline-flex;}.pc-topbar-spacer,.pc-topbar-social{display:none;}.pc-main-inner{flex-wrap:wrap;gap:0.75rem;padding:0.65rem 1rem;}.pc-logo{height:44px;}.pc-hdr-search{order:3;flex:1 1 100%;max-width:none;}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(styleEl);
  }

  var headerHtml = [
    '<header id="pcSiteHeader">',
    '  <!-- Row 1: Top Utility / Shipping Bar -->',
    '  <div class="pc-topbar">',
    '    <div class="pc-topbar-inner">',
    '      <div class="pc-topbar-social">',
    '        <a href="https://www.facebook.com/GetPocketCash" target="_blank" rel="noopener noreferrer" aria-label="Pocket Cash on Facebook">',
    '          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z"/></svg>',
    '        </a>',
    '        <a href="' + ebayUrl + '" target="_blank" rel="sponsored noopener noreferrer" aria-label="Pocket Cash eBay Store" title="eBay Store">',
    '          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>',
    '        </a>',
    '      </div>',
    '      <div class="pc-topbar-msg">',
    '        <span><strong>FREE TRACKED SHIPPING</strong> on every direct order — no minimum</span>',
    '        <span class="sep">•</span>',
    '        <span>Ships within 3 business days</span>',
    '      </div>',
    '      <div class="pc-topbar-spacer" aria-hidden="true"></div>',
    '    </div>',
    '  </div>',
    '',
    '  <!-- Row 2: Logo, Centered Search Bar, Utility Controls -->',
    '  <div class="pc-main-row">',
    '    <div class="pc-main-inner">',
    '      <a href="' + homeHref + '" class="pc-brand" aria-label="Pocket Cash Cards Home">',
    '        <img src="' + base + 'assets/images/logo.png" alt="Pocket Cash Cards Logo" class="pc-logo">',
    '      </a>',
    '',
    '      <form id="pcHeaderSearchForm" class="pc-hdr-search" role="search">',
    '        <input type="search" id="pcHeaderSearchInput" placeholder="Search cards (player, year, set, or cert #)…" aria-label="Search cards">',
    '        <button type="submit" aria-label="Search">',
    '          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    '        </button>',
    '      </form>',
    '',
    '      <div class="pc-hdr-utils">',
    '        <a href="' + shopBase + '" class="pc-util-cart" aria-label="Direct Storefront Cart" title="Shop Direct Cart">',
    '          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>',
    '        </a>',
    '        <div class="pc-dd" id="pcHelpDropdown">',
    '          <button type="button" id="pcHelpBtn" class="pc-util-help" aria-haspopup="true" aria-expanded="false" aria-controls="pcHelpMenu">',
    '            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    '            <span>Help</span>',
    '            <svg class="pc-dd-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>',
    '          </button>',
    '          <div class="pc-dd-menu pc-dd-menu-right" id="pcHelpMenu" role="menu" aria-label="Help">',
    '            <div class="pc-dd-panel">',
    '              <a href="tel:4054597176" class="pc-dd-link" role="menuitem"><span>Call (405) 459-7176</span></a>',
    '              <a href="mailto:info@getpocketcash.com" class="pc-dd-link" role="menuitem"><span>info@getpocketcash.com</span></a>',
    '              <a href="' + base + 'ardmore.html" class="pc-dd-link" role="menuitem"><span>Ardmore Booth #64 Hours</span></a>',
    '            </div>',
    '          </div>',
    '        </div>',
    '        <button id="pcMobileMenuBtn" type="button" class="pc-mobile-btn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="pcMobileMenu">',
    '          <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>',
    '        </button>',
    '      </div>',
    '    </div>',
    '  </div>',
    '',
    '  <!-- Row 3: Centered Primary Navigation Row -->',
    '  <nav aria-label="Primary navigation" class="pc-nav-row">',
    '    <div class="pc-nav-inner">',
    '      <a href="' + homeHref + '" class="pc-nav-item' + (active === 'home' ? ' is-active' : '') + '"' + (active === 'home' ? ' aria-current="page"' : '') + '>Home</a>',
    '      <a href="' + whatsNewUrl + '" class="pc-nav-item">What&rsquo;s New</a>',
    '      <a href="' + singlesUrl + '" class="pc-nav-item">Singles</a>',
    '      <a href="' + base + 'supplies.html" class="pc-nav-item' + (active === 'supplies' ? ' is-active' : '') + '"' + (active === 'supplies' ? ' aria-current="page"' : '') + '>Supplies</a>',
    '      <a href="' + base + 'checklists/" class="pc-nav-item' + (active === 'checklists' ? ' is-active' : '') + '"' + (active === 'checklists' ? ' aria-current="page"' : '') + '>Checklists &amp; Guides</a>',
    '      <div class="pc-dd" id="pcStoresDropdown">',
    '        <button type="button" id="pcStoresBtn" class="pc-nav-item pc-dd-trigger' + (active === 'stores' ? ' is-active' : '') + '" aria-haspopup="true" aria-expanded="false" aria-controls="pcStoresMenu">',
    '          <span>Our Stores</span>',
    '          <svg class="pc-dd-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>',
    '        </button>',
    '        <div class="pc-dd-menu" id="pcStoresMenu" role="menu" aria-label="Our Stores">',
    '          <div class="pc-dd-panel">',
    '            <a href="' + ebayUrl + '" target="_blank" rel="sponsored noopener noreferrer" class="pc-dd-link" role="menuitem"><span>eBay</span><span aria-hidden="true">↗</span></a>',
    '            <a href="' + base + 'ardmore.html" class="pc-dd-link' + (isArdmore ? ' is-active' : '') + '" role="menuitem"' + (isArdmore ? ' aria-current="page"' : '') + '><span>Ardmore</span></a>',
    '          </div>',
    '        </div>',
    '      </div>',
    '      <a href="' + base + 'consignment.html" class="pc-nav-item pc-nav-consign-cta"' + (active === 'consign' ? ' aria-current="page"' : '') + '>Consign With Us</a>',
    '    </div>',
    '  </nav>',
    '',
    '  <!-- Mobile Drawer -->',
    '  <div id="pcMobileMenu" class="pc-mobile-menu" hidden>',
    '    <a href="' + homeHref + '" class="' + (active === 'home' ? 'is-active' : '') + '">Home</a>',
    '    <a href="' + whatsNewUrl + '">What&rsquo;s New</a>',
    '    <a href="' + singlesUrl + '">Singles</a>',
    '    <a href="' + base + 'supplies.html" class="' + (active === 'supplies' ? 'is-active' : '') + '">Supplies</a>',
    '    <a href="' + base + 'checklists/" class="' + (active === 'checklists' ? 'is-active' : '') + '">Checklists &amp; Guides</a>',
    '    <div>',
    '      <button type="button" id="pcMobileStoresBtn" class="pc-mobile-stores-btn" aria-expanded="' + (isArdmore ? 'true' : 'false') + '" aria-controls="pcMobileStoresMenu">',
    '        <span>Our Stores</span>',
    '        <svg class="pc-dd-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>',
    '      </button>',
    '      <div id="pcMobileStoresMenu" class="pc-mobile-sub"' + (isArdmore ? '' : ' hidden') + '>',
    '        <a href="' + ebayUrl + '" target="_blank" rel="sponsored noopener noreferrer"><span>eBay</span><span>↗</span></a>',
    '        <a href="' + base + 'ardmore.html" class="' + (isArdmore ? 'is-active' : '') + '">Ardmore</a>',
    '      </div>',
    '    </div>',
    '    <a href="' + base + 'consignment.html" class="pc-mobile-consign">Consign With Us</a>',
    '  </div>',
    '</header>',
    '<div aria-label="Affiliate disclosure" class="pc-aff-strip"><span><strong>Affiliate Disclosure:</strong> ' + affText + '</span></div>'
  ].join('\n');

  if (scriptEl && scriptEl.parentNode) {
    scriptEl.insertAdjacentHTML('afterend', headerHtml);
  } else if (document.body) {
    document.body.insertAdjacentHTML('afterbegin', headerHtml);
  }

  // Search form routes to shop.getpocketcash.com direct catalog search
  var searchForm = document.getElementById('pcHeaderSearchForm');
  var searchInput = document.getElementById('pcHeaderSearchInput');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (searchInput.value || '').trim();
      window.location.href = q ? (shopBase + '?q=' + encodeURIComponent(q)) : shopBase;
    });
  }

  // Mobile drawer
  var btn = document.getElementById('pcMobileMenuBtn');
  var menu = document.getElementById('pcMobileMenu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var isHidden = menu.hidden;
      menu.hidden = !isHidden;
      btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });
  }

  // Desktop dropdowns (Our Stores + Help)
  function wireDropdown(wrapId, triggerId) {
    var wrap = document.getElementById(wrapId);
    var trig = document.getElementById(triggerId);
    if (!wrap || !trig) return;
    trig.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = wrap.classList.toggle('is-open');
      trig.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove('is-open');
        trig.setAttribute('aria-expanded', 'false');
      }
    });
  }
  wireDropdown('pcStoresDropdown', 'pcStoresBtn');
  wireDropdown('pcHelpDropdown', 'pcHelpBtn');

  // Mobile Our Stores accordion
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
      if (menu && !menu.hidden) {
        menu.hidden = true;
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
      ['pcStoresDropdown', 'pcHelpDropdown'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.classList.remove('is-open');
      });
    }
  });
})();
