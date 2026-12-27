/* ==========================================================================
   Director Portfolio – Design 2 Interactive Script
   ========================================================================== */

(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');

  /* ------------------------------------------------------------------------
     1. Sticky Header & Back to Top Visibility
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', y > 36);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 480);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function closeMobileDrawer() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileDrawer.hidden = true;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
      mobileDrawer.hidden = isExpanded;
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileDrawer.hidden) {
        closeMobileDrawer();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Highlighting
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              const href = link.getAttribute('href');
              link.classList.toggle('active', href === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Triggered Editorial Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add('is-revealed');
    });
  }

  /* ------------------------------------------------------------------------
     5. Gallery Filtering & Interactive Lightbox
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');
  const galleryTriggers = document.querySelectorAll('.gallery-trigger');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const galleryData = Array.from(galleryTriggers).map(function (btn) {
    const img = btn.querySelector('img');
    const cap = btn.querySelector('.gallery-cap');
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      caption: cap ? cap.textContent.trim() : ''
    };
  });

  let currentLightboxIndex = 0;

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      galleryCards.forEach(function (card) {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  function renderLightbox(index) {
    if (!galleryData.length || !lightboxImg || !lightboxCaption) return;
    currentLightboxIndex = (index + galleryData.length) % galleryData.length;
    const item = galleryData[currentLightboxIndex];
    lightboxImg.setAttribute('src', item.src);
    lightboxImg.setAttribute('alt', item.alt);
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  galleryTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const idx = parseInt(trigger.getAttribute('data-index') || '0', 10);
      openLightbox(idx);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      renderLightbox(currentLightboxIndex - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      renderLightbox(currentLightboxIndex + 1);
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') renderLightbox(currentLightboxIndex - 1);
      if (event.key === 'ArrowRight') renderLightbox(currentLightboxIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     6. Contact Form Validation & Character Counter
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const fullNameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const consentInput = document.getElementById('consent');
  const charCounter = document.getElementById('char-counter');
  const formStatus = document.getElementById('form-status');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  if (messageInput && charCounter) {
    messageInput.addEventListener('input', function () {
      charCounter.textContent = messageInput.value.length + ' / 1000';
    });
  }

  function validateForm() {
    let isValid = true;

    const nameVal = fullNameInput ? fullNameInput.value.trim() : '';
    if (nameVal.length < 2) {
      setFieldError(fullNameInput, 'error-full-name', 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      setFieldError(fullNameInput, 'error-full-name', '');
    }

    const emailVal = emailInput ? emailInput.value.trim() : '';
    if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, 'error-email', 'Please provide a valid official email address.');
      isValid = false;
    } else {
      setFieldError(emailInput, 'error-email', '');
    }

    const subjectVal = subjectInput ? subjectInput.value : '';
    if (!subjectVal) {
      setFieldError(subjectInput, 'error-subject', 'Please select a purpose for your enquiry.');
      isValid = false;
    } else {
      setFieldError(subjectInput, 'error-subject', '');
    }

    const msgVal = messageInput ? messageInput.value.trim() : '';
    if (msgVal.length < 15) {
      setFieldError(messageInput, 'error-message', 'Please enter a message of at least 15 characters.');
      isValid = false;
    } else {
      setFieldError(messageInput, 'error-message', '');
    }

    if (consentInput && !consentInput.checked) {
      setFieldError(consentInput, 'error-consent', 'Please confirm the demonstration notice checkbox.');
      isValid = false;
    } else {
      setFieldError(consentInput, 'error-consent', '');
    }

    return isValid;
  }

  if (contactForm) {
    [fullNameInput, emailInput, subjectInput, messageInput, consentInput].forEach(function (field) {
      if (!field) return;
      field.addEventListener('blur', validateForm);
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) {
          validateForm();
        }
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!formStatus) return;

      if (!validateForm()) {
        formStatus.hidden = false;
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please review and correct the highlighted fields before submitting.';
        return;
      }

      const senderName = fullNameInput ? fullNameInput.value.trim() : 'Guest';
      formStatus.hidden = false;
      formStatus.className = 'form-status is-success';
      formStatus.textContent =
        'Thank you, ' +
        senderName +
        '. Your demonstration enquiry has been validated and recorded locally (no external email was sent).';

      contactForm.reset();
      if (charCounter) {
        charCounter.textContent = '0 / 1000';
      }
    });
  }
})();
