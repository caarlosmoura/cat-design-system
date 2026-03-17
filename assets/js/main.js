/* ================================================================
   MAIN.JS — Carlos Moura · Digital Reality Architect
   ================================================================ */
'use strict';

/* ────────────────────────────────────────
   WAIT FOR GSAP + THREE (loaded via CDN)
──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Remove no-js class
  document.documentElement.classList.remove('no-js');

  init();
});

function init() {
  setupScrollProgress();
  setupCursor();
  setupNav();
  setupHeroAnimations();
  setupMarquee();
  setupReveal();
  setupYearUpdate();
}


/* ────────────────────────────────────────
   SCROLL PROGRESS BAR
──────────────────────────────────────── */
function setupScrollProgress() {
  const bar = document.getElementById('progress');
  if (!bar || typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
    },
  });
}


/* ────────────────────────────────────────
   CUSTOM CURSOR
──────────────────────────────────────── */
function setupCursor() {
  const dot  = document.getElementById('c-dot');
  const ring = document.getElementById('c-ring');
  if (!dot || !ring) return;

  // Detect touch device — hide cursor elements
  if (window.matchMedia('(hover: none)').matches) {
    dot.style.display = ring.style.display = 'none';
    document.body.style.cursor = 'auto';
    return;
  }

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx, ry = my;

  // Dot follows immediately
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  // Ring lags behind (lerp)
  (function tickRing() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(tickRing);
  })();

  // Interactive targets: expand ring
  const targets = document.querySelectorAll(
    'a, button, .work-item, .service-card, .skill-item, .swatch-block, .nav__link'
  );
  targets.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cur-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cur-hover'));
  });
}


/* ────────────────────────────────────────
   NAVIGATION
──────────────────────────────────────── */
function setupNav() {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('nav-burger');
  const links  = document.getElementById('nav-links');
  if (!nav) return;

  // Scroll: add .scrolled class
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile hamburger
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('open', !open);
    });

    // Close menu on link click
    links.querySelectorAll('.nav__link').forEach(a => {
      a.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        links.classList.remove('open');
      });
    });
  }

  // Active link highlight on scroll
  if (typeof ScrollTrigger !== 'undefined') {
    document.querySelectorAll('section[id], header[id]').forEach(section => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 55%',
        end:   'bottom 55%',
        onToggle: self => {
          const link = document.querySelector(`.nav__link[href="#${section.id}"]`);
          if (link) link.style.color = self.isActive ? 'var(--c-white)' : '';
        },
      });
    });
  }
}




/* ────────────────────────────────────────
   HERO GSAP ANIMATIONS
──────────────────────────────────────── */
function setupHeroAnimations() {
  if (typeof gsap === 'undefined') {
    // Fallback: show everything instantly
    ['#hero-sub', '#hero-cta', '.hero__eyebrow'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) { el.style.opacity = 1; el.style.transform = 'none'; }
    });
    return;
  }

  const lines = ['#hl-0', '#hl-1', '#hl-2'];

  // Staggered text reveal (mask slide)
  gsap.from(lines, {
    y: '105%',
    skewY: 5,
    duration: 1.8,
    stagger: 0.14,
    ease: 'power4.out',
    delay: 0.2,
  });

  // Eyebrow fade
  gsap.to('.hero__eyebrow', {
    opacity: 1,
    duration: 1,
    ease: 'power2.out',
    delay: 0.8,
  });

  // Sub-copy & CTA
  gsap.to(['#hero-sub', '#hero-cta'], {
    opacity: 1,
    y: 0,
    duration: 1.1,
    stagger: 0.14,
    ease: 'power2.out',
    delay: 1.15,
  });
}


/* ────────────────────────────────────────
   MARQUEE TICKER
──────────────────────────────────────── */
function setupMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  const words = [
    'Digital Reality', 'Three.js', 'WebGL', 'GSAP Motion',
    'Dark Editorial', 'Inter × Playfair', 'ScrollTrigger',
    'Spatial UI', 'Generative', 'Zinc Palette', 'DS 02', 'Creative Code',
  ];

  // Duplicate for seamless loop
  let html = '';
  for (let pass = 0; pass < 2; pass++) {
    words.forEach(word => {
      html += `<div class="marquee__item">${word}<div class="marquee__sep" aria-hidden="true"></div></div>`;
    });
  }
  track.innerHTML = html;
}


/* ────────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
──────────────────────────────────────── */
function setupReveal() {
  // Prefer GSAP ScrollTrigger if available
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.reveal').forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
          delay: (i % 4) * 0.06,
        }
      );
    });
    return;
  }

  // Fallback: IntersectionObserver
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}


/* ────────────────────────────────────────
   MISC: LIVE YEAR IN HERO CORNER
──────────────────────────────────────── */
function setupYearUpdate() {
  const el = document.getElementById('hero-year');
  if (el) el.textContent = new Date().getFullYear();
}
