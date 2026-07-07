/* ================================================================
   VOLTGRID ENERGY — App Controller
   Industrial B2B Solar Inverter Manufacturer Website
   ================================================================ */

(function() {
  'use strict';

  // --- DOM Elements ---
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link[data-page]');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const allPages = document.querySelectorAll('.page');

  // --- Scroll effect on nav ---
  let scrollTicking = false;
  window.addEventListener('scroll', function() {
    if (!scrollTicking) {
      requestAnimationFrame(function() {
        if (window.scrollY > 50) {
          nav.classList.add('nav--scrolled');
        } else {
          nav.classList.remove('nav--scrolled');
        }
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  });

  // --- Page Navigation ---
  function navigateTo(pageId) {
    if (!pageId) return;

    // Hide all pages
    allPages.forEach(function(p) { p.classList.remove('page--active'); });

    // Show target page
    var target = document.getElementById(pageId);
    if (target) {
      target.classList.add('page--active');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Update active nav link
    navLinks.forEach(function(link) {
      link.classList.remove('nav__link--active');
      if (link.getAttribute('data-page') === pageId) {
        link.classList.add('nav__link--active');
      }
    });

    // Close mobile nav
    if (navLinksContainer) {
      navLinksContainer.classList.remove('nav__links--open');
    }

    // Update hash
    if (history.pushState) {
      history.pushState(null, null, '#' + pageId);
    }
  }

  // --- Nav link clicks ---
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var pageId = this.getAttribute('data-page');
      navigateTo(pageId);
    });
  });

  // --- Any element with data-nav-to attribute ---
  document.addEventListener('click', function(e) {
    var navTo = e.target.closest('[data-nav-to]');
    if (navTo) {
      e.preventDefault();
      var pageId = navTo.getAttribute('data-nav-to');
      navigateTo(pageId);
    }
  });

  // --- Logo click -> Home ---
  var logo = document.querySelector('.nav__logo[data-page]');
  if (logo) {
    logo.addEventListener('click', function(e) {
      e.preventDefault();
      navigateTo('page-home');
    });
  }

  // --- Mobile menu toggle ---
  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', function() {
      var isOpen = navLinksContainer.classList.toggle('nav__links--open');
      mobileToggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
    });
  }

  // --- Product category tabs ---
  var productTabs = document.querySelectorAll('#productTabs .tab');
  productTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      var cat = this.getAttribute('data-cat');
      // Update active tab
      productTabs.forEach(function(t) { t.classList.remove('tab--active'); });
      this.classList.add('tab--active');
      // Show/hide content
      document.querySelectorAll('.product-cat').forEach(function(c) { c.classList.add('hidden'); });
      var target = document.getElementById('cat-' + cat);
      if (target) target.classList.remove('hidden');
    });
  });

  // --- FAQ accordion ---
  document.addEventListener('click', function(e) {
    var question = e.target.closest('.faq-item__question');
    if (!question) return;
    var faqItem = question.parentElement;
    var wasOpen = faqItem.classList.contains('faq-item--open');
    // Close all in same section
    var section = faqItem.closest('.page, section, .container');
    if (section) {
      section.querySelectorAll('.faq-item--open').forEach(function(item) {
        item.classList.remove('faq-item--open');
      });
    }
    // Toggle clicked one (if it wasn't open, open it; if it was, close it)
    if (!wasOpen) {
      faqItem.classList.add('faq-item--open');
    }
  });

  // --- Pill nav active states ---
  document.addEventListener('click', function(e) {
    var pill = e.target.closest('.pill-nav__item');
    if (!pill) return;
    var nav = pill.parentElement;
    nav.querySelectorAll('.pill-nav__item').forEach(function(p) {
      p.classList.remove('pill-nav__item--active');
    });
    pill.classList.add('pill-nav__item--active');
  });

  // --- Scroll reveal animation ---
  var revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(function(el) {
    revealObserver.observe(el);
  });

  // --- Contact form ---
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      // Simulate submission (replace with real endpoint)
      setTimeout(function() {
        btn.textContent = 'Inquiry Sent — We\'ll Respond Within 48 Hours';
        btn.style.background = '#0F6B4F';
        contactForm.reset();
        setTimeout(function() {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 4000);
      }, 1000);
    });
  }

  // --- Handle browser back/forward ---
  window.addEventListener('popstate', function() {
    var hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) {
      navigateTo(hash);
    }
  });

  // --- Initialize from hash ---
  var initHash = window.location.hash.replace('#', '');
  if (initHash && document.getElementById(initHash)) {
    navigateTo(initHash);
  } else {
    // Set home as active by default
    var homeLink = document.querySelector('.nav__link[data-page="page-home"]');
    if (homeLink) homeLink.classList.add('nav__link--active');
  }

})();
