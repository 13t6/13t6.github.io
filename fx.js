(() => {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const initReveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    if (prefersReducedMotion()) {
      reveals.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const parent = target.parentElement;
        let delay = 0;

        if (parent) {
          const siblings = Array.from(parent.querySelectorAll('.reveal'));
          const idx = siblings.indexOf(target);
          if (idx >= 0) delay = Math.min(idx * 80, 360);
        }

        target.style.transitionDelay = `${delay}ms`;
        target.classList.add('in');
        obs.unobserve(target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach((el) => observer.observe(el));
  };

  const initNavigation = () => {
    const nav = document.getElementById('nav');
    const links = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main section[id]');

    if (nav) {
      const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (sections.length && links.length) {
      const secObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const currentId = entry.target.getAttribute('id');
          links.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${currentId}`);
          });
        });
      }, { rootMargin: '-25% 0px -55% 0px' });

      sections.forEach((sec) => secObserver.observe(sec));
    }
  };

  const initSmoothScroll = () => {
    const anchors = document.querySelectorAll('a[href^="#"]');
    if (!anchors.length) return;

    anchors.forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({
          top,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
    });
  };

  const initTheme = () => {
    const themeBtn = document.getElementById('themeBtn');
    const docEl = document.documentElement;
    const getSystemTheme = () =>
      window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'light' || saved === 'dark') docEl.setAttribute('data-theme', saved);
    } catch (e) {}

    if (!themeBtn) return;
    themeBtn.addEventListener('click', () => {
      const current = docEl.getAttribute('data-theme') || getSystemTheme();
      const next = current === 'light' ? 'dark' : 'light';
      docEl.setAttribute('data-theme', next);
      try {
        localStorage.setItem('portfolio_theme', next);
      } catch (e) {}
    });
  };

  const start = () => {
    initTheme();
    initReveal();
    initNavigation();
    initSmoothScroll();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
