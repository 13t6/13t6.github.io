/**
 * FX.JS - HIỆU ỨNG TƯƠNG TÁC & HOẠT ẢNH TRANG CÁ NHÂN (PORTFOLIO)
 * JS thuần trong IIFE, hiệu năng ~45fps, kiểm tra null và hỗ trợ trợ năng.
 */
(() => {
  'use strict';

  // 1. Cấu hình môi trường & Trợ năng
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const isLightTheme = () => {
    const docTheme = document.documentElement.getAttribute('data-theme');
    return docTheme ? docTheme === 'light' : window.matchMedia('(prefers-color-scheme: light)').matches;
  };
  const hexToRgba = (hex, a) => {
    const n = parseInt(hex.replace('#', ''), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  };

  // 2. Aurora Canvas: 5 quả cầu màu trôi chậm + 60 hạt bụi sáng (~45fps)
  const initAuroraCanvas = () => {
    const canvas = document.getElementById('bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, animId = null, lastTime = 0;
    const fpsInterval = 1000 / 45;
    const orbs = [
      { x: 0.20, y: 0.20, vx: 0.0004, vy: 0.0003, r: 0.35, color: '#0ea5b7' },
      { x: 0.80, y: 0.25, vx: -0.0003, vy: 0.0004, r: 0.38, color: '#3b82f6' },
      { x: 0.50, y: 0.50, vx: 0.0004, vy: -0.0003, r: 0.42, color: '#8b5cf6' },
      { x: 0.15, y: 0.80, vx: 0.0003, vy: -0.0004, r: 0.36, color: '#ec4899' },
      { x: 0.85, y: 0.75, vx: -0.0004, vy: -0.0002, r: 0.32, color: '#f59e0b' }
    ];
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.8,
      vx: (Math.random() - 0.5) * 0.0004, vy: -Math.random() * 0.0005 - 0.0001,
      alpha: Math.random() * 0.5 + 0.2
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = () => {
      const light = isLightTheme();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = light ? '#f6f7fb' : '#070b14';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';

      for (const orb of orbs) {
        if (!prefersReducedMotion) {
          orb.x += orb.vx; orb.y += orb.vy;
          if (orb.x < 0.05 || orb.x > 0.95) orb.vx *= -1;
          if (orb.y < 0.05 || orb.y > 0.95) orb.vy *= -1;
        }
        const cx = orb.x * w, cy = orb.y * h, radius = orb.r * Math.min(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        const alpha = light ? 0.22 : 0.38;
        grad.addColorStop(0, hexToRgba(orb.color, alpha));
        grad.addColorStop(0.5, hexToRgba(orb.color, alpha * 0.4));
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.y < 0) p.y = 1; if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
        }
        ctx.fillStyle = light ? `rgba(59, 130, 246, ${p.alpha * 0.45})` : `rgba(255, 255, 255, ${p.alpha})`;
        ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    const loop = (ts) => {
      if (!lastTime) lastTime = ts;
      const elapsed = ts - lastTime;
      if (elapsed > fpsInterval) { lastTime = ts - (elapsed % fpsInterval); render(); }
      animId = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (prefersReducedMotion) {
      render();
    } else {
      animId = requestAnimationFrame(loop);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) { if (animId) cancelAnimationFrame(animId); }
        else { lastTime = performance.now(); animId = requestAnimationFrame(loop); }
      });
    }
    window.addEventListener('theme-changed', render);
  };

  // 3. Vòng sáng mờ theo con trỏ (Cursor Glow)
  const initCursorGlow = () => {
    if (isTouchDevice) return;
    const docEl = document.documentElement;
    window.addEventListener('pointermove', (e) => {
      docEl.style.setProperty('--mx', `${e.clientX}px`);
      docEl.style.setProperty('--my', `${e.clientY}px`);
    }, { passive: true });
  };

  // 4. Hiệu ứng gõ máy cho vai trò #typed
  const initTypewriter = () => {
    const typedEl = document.getElementById('typed');
    if (!typedEl) return;
    const roles = window.PROFILE?.roles?.length ? window.PROFILE.roles : ['Lập trình viên Web', 'Thiết kế UI/UX', 'Kỹ sư Phần mềm'];
    if (prefersReducedMotion) { typedEl.textContent = roles[0]; return; }

    let roleIdx = 0, charIdx = 0, isDeleting = false;
    const step = () => {
      const text = roles[roleIdx] || '';
      if (!isDeleting) {
        typedEl.textContent = text.slice(0, ++charIdx);
        if (charIdx >= text.length) { isDeleting = true; setTimeout(step, 1600); return; }
        setTimeout(step, 60);
      } else {
        typedEl.textContent = text.slice(0, --charIdx);
        if (charIdx <= 0) { isDeleting = false; roleIdx = (roleIdx + 1) % roles.length; setTimeout(step, 300); return; }
        setTimeout(step, 30);
      }
    };
    step();
  };

  // 5. Reveal cuộn với độ trễ so le trong cùng thẻ cha
  const initScrollReveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;
    if (prefersReducedMotion) { reveals.forEach((el) => el.classList.add('in')); return; }

    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target, parent = target.parentElement;
        let delay = 0;
        if (parent) {
          const siblings = Array.from(parent.querySelectorAll('.reveal'));
          const idx = siblings.indexOf(target);
          if (idx >= 0) delay = Math.min(idx * 80, 400);
        }
        target.style.transitionDelay = `${delay}ms`;
        target.classList.add('in');
        observer.unobserve(target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => obs.observe(el));
  };

  // 6. Nghiêng 3D và vệt sáng cho thẻ .tilt
  const initTiltEffect = () => {
    if (isTouchDevice || prefersReducedMotion) return;
    document.querySelectorAll('.tilt').forEach((card) => {
      let isHovered = false;
      card.addEventListener('mouseenter', () => { isHovered = true; card.style.transition = 'transform 0.1s ease-out'; });
      card.addEventListener('mousemove', (e) => {
        if (!isHovered) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width, py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--px', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--py', `${(py * 100).toFixed(1)}%`);
        const rotX = ((py - 0.5) * -16).toFixed(2), rotY = ((px - 0.5) * 16).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        isHovered = false;
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  };

  // 7. Số chạy cho .stat-value có data-count
  const initNumberCounter = () => {
    const statEls = document.querySelectorAll('.stat-value');
    if (!statEls.length) return;

    const runCount = (el) => {
      const rawCount = el.getAttribute('data-count');
      if (rawCount === null || rawCount === '') return;
      const target = parseInt(rawCount, 10);
      if (isNaN(target)) return;
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReducedMotion) { el.textContent = `${target}${suffix}`; return; }

      const duration = 1200, startTime = performance.now();
      const update = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.floor(easeOut * target)}${suffix}`;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = `${target}${suffix}`;
      };
      requestAnimationFrame(update);
    };

    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { runCount(entry.target); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.25 });
    statEls.forEach((el) => obs.observe(el));
  };

  // 8. Navigation: .scrolled, đánh dấu .active và cuộn mượt offset 64px
  const initNavigation = () => {
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main section[id]');

    if (nav) {
      const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (sections.length && navLinks.length) {
      const secObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
          }
        });
      }, { rootMargin: '-20% 0px -60% 0px' });
      sections.forEach((sec) => secObs.observe(sec));
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;
        e.preventDefault();
        window.scrollTo({ top: targetEl.getBoundingClientRect().top + window.scrollY - 64, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });
  };

  // 9. Nút chính .btn.primary hút từ tính trong bán kính 60px
  const initMagneticButton = () => {
    if (isTouchDevice || prefersReducedMotion) return;
    document.querySelectorAll('.btn.primary').forEach((btn) => {
      window.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        if (dist < 60) {
          const power = (1 - dist / 60) * 8;
          btn.style.transform = `translate(${((e.clientX - cx) / dist) * power}px, ${((e.clientY - cy) / dist) * power}px) translateY(-2px)`;
        } else {
          btn.style.transform = '';
        }
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  };

  // 10. Chuyển đổi giao diện sáng/tối và nhớ trong localStorage
  const initThemeSwitcher = () => {
    const themeBtn = document.getElementById('themeBtn');
    const docEl = document.documentElement;
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'light' || saved === 'dark') docEl.setAttribute('data-theme', saved);
    } catch {}

    if (!themeBtn) return;
    themeBtn.addEventListener('click', () => {
      const next = isLightTheme() ? 'dark' : 'light';
      docEl.setAttribute('data-theme', next);
      try { localStorage.setItem('portfolio_theme', next); } catch {}
      window.dispatchEvent(new CustomEvent('theme-changed'));
    });
  };

  // 11. Khởi chạy toàn bộ module
  const bootstrap = () => {
    initThemeSwitcher();
    initAuroraCanvas();
    initCursorGlow();
    initNavigation();
    initTypewriter();
    initScrollReveal();
    initTiltEffect();
    initNumberCounter();
    initMagneticButton();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    setTimeout(bootstrap, 0);
  }
})();
