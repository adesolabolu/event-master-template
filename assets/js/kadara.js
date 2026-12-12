/* Event site - form handling, modal reliability, smooth navigation and WhatsApp links */
(function () {
  'use strict';

  var BRAND_NAME = 'Kadara Events';
  var WHATSAPP_NUMBER = '2348094128800';

  function initConsultationModal() {
    var modal = document.querySelector('.kd-reserve-table-component');
    if (!modal) return;

    var form = document.getElementById('kadara-consultation-form');
    var formWrapper = modal.querySelector('.kd-reserve-table-form-block');
    var successBox = formWrapper ? formWrapper.querySelector('.w-form-done') : null;
    var errorBox = formWrapper ? formWrapper.querySelector('.w-form-fail') : null;

    function openModal() {
      modal.style.display = 'flex';
      modal.style.opacity = '1';
      document.body.style.overflow = 'hidden';
      var firstInput = modal.querySelector('input[type="text"]');
      if (firstInput) {
        setTimeout(function () {
          firstInput.focus();
        }, 120);
      }
    }

    function closeModal() {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }

    // Bind explicit consultation triggers while preserving Webflow IX2 triggers
    document.querySelectorAll('[data-open-consultation]').forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        openModal();
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.style.display && modal.style.display !== 'none') {
        closeModal();
      }
    });

    // Ensure close button & overlay always restore body scroll
    var closeTargets = modal.querySelectorAll('.kd-reserve-table-close-button, .kd-reserve-table-background-overlay');
    closeTargets.forEach(function (el) {
      el.addEventListener('click', function (event) {
        if (el.tagName === 'A') event.preventDefault();
        setTimeout(function () {
          document.body.style.overflow = '';
        }, 250);
      });
    });

    if (form && successBox) {
      form.addEventListener(
        'submit',
        function (event) {
          event.preventDefault();
          event.stopImmediatePropagation();

          var name = (form.querySelector('#kadara-name')?.value || '').trim();
          var email = (form.querySelector('#kadara-email')?.value || '').trim();
          var phone = (form.querySelector('#kadara-phone')?.value || '').trim();
          var eventType = (form.querySelector('#kadara-event-type')?.value || '').trim();
          var guestCount = (form.querySelector('#kadara-guests')?.value || '').trim();
          var budget = (form.querySelector('#kadara-budget')?.value || '').trim();
          var details = (form.querySelector('#kadara-details')?.value || '').trim();

          var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
          if (!name || !emailValid || !phone || !eventType) {
            if (errorBox) {
              errorBox.style.display = 'block';
              var errText = errorBox.querySelector('.kd-error-text');
              if (errText) {
                errText.textContent = 'Please provide your name, a valid email address, phone number, and event type.';
              }
            }
            return;
          }

          if (errorBox) errorBox.style.display = 'none';

          var summaryText =
            'Hello ' + BRAND_NAME + ', my name is ' +
            name +
            '. I would like to book a consultation for a ' +
            eventType +
            (guestCount ? ' (' + guestCount + ')' : '') +
            (budget ? ', budget ' + budget : '') +
            (details ? '. Details: ' + details : '.');

          var waLink = successBox.querySelector('#kadara-success-whatsapp');
          if (waLink) {
            waLink.setAttribute(
              'href',
              'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(summaryText)
            );
          }

          var successName = successBox.querySelector('#kadara-success-name');
          if (successName) {
            successName.textContent = name;
          }

          form.style.display = 'none';
          successBox.style.display = 'block';
        },
        true
      );

      var resetBtn = successBox.querySelector('#kadara-reset-form');
      if (resetBtn) {
        resetBtn.addEventListener('click', function (event) {
          event.preventDefault();
          form.reset();
          successBox.style.display = 'none';
          form.style.display = 'grid';
        });
      }
    }
  }

  function initNewsletterForm() {
    var form = document.getElementById('kadara-newsletter-form');
    if (!form) return;

    var wrapper = form.closest('.kd-footer-form-block');
    var successBox = wrapper ? wrapper.querySelector('.w-form-done') : null;
    var errorBox = wrapper ? wrapper.querySelector('.w-form-fail') : null;

    form.addEventListener(
      'submit',
      function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();

        var emailInput = form.querySelector('#kadara-newsletter-email');
        var email = (emailInput?.value || '').trim();
        var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!valid) {
          if (errorBox) errorBox.style.display = 'block';
          return;
        }

        if (errorBox) errorBox.style.display = 'none';
        form.style.display = 'none';
        if (successBox) successBox.style.display = 'block';
      },
      true
    );
  }

  function initMobileMenuClose() {
    document.querySelectorAll('.kd-navbar-link').forEach(function (link) {
      link.addEventListener('click', function () {
        var menuButton = document.querySelector('.kd-navbar-menu-button.w--open');
        if (menuButton) {
          menuButton.click();
        }
      });
    });
  }

  function initFaqAccordion() {
    var accordion = document.querySelector('[data-faq-accordion]');
    if (!accordion) return;

    var items = accordion.querySelectorAll('.kd-faq-item');
    items.forEach(function (item) {
      var trigger = item.querySelector('.kd-faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');

        items.forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('.kd-faq-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initNavbarScrollState() {
    var navbar = document.querySelector('.kd-navbar-component');
    if (!navbar) return;

    function syncNavbar() {
      if (window.scrollY > 40) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    }

    syncNavbar();
    window.addEventListener('scroll', syncNavbar, { passive: true });
  }

  function initScrollReveals() {
    var nodes = document.querySelectorAll('[data-reveal]');
    if (!nodes.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      nodes.forEach(function (el) {
        el.classList.add('is-revealed');
      });
      return;
    }

    document.documentElement.classList.add('kd-reveal-ready');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
          if (delay > 0) {
            setTimeout(function () {
              el.classList.add('is-revealed');
            }, delay);
          } else {
            el.classList.add('is-revealed');
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initWhatsAppLinks() {
    document.querySelectorAll('[data-wa-message]').forEach(function (link) {
      var msg = link.getAttribute('data-wa-message') || '';
      link.setAttribute(
        'href',
        'https://wa.me/' + WHATSAPP_NUMBER + (msg ? '?text=' + encodeURIComponent(msg) : '')
      );
    });
  }

  function initSnappyAnchorScroll() {
    document.addEventListener(
      'click',
      function (event) {
        var link = event.target.closest('a[href^="#"]');
        if (!link) return;
        if (link.hasAttribute('data-open-consultation')) return;

        var hash = link.getAttribute('href');
        if (!hash || hash === '#' || hash === '#book' || hash === '#close') return;

        var target = document.querySelector(hash);
        if (!target) return;

        // Bypass Webflow's slow ease-in-out scroll so section jumps feel immediate and snappy
        event.preventDefault();
        event.stopImmediatePropagation();

        var menuButton = document.querySelector('.kd-navbar-menu-button.w--open');
        if (menuButton) menuButton.click();

        var navOffset = hash === '#top' ? 0 : 84;
        var startY = window.pageYOffset || document.documentElement.scrollTop || 0;
        var targetY = Math.max(0, target.getBoundingClientRect().top + startY - navOffset);
        var distance = targetY - startY;

        // Pre-reveal elements up to the target so users never wait on faded-out content
        document.querySelectorAll('[data-reveal]').forEach(function (el) {
          var rect = el.getBoundingClientRect();
          if (rect.top + startY <= targetY + window.innerHeight) {
            el.classList.add('is-revealed');
          }
        });

        var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion || Math.abs(distance) < 4) {
          window.scrollTo({ top: targetY, behavior: 'instant' });
          return;
        }

        // Fast easeOutCubic (starts immediately with zero sluggish ramp-in, ~420ms max)
        var duration = Math.min(440, Math.max(240, Math.abs(distance) * 0.08));
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var elapsed = timestamp - startTime;
          var t = Math.min(1, elapsed / duration);
          var eased = 1 - Math.pow(1 - t, 3);
          window.scrollTo({ top: startY + distance * eased, behavior: 'instant' });
          if (t < 1) {
            window.requestAnimationFrame(step);
          }
        }

        window.requestAnimationFrame(step);
      },
      true
    );
  }


  function initAutoplayVideos() {
    var videos = Array.prototype.slice.call(document.querySelectorAll('video[autoplay]'));
    if (!videos.length) return;

    function tryPlay(v) {
      if (!v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      if (v.readyState === 0) {
        try { v.load(); } catch (e) {}
      }
      if (v.paused) {
        var p = v.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    }

    function allPlaying() {
      return videos.every(function (v) { return !v.paused && v.readyState >= 2; });
    }

    function onInteractOrScroll() {
      videos.forEach(tryPlay);
      if (allPlaying()) {
        window.removeEventListener('scroll', onInteractOrScroll);
        window.removeEventListener('pointerdown', onInteractOrScroll);
        window.removeEventListener('touchstart', onInteractOrScroll);
      }
    }

    videos.forEach(function (v) {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.preload = 'auto';
      ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough'].forEach(function (evt) {
        v.addEventListener(evt, function () { tryPlay(v); });
      });
      tryPlay(v);
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) tryPlay(entry.target);
        });
      }, { rootMargin: '400px 0px', threshold: 0.01 });
      videos.forEach(function (v) { io.observe(v); });
    }

    window.addEventListener('scroll', onInteractOrScroll, { passive: true });
    window.addEventListener('pointerdown', onInteractOrScroll, { passive: true });
    window.addEventListener('touchstart', onInteractOrScroll, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initConsultationModal();
      initNewsletterForm();
      initMobileMenuClose();
      initFaqAccordion();
      initNavbarScrollState();
      initScrollReveals();
      initWhatsAppLinks();
      initSnappyAnchorScroll();
      initAutoplayVideos();
    });
  } else {
    initConsultationModal();
    initNewsletterForm();
    initMobileMenuClose();
    initFaqAccordion();
    initNavbarScrollState();
    initScrollReveals();
    initWhatsAppLinks();
    initSnappyAnchorScroll();
      initAutoplayVideos();
  }
})();
