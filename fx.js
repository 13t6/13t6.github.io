(() => {
  'use strict';

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.getElementById('nav');

  // ---- scroll-triggered reveal (staggered among siblings) ----
  const initReveal = () => {
    const items = document.querySelectorAll('.reveal');
    if (reduced() || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); countUp(true); return; }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        const sib = t.parentElement ? Array.from(t.parentElement.children).filter((c) => c.classList.contains('reveal')) : [];
        t.style.transitionDelay = Math.min(Math.max(sib.indexOf(t), 0) * 90, 450) + 'ms';
        t.classList.add('in');
        if (t.classList.contains('stat')) countUp(false, t);
        obs.unobserve(t);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  };

  // ---- numbers count up once ----
  function countUp(instant, scope) {
    const nodes = (scope || document).querySelectorAll('.stat-value[data-to]');
    nodes.forEach((n) => {
      const to = parseFloat(n.dataset.to); const suf = n.dataset.suffix || '';
      if (!isFinite(to) || instant) return;
      const t0 = performance.now(), dur = 1200;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        n.textContent = Math.round(to * e) + suf;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  // ---- nav: compact on scroll, colour follows the section underneath, active link ----
  const initNav = () => {
    if (!nav) return;
    const sections = Array.from(document.querySelectorAll('main > section, footer'));
    const links = Array.from(document.querySelectorAll('.nav-links a'));
    const update = () => {
      nav.classList.toggle('scrolled', window.scrollY > 24);
      const probe = 40; // px from top, where the nav floats
      const under = sections.find((s) => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
      nav.classList.toggle('on-light', !!(under && under.classList.contains('light')));
      const mid = window.innerHeight * 0.35;
      let current = '';
      sections.forEach((s) => { const r = s.getBoundingClientRect(); if (s.id && r.top <= mid && r.bottom > mid) current = s.id; });
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    // mobile menu
    const btn = document.getElementById('navToggle');
    const close = () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Mở menu'); };
    btn.addEventListener('click', () => {
      const open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    });
    links.forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) close(); });
  };

  // ---- smooth anchor scrolling ----
  const initSmooth = () => {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const top = id === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' });
        if (id !== '#top') target.setAttribute('tabindex', '-1'), target.focus({ preventScroll: true });
      });
    });
  };

  // ---- hero parallax: the display tilts flat and rises as you scroll ----
  const initParallax = () => {
    const stage = document.getElementById('stage');
    if (!stage || reduced()) return;
    const floats = stage.querySelectorAll('.float');
    let ticking = false;
    const apply = () => {
      ticking = false;
      const r = stage.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.6)));   // 0 → 1 while it crosses the screen
      stage.style.setProperty('--rx', (14 * (1 - Math.min(1, p * 1.6))).toFixed(2) + 'deg');
      stage.style.setProperty('--py', (-30 * p).toFixed(1) + 'px');
      floats.forEach((f, i) => f.style.setProperty('--fy', (-(i + 1) * 22 * p).toFixed(1) + 'px'));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(apply); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    apply();
  };

  // ---- cursor spotlight on bento tiles ----
  const initSpotlight = () => {
    if (reduced() || !window.matchMedia('(hover: hover)').matches) return;
    document.querySelectorAll('.tile').forEach((t) => {
      t.addEventListener('pointermove', (e) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        t.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  };

  const start = () => { initReveal(); initNav(); initSmooth(); initParallax(); initSpotlight(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
