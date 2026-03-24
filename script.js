/* ============================================================
   SALLY'S AFRICAN HAIR BRAIDING
   Main JavaScript — Vanilla JS, no dependencies
   ============================================================ */

(function () {
  'use strict';

  /* ===== STICKY HEADER ===== */
  const header = document.getElementById('site-header');

  function handleHeaderScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // run on init


  /* ===== MOBILE MENU ===== */
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openMenu() {
    hamburger.classList.add('active');
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (mobileNav.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // Close mobile menu on link click
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close mobile nav CTA links
  const mobileCTAs = document.querySelectorAll('.mobile-nav-ctas a');
  mobileCTAs.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (
      mobileNav &&
      mobileNav.classList.contains('open') &&
      !mobileNav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });


  /* ===== INTERSECTION OBSERVER — SCROLL REVEALS ===== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show all elements if IO not supported
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* ===== BACK TO TOP ===== */
  const backToTopBtn = document.getElementById('back-to-top');

  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  if (backToTopBtn) {
    window.addEventListener('scroll', handleBackToTop, { passive: true });

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    backToTopBtn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }


  /* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href');

      // Skip if just "#"
      if (targetId === '#') return;

      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });


  /* ===== ACTIVE NAV LINK HIGHLIGHT ===== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-desktop a[href^="#"]');

  function highlightActiveNav() {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 0) + 60;

    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active-nav');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active-nav');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNav, { passive: true });

  // Inject active nav styles
  const style = document.createElement('style');
  style.textContent = `
    .nav-desktop a.active-nav {
      color: var(--primary) !important;
      background: rgba(78,52,46,0.07) !important;
    }
    .site-header:not(.scrolled) .nav-desktop a.active-nav {
      color: var(--white) !important;
      background: rgba(255,255,255,0.15) !important;
    }
  `;
  document.head.appendChild(style);


  /* ===== GALLERY LIGHTBOX ===== */
  const galleryItems = document.querySelectorAll('.gallery-item');

  // Build lightbox DOM
  const lightbox     = document.createElement('div');
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image lightbox');
  lightbox.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(28, 12, 8, 0.93);
    backdrop-filter: blur(8px);
    align-items: center;
    justify-content: center;
    padding: 20px;
  `;

  const lightboxImg = document.createElement('img');
  lightboxImg.style.cssText = `
    max-width: 90vw;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    transform: scale(0.9);
    transition: transform 0.3s ease;
  `;

  const lightboxCaption = document.createElement('div');
  lightboxCaption.style.cssText = `
    position: absolute;
    bottom: 40px;
    left: 50%;
    transform: translateX(-50%);
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-style: italic;
    color: rgba(255,255,255,0.85);
    text-align: center;
    pointer-events: none;
  `;

  const lightboxClose = document.createElement('button');
  lightboxClose.innerHTML = '&times;';
  lightboxClose.setAttribute('aria-label', 'Close lightbox');
  lightboxClose.style.cssText = `
    position: absolute;
    top: 20px;
    right: 24px;
    background: none;
    border: none;
    color: rgba(255,255,255,0.8);
    font-size: 2.2rem;
    cursor: pointer;
    line-height: 1;
    padding: 4px 8px;
    border-radius: 6px;
    transition: color 0.2s, background 0.2s;
  `;
  lightboxClose.addEventListener('mouseenter', function () {
    lightboxClose.style.color = '#fff';
    lightboxClose.style.background = 'rgba(255,255,255,0.1)';
  });
  lightboxClose.addEventListener('mouseleave', function () {
    lightboxClose.style.color = 'rgba(255,255,255,0.8)';
    lightboxClose.style.background = 'none';
  });

  lightbox.appendChild(lightboxImg);
  lightbox.appendChild(lightboxCaption);
  lightbox.appendChild(lightboxClose);
  document.body.appendChild(lightbox);

  function openLightbox(imgSrc, caption) {
    lightboxImg.src = imgSrc;
    lightboxImg.alt = caption || 'Gallery image';
    lightboxCaption.textContent = caption || '';
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(function () {
      lightboxImg.style.transform = 'scale(1)';
    });
  }

  function closeLightbox() {
    lightboxImg.style.transform = 'scale(0.9)';
    setTimeout(function () {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }, 250);
  }

  galleryItems.forEach(function (item) {
    item.style.cursor = 'pointer';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');

    const img     = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || '';

    function handleOpen() {
      if (img) {
        openLightbox(img.src.replace('w=600', 'w=1200'), caption);
      }
    }

    item.addEventListener('click', handleOpen);
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.style.display === 'flex') {
      closeLightbox();
    }
  });


  /* ===== SERVICE CARD — HOVER RIPPLE EFFECT ===== */
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      card.style.willChange = 'transform';
    });
    card.addEventListener('mouseleave', function () {
      card.style.willChange = 'auto';
    });
  });


  /* ===== LAZY LOAD FALLBACK (native lazy loading supplement) ===== */
  if ('loading' in HTMLImageElement.prototype === false) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            lazyObserver.unobserve(img);
          }
        });
      });

      lazyImages.forEach(function (img) {
        lazyObserver.observe(img);
      });
    } else {
      // Ultimate fallback
      lazyImages.forEach(function (img) {
        if (img.dataset.src) img.src = img.dataset.src;
      });
    }
  }


  /* ===== PHONE NUMBER COPY / CLICK TRACKING ===== */
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');

  phoneLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      // Analytics hook point — fires on phone number click
      if (typeof gtag === 'function') {
        gtag('event', 'phone_call', {
          event_category: 'engagement',
          event_label: 'call_now',
        });
      }
    });
  });


  /* ===== STATS COUNTER ANIMATION ===== */
  const statNums = document.querySelectorAll('.stat-num');

  function animateCounter(el) {
    const target  = el.textContent.trim();
    const numeric = parseFloat(target.replace(/[^0-9.]/g, ''));

    if (isNaN(numeric) || target === 'Open') return;

    const isDecimal = target.includes('.');
    const suffix    = target.replace(/[0-9.]/g, '');
    const duration  = 1200;
    const steps     = 50;
    const increment = numeric / steps;
    let current     = 0;
    let step        = 0;

    const timer = setInterval(function () {
      step++;
      current += increment;
      if (step >= steps) {
        current = numeric;
        clearInterval(timer);
      }
      el.textContent = (isDecimal ? current.toFixed(1) : Math.round(current)) + suffix;
    }, duration / steps);
  }

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.8 }
    );

    statNums.forEach(function (el) {
      counterObserver.observe(el);
    });
  }


  /* ===== INIT LOG ===== */
  console.log("Sally's African Hair Braiding — site loaded successfully.");

})();
