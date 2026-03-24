/* Nav — Parade Rest Virginia */
/* Handles: mobile toggle, dropdowns, copyright year, section entrance animations */

(function () {
  'use strict';

  /* ========================================
     COPYRIGHT YEAR
     ======================================== */
  var yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ========================================
     MOBILE NAV TOGGLE
     ======================================== */
  var hamburger = document.getElementById('nav-hamburger');
  var mobileMenu = document.getElementById('mobile-menu');
  var mobileClose = document.getElementById('mobile-menu-close');
  var body = document.body;

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileMenu && mobileMenu.classList.contains('is-open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeMobileMenu);
  }

  /* Close mobile menu on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('is-open')) {
      closeMobileMenu();
      if (hamburger) hamburger.focus();
    }
  });

  /* ========================================
     MOBILE ACCORDION DROPDOWNS
     ======================================== */
  var mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
  mobileDropdownToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var parent = this.parentElement;
      var submenu = parent.querySelector('.mobile-submenu');
      var isOpen = parent.classList.contains('is-open');

      /* Close all other open dropdowns */
      document.querySelectorAll('.mobile-nav-group.is-open').forEach(function (group) {
        if (group !== parent) {
          group.classList.remove('is-open');
          var otherSub = group.querySelector('.mobile-submenu');
          if (otherSub) otherSub.setAttribute('aria-hidden', 'true');
          group.querySelector('.mobile-dropdown-toggle').setAttribute('aria-expanded', 'false');
        }
      });

      if (isOpen) {
        parent.classList.remove('is-open');
        if (submenu) submenu.setAttribute('aria-hidden', 'true');
        this.setAttribute('aria-expanded', 'false');
      } else {
        parent.classList.add('is-open');
        if (submenu) submenu.setAttribute('aria-hidden', 'false');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ========================================
     DESKTOP DROPDOWN HOVER
     ======================================== */
  var desktopNavItems = document.querySelectorAll('.nav-item-dropdown');
  desktopNavItems.forEach(function (item) {
    var timeout;
    var dropdown = item.querySelector('.dropdown-panel');

    item.addEventListener('mouseenter', function () {
      clearTimeout(timeout);
      /* Close all other dropdowns */
      desktopNavItems.forEach(function (other) {
        if (other !== item) {
          var otherDrop = other.querySelector('.dropdown-panel');
          if (otherDrop) otherDrop.classList.remove('is-visible');
        }
      });
      if (dropdown) dropdown.classList.add('is-visible');
    });

    item.addEventListener('mouseleave', function () {
      timeout = setTimeout(function () {
        if (dropdown) dropdown.classList.remove('is-visible');
      }, 150);
    });

    /* Keyboard accessibility — toggle on Enter/Space */
    var trigger = item.querySelector('.nav-link-trigger');
    if (trigger) {
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var isVisible = dropdown && dropdown.classList.contains('is-visible');
          /* Close all */
          desktopNavItems.forEach(function (other) {
            var otherDrop = other.querySelector('.dropdown-panel');
            if (otherDrop) otherDrop.classList.remove('is-visible');
          });
          if (!isVisible && dropdown) dropdown.classList.add('is-visible');
        }
      });
    }
  });

  /* Close desktop dropdowns on click outside */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item-dropdown')) {
      desktopNavItems.forEach(function (item) {
        var dropdown = item.querySelector('.dropdown-panel');
        if (dropdown) dropdown.classList.remove('is-visible');
      });
    }
  });

  /* ========================================
     SECTION ENTRANCE ANIMATION
     (IntersectionObserver for .section-animate)
     ======================================== */
  var animatedSections = document.querySelectorAll('.section-animate');

  if (animatedSections.length > 0 && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    animatedSections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  } else {
    /* Fallback: make everything visible immediately */
    animatedSections.forEach(function (section) {
      section.classList.add('is-visible');
    });
  }

  /* ========================================
     NAV SCROLL STATE
     (Add solid background on scroll)
     ======================================== */
  var nav = document.getElementById('site-nav');
  if (nav) {
    var scrollThreshold = 50;
    var ticking = false;

    function updateNav() {
      if (window.scrollY > scrollThreshold) {
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateNav);
        ticking = true;
      }
    }, { passive: true });
  }
})();
