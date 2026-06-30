/* ============================================================
   GapGuard Pro — Funnel Interaction Logic
   ============================================================ */

(function () {
  'use strict';

  // ---------- Order State ----------
  var state = {
    main: { name: 'GapGuard Pro (2-Pack)', price: 39 },
    bump: { name: 'GapGuard LED Light Strip (Pair)', price: 24, accepted: false },
    upsell: { name: 'CarCommand Center System', price: 119, accepted: false }
  };

  // ---------- Smooth Scroll ----------
  function initSmoothScroll() {
    var links = document.querySelectorAll('.scroll-link');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;

        var target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Track funnel progression
        trackStep(href);
      });
    }
  }

  function trackStep(href) {
    var stepNames = {
      '#offer': 'offer_view',
      '#bump': 'bump_view',
      '#upsell': 'upsell_view',
      '#thank-you': 'checkout_complete'
    };
    if (stepNames[href]) {
      console.log('[Funnel] Step:', stepNames[href]);
    }
  }

  // ---------- Bump Accept/Decline ----------
  function initBumpButtons() {
    var acceptBtn = document.getElementById('accept-bump');
    var declineBtn = document.getElementById('decline-bump');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        state.bump.accepted = true;
        console.log('[Funnel] Bump accepted: +$' + state.bump.price);
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        state.bump.accepted = false;
        console.log('[Funnel] Bump declined');
      });
    }
  }

  // ---------- Upsell Accept/Decline ----------
  function initUpsellButtons() {
    var acceptBtn = document.getElementById('accept-upsell');
    var declineBtn = document.getElementById('decline-upsell');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        state.upsell.accepted = true;
        console.log('[Funnel] Upsell accepted: +$' + state.upsell.price);
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        state.upsell.accepted = false;
        console.log('[Funnel] Upsell declined');
      });
    }
  }

  // ---------- Build Order Summary on Thank You Page ----------
  function buildOrderSummary() {
    var container = document.getElementById('order-summary');
    if (!container) return;

    var items = [];
    var total = 0;

    // Main product always included
    items.push({ name: state.main.name, price: state.main.price });
    total += state.main.price;

    if (state.bump.accepted) {
      items.push({ name: state.bump.name, price: state.bump.price });
      total += state.bump.price;
    }

    if (state.upsell.accepted) {
      items.push({ name: state.upsell.name, price: state.upsell.price });
      total += state.upsell.price;
    }

    var html = '';
    for (var i = 0; i < items.length; i++) {
      html += '<div class="order-item">';
      html += '<span class="order-item-name">' + items[i].name + '</span>';
      html += '<span class="order-item-price">$' + items[i].price.toFixed(2) + '</span>';
      html += '</div>';
    }

    html += '<div class="order-total">';
    html += '<span class="order-total-label">Total</span>';
    html += '<span class="order-total-value">$' + total.toFixed(2) + '</span>';
    html += '</div>';

    container.innerHTML = html;
  }

  // ---------- Intersection Observer for Section Visibility ----------
  function initSectionTracking() {
    if (!('IntersectionObserver' in window)) return;

    var sections = document.querySelectorAll('.section');
    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            var id = entries[i].target.id;
            console.log('[Funnel] Section visible:', id);

            // Build order summary when thank-you becomes visible
            if (id === 'thank-you') {
              buildOrderSummary();
            }
          }
        }
      },
      { threshold: 0.3 }
    );

    for (var j = 0; j < sections.length; j++) {
      observer.observe(sections[j]);
    }
  }

  // ---------- Placeholder Checkout (on any "buy" click to #thank-you) ----------
  function showPlaceholderCheckoutAlert() {
    // Attach to the final links that go to #thank-you
    var checkoutLinks = document.querySelectorAll(
      '#accept-bump, #decline-bump, #accept-upsell, #decline-upsell'
    );

    for (var i = 0; i < checkoutLinks.length; i++) {
      // The scroll-link already handles navigation; we just log
      checkoutLinks[i].addEventListener('click', function () {
        var action = this.id;
        if (action === 'accept-bump' || action === 'accept-upsell') {
          // Brief delay to let state update before summary builds
          setTimeout(buildOrderSummary, 50);
        }
        if (action === 'decline-bump' || action === 'decline-upsell') {
          setTimeout(buildOrderSummary, 50);
        }
      });
    }
  }

  // ---------- Init ----------
  function init() {
    initSmoothScroll();
    initBumpButtons();
    initUpsellButtons();
    initSectionTracking();
    showPlaceholderCheckoutAlert();

    console.log('[Funnel] GapGuard Pro funnel initialized');
    console.log('[Funnel] Pattern: Tripwire Funnel (DotCom Secrets Ch.8-9)');
    console.log('[Funnel] Pages: landing → offer → bump → upsell → thank_you');
    console.log('[Funnel] Main: $' + state.main.price + ' | Bump: $' + state.bump.price + ' | Upsell: $' + state.upsell.price);
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
