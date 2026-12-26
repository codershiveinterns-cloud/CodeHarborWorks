/* CodeHarbor Works — Interactive Script (Zero Dependencies) */
(function () {
  'use strict';

  const STORAGE_KEY = 'codeharbor_cookie_consent';

  /* Dynamic copyright year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Sticky header scroll effect */
  const header = document.querySelector('.site-header');
  if (header) {
    const syncScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', syncScroll, { passive: true });
    syncScroll();
  }

  /* Accessible Affiliate Hover / Focus / Click Popover */
  document.querySelectorAll('.affiliate-wrap').forEach(function (wrap) {
    const trigger = wrap.querySelector('.affiliate-trigger');
    if (!trigger) return;

    const setExpanded = function (open) {
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      wrap.classList.toggle('is-open', open);
    };

    wrap.addEventListener('pointerenter', function () {
      wrap.classList.remove('is-dismissed');
      trigger.setAttribute('aria-expanded', 'true');
    });
    wrap.addEventListener('pointerleave', function () {
      wrap.classList.remove('is-dismissed');
      if (!wrap.matches(':focus-within')) setExpanded(false);
    });
    wrap.addEventListener('focusin', function () {
      wrap.classList.remove('is-dismissed');
      trigger.setAttribute('aria-expanded', 'true');
    });
    wrap.addEventListener('focusout', function (e) {
      if (!wrap.contains(e.relatedTarget)) {
        wrap.classList.remove('is-dismissed');
        setExpanded(false);
      }
    });
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      wrap.classList.remove('is-dismissed');
      setExpanded(!wrap.classList.contains('is-open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        wrap.classList.add('is-dismissed');
        setExpanded(false);
      }
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) setExpanded(false);
    });
  });

  /* Mobile Slide-Over Drawer */
  const menuBtn = document.querySelector('[data-drawer-open]');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.querySelector('[data-drawer-close]');
  let lastFocus = null;

  if (menuBtn && drawer && backdrop) {
    const openDrawer = function () {
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      const first = drawer.querySelector('button, a[href]');
      if (first) first.focus();
    };
    const closeDrawer = function () {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };
    menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && drawer.classList.contains('is-open')) closeDrawer();
    });
  }

  /* FAQ Expand / Collapse All */
  const faqBtn = document.querySelector('[data-faq-toggle-all]');
  if (faqBtn) {
    const items = Array.from(document.querySelectorAll('.faq-item'));
    const syncLabel = function () {
      const allOpen = items.length > 0 && items.every(function (d) { return d.open; });
      faqBtn.textContent = allOpen ? 'Collapse All Answers' : 'Expand All Answers';
      faqBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    };
    faqBtn.addEventListener('click', function () {
      const openAll = items.some(function (d) { return !d.open; });
      items.forEach(function (d) { d.open = openAll; });
      syncLabel();
    });
    items.forEach(function (d) { d.addEventListener('toggle', syncLabel); });
    syncLabel();
  }

  /* Blog Category Filtering */
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const blogCards = Array.from(document.querySelectorAll('[data-category]'));
  const countEl = document.querySelector('[data-filter-count]');
  if (filterBtns.length && blogCards.length) {
    const applyFilter = function (cat) {
      let visible = 0;
      blogCards.forEach(function (card) {
        const match = cat === 'all' || card.getAttribute('data-category') === cat;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterBtns.forEach(function (btn) {
        const active = btn.getAttribute('data-filter') === cat;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (countEl) {
        countEl.textContent = 'Showing ' + visible + (visible === 1 ? ' article' : ' articles');
      }
    };
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
    applyFilter('all');
  }

  /* Contact Form Demo Validation */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const status = document.getElementById('form-status');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (contactForm.querySelector('[name="name"]') || {}).value || '';
      const email = (contactForm.querySelector('[name="email"]') || {}).value || '';
      const message = (contactForm.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
        if (status) {
          status.hidden = false;
          status.className = 'form-status is-error';
          status.textContent = 'Please enter your name, a valid email address, and brief project details.';
        }
        return;
      }
      if (status) {
        status.hidden = false;
        status.className = 'form-status is-success';
        status.textContent = 'Thank you, ' + name.trim() + '. Your inquiry has been recorded locally for preview. You can also reach our desk using the contact details listed on this page.';
      }
      contactForm.reset();
    });
  }

  /* Cookie Consent Popup (Shows automatically on first visit) */
  function initCookiePopup() {
    let existing = document.getElementById('cookie-popup');
    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'cookie-popup';
      existing.className = 'cookie-popup';
      existing.setAttribute('role', 'dialog');
      existing.setAttribute('aria-live', 'polite');
      existing.setAttribute('aria-label', 'Cookie consent preferences');
      existing.innerHTML =
        '<div class="cookie-popup-inner">' +
          '<div class="cookie-popup-copy">' +
            '<div class="cookie-popup-title">We value your privacy</div>' +
            '<p>CodeHarbor Works uses essential browser storage to remember your preferences and support smooth navigation. Review our <a href="cookies-policy.html">Cookies Policy</a> to learn more.</p>' +
          '</div>' +
          '<div class="cookie-popup-actions">' +
            '<button type="button" class="btn btn-ghost-dark btn-sm" data-cookie-choice="essential">Essential Only</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-cookie-choice="accepted">Accept All</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(existing);
    }

    const saveChoice = function (choice) {
      try { localStorage.setItem(STORAGE_KEY, choice); } catch (err) { /* ignore */ }
      existing.classList.remove('is-visible');
    };

    existing.querySelectorAll('[data-cookie-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        saveChoice(btn.getAttribute('data-cookie-choice'));
      });
    });

    let stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (err) { stored = null; }
    if (!stored) {
      existing.classList.add('is-visible');
    }

    document.querySelectorAll('[data-open-cookies]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        existing.classList.add('is-visible');
      });
    });
  }

  initCookiePopup();
})();
