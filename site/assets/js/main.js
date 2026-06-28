/* ==========================================================================
   OFFICE SOLUTION — Interactions
   Lenis smooth scroll + GSAP ScrollTrigger, with graceful fallbacks.
   ========================================================================== */
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ----------------------------- Smooth scroll -------------------------- */
  let lenis = null;
  if (hasLenis && !reduced) {
    lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (hasGSAP && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
    }
  }

  // anchor links via lenis
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: -90 });
    else t.scrollIntoView({ behavior: 'smooth' });
  });

  /* ----------------------------- GSAP setup ----------------------------- */
  if (hasGSAP && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ----------------------------- Reveals -------------------------------- */
  function ioFallback() {
    const els = document.querySelectorAll('[data-reveal], [data-reveal-stagger]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        if (el.hasAttribute('data-reveal')) el.classList.add('in');
        if (el.hasAttribute('data-reveal-stagger')) {
          [...el.children].forEach((c, i) => {
            setTimeout(() => { c.style.transition = 'opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1)'; c.style.opacity = 1; c.style.transform = 'none'; }, i * 80);
          });
        }
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  }

  function gsapReveals() {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { y: 36, autoAlpha: 0, filter: 'blur(7px)' }, {
        y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%' }
      });
      el.classList.add('in');
    });
    gsap.utils.toArray('[data-reveal-stagger]').forEach((el) => {
      gsap.fromTo(el.children, { y: 34, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: .9, ease: 'power3.out', stagger: 0.09,
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });
    // line reveals
    gsap.utils.toArray('.reveal-line > span').forEach((sp) => {
      gsap.to(sp, { yPercent: 0, duration: 1.1, ease: 'power4.out',
        scrollTrigger: { trigger: sp.closest('[data-lines]') || sp, start: 'top 88%' } });
    });
  }

  if (reduced) {
    document.querySelectorAll('[data-reveal]').forEach(e => e.classList.add('in'));
    document.querySelectorAll('[data-reveal-stagger] > *').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
    document.querySelectorAll('.reveal-line > span').forEach(e => e.style.transform = 'none');
  } else if (hasGSAP && window.ScrollTrigger) {
    gsapReveals();
  } else if ('IntersectionObserver' in window && (lenis || document.documentElement.clientHeight)) {
    // No GSAP but a real browser: keep a gentle IO-driven reveal, plus a
    // synchronous safety net so nothing can stay hidden if IO never delivers
    // (e.g. one-shot headless render, offline CDN).
    ioFallback();
    document.querySelectorAll('.reveal-line > span').forEach(e => e.style.transform = 'none');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelectorAll('[data-reveal]:not(.in)').forEach(e => e.classList.add('in'));
      document.querySelectorAll('[data-reveal-stagger] > *').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
    }));
  } else {
    document.querySelectorAll('[data-reveal]').forEach(e => e.classList.add('in'));
    document.querySelectorAll('[data-reveal-stagger] > *').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
    document.querySelectorAll('.reveal-line > span').forEach(e => e.style.transform = 'none');
  }

  /* ----------------------------- Hero line reveal on load --------------- */
  if (!reduced && hasGSAP) {
    const heroLines = document.querySelectorAll('[data-hero-lines] .reveal-line > span');
    if (heroLines.length) {
      gsap.to(heroLines, { yPercent: 0, duration: 1.2, ease: 'power4.out', stagger: 0.08, delay: 0.15 });
    }
    gsap.utils.toArray('[data-hero-fade]').forEach((el, i) => {
      gsap.fromTo(el, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', delay: 0.5 + i * 0.12 });
    });
  } else {
    document.querySelectorAll('[data-hero-lines] .reveal-line > span').forEach(e => e.style.transform = 'none');
    document.querySelectorAll('[data-hero-fade]').forEach(e => e.style.opacity = 1);
  }

  /* ----------------------------- Parallax orbs -------------------------- */
  if (!reduced && hasGSAP && window.ScrollTrigger) {
    gsap.utils.toArray('.mesh .orb').forEach((orb, i) => {
      gsap.to(orb, { yPercent: (i % 2 === 0 ? 22 : -18), ease: 'none',
        scrollTrigger: { trigger: orb.closest('.hero, .phead, section') || orb, start: 'top bottom', end: 'bottom top', scrub: 1 } });
    });
    // floating tags drift
    gsap.utils.toArray('[data-float]').forEach((el) => {
      const amp = parseFloat(el.dataset.float) || 14;
      gsap.to(el, { y: amp, duration: 3 + Math.random() * 2, ease: 'sine.inOut', repeat: -1, yoyo: true });
    });
    // generic data-parallax
    gsap.utils.toArray('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      gsap.to(el, { yPercent: -speed * 100, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ----------------------------- Nav behavior --------------------------- */
  const nav = document.querySelector('.nav');
  if (nav) {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 24);
      if (y > lastY && y > 320 && !document.body.classList.contains('menu-open')) nav.classList.add('is-hidden');
      else nav.classList.remove('is-hidden');
      lastY = y;
    };
    if (lenis) lenis.on('scroll', onScroll); else window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------- Mobile menu ---------------------------- */
  const burger = document.querySelector('.nav__burger');
  const menu = document.querySelector('.menu');
  if (burger && menu) {
    const toggle = (force) => {
      const open = force !== undefined ? force : !menu.classList.contains('open');
      menu.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open);
      if (lenis) { open ? lenis.stop() : lenis.start(); }
    };
    burger.addEventListener('click', () => toggle());
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
  }

  /* ----------------------------- Marquee duplication -------------------- */
  document.querySelectorAll('.marquee__track').forEach((track) => {
    track.innerHTML += track.innerHTML; // seamless loop
  });

  /* ----------------------------- Counters ------------------------------- */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split('.')[1] || '').length;
    const dur = 1800; const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const v = target * ease(p);
      el.textContent = v.toLocaleString('it-IT', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('it-IT', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    }
    requestAnimationFrame(tick);
  }
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(c => cio.observe(c));
  }

  /* ----------------------------- Accordion ------------------------------ */
  document.querySelectorAll('.acc').forEach((acc) => {
    const items = acc.querySelectorAll('.acc__item');
    items.forEach((item) => {
      const head = item.querySelector('.acc__head');
      const body = item.querySelector('.acc__body');
      head.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        if (acc.dataset.single !== 'false') {
          items.forEach((o) => { if (o !== item) { o.classList.remove('open'); o.querySelector('.acc__body').style.height = '0px'; } });
        }
        item.classList.toggle('open', !isOpen);
        body.style.height = isOpen ? '0px' : body.scrollHeight + 'px';
      });
    });
  });

  /* ----------------------------- Magnetic buttons ----------------------- */
  if (fine && !reduced) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic) || 0.32;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ----------------------------- Custom cursor -------------------------- */
  if (fine && !reduced) {
    const cur = document.createElement('div');
    cur.className = 'cursor';
    document.body.appendChild(cur);
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2, tx = cx, ty = cy;
    window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    (function loop() { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
    document.querySelectorAll('a, button, [data-magnetic], .acc__head').forEach((el) => {
      el.addEventListener('mouseenter', () => cur.classList.add('grow'));
      el.addEventListener('mouseleave', () => cur.classList.remove('grow'));
    });
  }

  /* ----------------------------- Failsafe reveal ------------------------ */
  /* Guarantees content is visible even if GSAP/IO never fire (offline CDN,
     headless one-shot render, observer quirks). Runs once, non-destructively. */
  function revealEverything() {
    document.querySelectorAll('[data-reveal]:not(.in)').forEach(el => el.classList.add('in'));
    document.querySelectorAll('[data-reveal-stagger]').forEach(el => {
      [...el.children].forEach(c => { if (getComputedStyle(c).opacity < 1) { c.style.transition = 'opacity .7s var(--ease-out), transform .7s var(--ease-out)'; c.style.opacity = 1; c.style.transform = 'none'; } });
    });
    document.querySelectorAll('.reveal-line > span').forEach(sp => { sp.style.transform = 'translateY(0)'; });
    document.querySelectorAll('[data-hero-fade]').forEach(el => { el.style.opacity = 1; el.style.visibility = 'visible'; });
    document.querySelectorAll('[data-count]').forEach(el => {
      if (el.textContent.trim() === '0' || el.textContent.trim() === '') {
        const t = parseFloat(el.dataset.count); const dec = (el.dataset.count.split('.')[1] || '').length;
        el.textContent = t.toLocaleString('it-IT', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      }
    });
  }
  // If no smooth-scroll engine is present, the page can't trigger scroll-based
  // reveals reliably — reveal after a short grace period.
  setTimeout(revealEverything, (hasGSAP || lenis) ? 4000 : 1200);
  window.addEventListener('load', () => setTimeout(revealEverything, 4500));

  /* ----------------------------- Year ----------------------------------- */
  document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

  /* ----------------------------- Contact form (demo) -------------------- */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-note');
      if (note) { note.textContent = 'Grazie! Ti ricontattiamo entro 24 ore lavorative.'; note.classList.add('ok'); }
      form.reset();
    });
  }

})();
