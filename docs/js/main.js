/* ==========================================================================
   IGREM — main.js
   Navigation, scroll reveal animation, pillar parallax swap, contact form
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. Sticky header — adds solid background after scrolling past hero
  ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  var heroEl = document.querySelector('.hero');

  function updateHeaderState() {
    if (!header) return;
    var threshold = heroEl ? Math.min(heroEl.offsetHeight - 90, window.innerHeight - 90) : 60;
    if (window.scrollY > threshold) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  if (header) {
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState);
  }

  /* ------------------------------------------------------------------
     2. Mobile hamburger menu
  ------------------------------------------------------------------ */
  var hamburger = document.querySelector('.hamburger');
  var mobileMenu = document.querySelector('.mobile-menu');

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  /* ------------------------------------------------------------------
     3. Scroll-reveal animation (IntersectionObserver)
  ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ------------------------------------------------------------------
     4. Pillar parallax section swap (Foundry/Funding/Analytic-style)
     Fixed background images are swapped/cross-faded as each pillar
     section scrolls into view, creating the storytelling rhythm.
  ------------------------------------------------------------------ */
  var pillars = document.querySelectorAll('.pillar');
  if ('IntersectionObserver' in window && pillars.length) {
    var pillarObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var bg = entry.target.querySelector('.pillar-bg');
          if (!bg) return;
          if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
            document.querySelectorAll('.pillar-bg').forEach(function (b) {
              b.classList.remove('is-active');
            });
            bg.classList.add('is-active');
          }
        });
      },
      { threshold: [0, 0.4, 0.6, 1] }
    );
    pillars.forEach(function (p) { pillarObserver.observe(p); });

    var firstBg = pillars[0].querySelector('.pillar-bg');
    if (firstBg) firstBg.classList.add('is-active');
  }

  /* ------------------------------------------------------------------
     5. Back-to-top button
  ------------------------------------------------------------------ */
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('is-visible', window.scrollY > 900);
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     6. Contact form — client-side validation + friendly confirmation
     (No backend wired up; replace the simulated submit with a real
     endpoint or form service such as Formspree when ready to go live.)
  ------------------------------------------------------------------ */
  var contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    var statusBox = contactForm.querySelector('.form-status');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var requiredFields = contactForm.querySelectorAll('[required]');
      var valid = true;
      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#C2703D';
        } else {
          field.style.borderColor = '';
        }
      });

      if (!valid) {
        if (statusBox) {
          statusBox.textContent = 'Please fill in all required fields before sending.';
          statusBox.classList.remove('is-success');
          statusBox.style.display = 'block';
          statusBox.style.background = 'rgba(194, 112, 61, 0.12)';
          statusBox.style.border = '1px solid #C2703D';
          statusBox.style.color = '#A65A2C';
        }
        return;
      }

      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
      }

      // Simulated submission delay — swap for a real fetch() call to your
      // form backend (e.g. Formspree, a serverless function, etc.)
      setTimeout(function () {
        if (statusBox) {
          statusBox.textContent = 'Thank you — your message has been received. Our team will respond within 2–3 business days.';
          statusBox.classList.add('is-success');
          statusBox.style.display = 'block';
          statusBox.style.background = '';
          statusBox.style.border = '';
          statusBox.style.color = '';
        }
        contactForm.reset();
        if (submitBtn) {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      }, 900);
    });
  }

  /* ------------------------------------------------------------------
     7. Current-year footer stamp
  ------------------------------------------------------------------ */
  var yearEls = document.querySelectorAll('.current-year');
  yearEls.forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ------------------------------------------------------------------
     8. Active nav link based on current page
  ------------------------------------------------------------------ */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('is-active');
    }
  });

})();
