(() => {
  'use strict';
  const P = window.PROFILE || {};
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const svg = (inner, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M3 15h18M8 4v16M16 4v16"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 20h20"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>'
  };
  const setText = (id, t) => { const n = $(id); if (n) n.textContent = t || ''; };

  // ---- basic text ----
  document.title = (P.name ? P.name + ' · ' : '') + 'Trang cá nhân';
  setText('navName', P.name || 'Trang cá nhân');
  setText('name', P.name ? P.name + '.' : '');
  setText('lead', P.lead);
  setText('aboutText', P.about);
  setText('contactText', P.contactText);
  setText('footerText', `© ${new Date().getFullYear()} ${P.name || ''}. ${P.footer || ''}`.trim());
  const badge = $('badge');
  if (P.badge) badge.textContent = P.badge; else badge.remove();

  // large statement: the roles, one per line
  const st = $('roleStatement');
  (P.roles || []).forEach((r, i) => { const s = el('span', 'stmt-line' + (i === 0 ? ' grad-text-dark' : ''), r + '.'); st.append(s); });

  // GitHub links (nav CTA + hero) from the GitHub contact, if any
  const gh = (P.contacts || []).find((c) => c.icon === 'github' && c.url);
  if (gh) {
    const cta = $('navCta'); cta.href = gh.url; cta.target = '_blank'; cta.rel = 'noopener noreferrer';
    cta.innerHTML = svg(ICONS.github, 15) + '<span>GitHub</span>';
    $('heroGithub').href = gh.url;
  }

  // ---- stats ----
  const stats = $('stats');
  (P.stats || []).forEach((s) => {
    const li = el('li', 'stat reveal');
    const b = el('b', 'stat-value'); b.dataset.to = s.value; b.dataset.suffix = s.suffix || ''; b.textContent = String(s.value) + (s.suffix || '');
    li.append(b, el('span', 'stat-label', s.label));
    stats.append(li);
  });

  // ---- facts ----
  const facts = $('facts');
  (P.facts || []).forEach((f) => {
    const li = el('li', 'fact'); li.append(el('span', 'fact-k', f.k), el('span', 'fact-v', f.v)); facts.append(li);
  });

  // ---- hero centerpiece: floating cards from the projects ----
  document.querySelectorAll('#stage .float').forEach((card, i) => {
    const p = (P.projects || [])[i];
    if (!p) { card.remove(); return; }
    card.style.setProperty('--accent', p.accent || '#7aa2ff');
    card.querySelector('.float-ic').innerHTML = svg(ICONS[p.icon] || ICONS.code, 18);
    card.querySelector('b').textContent = p.title;
    card.querySelector('small').textContent = (p.tags || []).slice(0, 2).join(' · ');
  });
  const code = $('stageCode');
  if (code) {
    // each line = list of [tokenClass, text]; '' = plain text
    const lines = [
      [['c', '// ' + (P.name ? P.name.toLowerCase() : 'dev') + ' — đang chạy']],
      [['k', 'const'], ['', ' tools = '], ['s', '[' + (P.projects || []).slice(0, 3).map((p) => `"${p.title}"`).join(', ') + ']']],
      [['k', 'for'], ['', ' (const t '], ['k', 'of'], ['', ' tools) {']],
      [['', '  build(t) '], ['c', '// thử trên thiết bị thật']],
      [['', '  ship(t)']],
      [['', '}']],
      [['c', '// ' + ((P.roles || [])[2] || 'thử trên thiết bị thật').toLowerCase()]]
    ];
    lines.forEach((ln, i) => {
      const row = el('div', 'code-line'); row.style.setProperty('--d', i);
      ln.forEach(([cls, txt]) => row.append(cls ? el('span', 'tok-' + cls, txt) : document.createTextNode(txt)));
      code.append(row);
    });
  }

  // ---- projects: bento grid ----
  const grid = $('projectGrid');
  (P.projects || []).forEach((p, i) => {
    const a = el('article', 'tile project reveal' + (i === 0 ? ' tile-wide' : ''));
    a.style.setProperty('--accent', p.accent || '#7aa2ff');
    const visual = el('div', 'tile-visual');
    const orb = el('div', 'tile-orb'); orb.innerHTML = svg(ICONS[p.icon] || ICONS.code, i === 0 ? 44 : 34);
    visual.append(orb);
    const body = el('div', 'tile-body');
    body.append(el('h3', 'tile-title', p.title), el('p', 'tile-desc', p.desc));
    const tags = el('ul', 'tags'); (p.tags || []).forEach((t) => tags.append(el('li', 'tag', t)));
    const links = el('div', 'tile-links');
    (p.links || []).forEach((l) => {
      const has = Boolean(l.url);
      const b = el(has ? 'a' : 'span', 'link-btn' + (has ? '' : ' disabled'), l.label + (has ? '' : ' · sắp có'));
      if (has) { b.href = l.url; b.target = '_blank'; b.rel = 'noopener noreferrer'; b.insertAdjacentHTML('beforeend', svg(ICONS.arrow, 14)); }
      links.append(b);
    });
    body.append(tags, links);
    a.append(visual, body);
    if (p.repo) {
      a.classList.add('clickable');
      a.tabIndex = 0; a.setAttribute('role', 'link');
      a.setAttribute('aria-label', p.title + ': mở repo trên GitHub'); a.title = 'Mở repo trên GitHub';
      const open = () => window.open(p.repo, '_blank', 'noopener,noreferrer');
      a.addEventListener('click', (e) => { if (!e.target.closest('a')) open(); });
      a.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target === a) open(); });
      const hint = el('span', 'tile-hint'); hint.innerHTML = svg(ICONS.github, 14) + '<span>Mở repo</span>'; a.append(hint);
    }
    grid.append(a);
  });

  // ---- gifts: free decorative web pages ----
  const giftGrid = $('giftGrid');
  const giftSection = $('gifts');
  if (!(P.gifts || []).length) {
    if (giftSection) giftSection.remove();
    const navGift = document.querySelector('.nav-links a[href="#gifts"]'); if (navGift) navGift.remove();
  } else {
    setText('giftsIntro', P.giftsIntro);
    const ext = (a) => { a.target = '_blank'; a.rel = 'noopener noreferrer'; };
    P.gifts.forEach((g, gi) => {
      const card = el('article', 'gift reveal');
      // preview (click = open live demo)
      const opts = (g.options || []).filter((o) => o && o.label);   // các kiểu để chọn (vd. Kiểu 1 / Kiểu 2)
      const first = opts[0] || {};
      const demoOf = (o) => (o && o.demo) || g.demo || '';
      const previewOf = (o) => (o && o.preview) || g.preview || '';
      const hasDemo = Boolean(demoOf(first) || opts.some((o) => demoOf(o)));
      const shot = el(hasDemo ? 'a' : 'div', 'gift-shot');
      if (hasDemo) { shot.href = demoOf(first); ext(shot); shot.setAttribute('aria-label', 'Xem thử ' + (g.title || '')); }
      let img = null;
      if (previewOf(first) || opts.some((o) => previewOf(o))) {
        img = document.createElement('img');
        img.src = previewOf(first); img.alt = 'Ảnh xem trước: ' + (g.title || '') + (opts[0] ? ' – ' + opts[0].label : ''); img.loading = 'lazy'; img.decoding = 'async';
        img.width = 800; img.height = 500;
        shot.append(img);
      }
      if (hasDemo) { const play = el('span', 'gift-play'); play.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg><span>Xem thử</span>'; shot.append(play); }
      const body = el('div', 'gift-body');
      body.append(el('h3', 'gift-title', g.title), el('p', 'gift-desc', g.desc));
      const tags = el('ul', 'tags'); (g.tags || []).forEach((t) => tags.append(el('li', 'tag', t))); body.append(tags);
      const acts = el('div', 'gift-actions');
      let demoBtn = null;
      if (hasDemo) { demoBtn = el('a', 'btn btn-primary btn-md', 'Xem thử'); demoBtn.href = demoOf(first); ext(demoBtn); acts.append(demoBtn); }
      if (g.download) {
        const a = el('a', 'btn btn-ghost btn-md'); a.href = g.download; a.setAttribute('download', '');
        a.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg><span>Tải về (.zip)</span>';
        acts.append(a);
      }
      if (g.source) { const a = el('a', 'link-btn', 'Mã nguồn trên GitHub'); a.href = g.source; ext(a); a.insertAdjacentHTML('beforeend', svg(ICONS.arrow, 14)); acts.append(a); }
      // chọn kiểu ngay trên thẻ: đổi ảnh xem trước và link "Xem thử"
      if (opts.length > 1) {
        const pick = el('div', 'gift-options'); pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', 'Chọn kiểu ' + g.title);
        pick.append(el('span', 'gift-options-label', 'Chọn kiểu:'));
        const btns = opts.map((o, i) => {
          const b = el('button', 'opt', o.label); b.type = 'button'; b.setAttribute('aria-pressed', String(i === 0));
          // tải sẵn ảnh các kiểu còn lại khi người xem chạm vào cụm nút, để đổi kiểu không bị chớp
          if (i > 0 && previewOf(o)) pick.addEventListener('pointerenter', () => { new Image().src = previewOf(o); }, { once: true });
          b.addEventListener('click', () => {
            btns.forEach((x, j) => x.setAttribute('aria-pressed', String(i === j)));
            const p = previewOf(o);
            if (img && p && img.getAttribute('src') !== p) {   // cùng ảnh thì không đổi, tránh kẹt hiệu ứng mờ
              img.classList.add('swapping');
              img.onload = img.onerror = () => img.classList.remove('swapping');
              img.src = p; img.alt = 'Ảnh xem trước: ' + (g.title || '') + ' – ' + o.label;
            }
            if (hasDemo) { shot.href = demoOf(o); if (demoBtn) demoBtn.href = demoOf(o); }
          });
          return b;
        });
        btns.forEach((b) => pick.append(b));
        body.append(pick);
      }
      body.append(acts);
      if ((g.guide || []).length) {
        const det = el('details', 'gift-guide');
        const sum = el('summary', '', 'Cách sửa lời chúc (không cần biết code)');
        const ol = el('ol'); g.guide.forEach((s) => ol.append(el('li', '', s)));
        det.append(sum, ol); body.append(det);
      }
      card.append(shot, body);
      giftGrid.append(card);
      if (gi === 0 && P.gifts.length === 1) card.classList.add('gift-solo');
    });
  }

  // ---- skills ----
  const groups = $('skillGroups');
  (P.skills || []).forEach((g, i) => {
    const box = el('div', 'skill-card reveal');
    box.append(el('span', 'skill-num', String(i + 1).padStart(2, '0')), el('h3', '', g.group));
    const ul = el('ul', 'skill-list'); g.items.forEach((s) => ul.append(el('li', 'skill-chip', s))); box.append(ul); groups.append(box);
  });

  // ---- contacts ----
  const contacts = $('contactLinks');
  (P.contacts || []).forEach((c) => {
    const has = Boolean(c.url);
    const a = el(has ? 'a' : 'div', 'contact-link');
    if (has) { a.href = c.url; if (!c.url.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } }
    const ic = el('span', 'contact-ic'); ic.innerHTML = svg(ICONS[c.icon] || ICONS.link, 20);
    const txt = el('span', 'contact-txt'); txt.append(el('span', 'contact-label', c.label), el('span', 'contact-value', c.value));
    const go = el('span', 'contact-go'); go.innerHTML = svg(ICONS.arrow, 16);
    a.append(ic, txt, go); contacts.append(a);
  });
})();
