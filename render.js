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
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };

  document.title = (P.name ? P.name + ' · ' : '') + 'Trang cá nhân';
  $('navName').textContent = P.name || 'Trang cá nhân';
  $('name').textContent = P.name || '';
  $('role').textContent = (P.roles || []).join('  ·  ');
  $('lead').textContent = P.lead || '';
  $('aboutText').textContent = P.about || '';
  $('contactText').textContent = P.contactText || '';
  $('footerText').textContent = `© ${new Date().getFullYear()} ${P.name || ''}. ${P.footer || ''}`.trim();

  const badge = $('badge');
  if (P.badge) badge.textContent = P.badge; else badge.remove();

  const stats = $('stats');
  (P.stats || []).forEach((s) => {
    const li = el('li', 'stat');
    li.append(el('b', 'stat-value', String(s.value) + (s.suffix || '')), el('span', 'stat-label', s.label));
    stats.append(li);
  });

  const facts = $('facts');
  (P.facts || []).forEach((f) => {
    const li = el('li', 'fact'); li.append(el('span', 'fact-k', f.k), el('span', 'fact-v', f.v)); facts.append(li);
  });

  const grid = $('projectGrid');
  (P.projects || []).forEach((p) => {
    const a = el('article', 'card project reveal'); a.style.setProperty('--accent', p.accent || '#c9a45c');
    const top = el('div', 'project-top');
    const ic = el('span', 'project-ic'); ic.innerHTML = svg(ICONS[p.icon] || ICONS.code, 22);
    top.append(ic, el('h3', '', p.title));
    const tags = el('ul', 'tags'); (p.tags || []).forEach((t) => tags.append(el('li', 'tag', t)));
    const links = el('div', 'project-links');
    (p.links || []).forEach((l) => {
      const has = Boolean(l.url);
      const b = el(has ? 'a' : 'span', 'link-btn' + (has ? '' : ' disabled'), l.label + (has ? ' ↗' : ' (sắp có)'));
      if (has) { b.href = l.url; b.target = '_blank'; b.rel = 'noopener noreferrer'; }
      links.append(b);
    });
    a.append(top, el('p', 'desc', p.desc), tags, links); grid.append(a);
    if (p.repo) {
      a.classList.add('clickable');
      a.tabIndex = 0; a.setAttribute('role', 'link');
      a.setAttribute('aria-label', p.title + ': mở repo trên GitHub'); a.title = 'Mở repo trên GitHub';
      const open = () => window.open(p.repo, '_blank', 'noopener,noreferrer');
      a.addEventListener('click', (e) => { if (!e.target.closest('a')) open(); });
      a.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target === a) open(); });
    }
  });

  const groups = $('skillGroups');
  (P.skills || []).forEach((g) => {
    const box = el('div', 'skill-group reveal'); box.append(el('h3', '', g.group));
    const ul = el('ul', 'skill-list'); g.items.forEach((s) => ul.append(el('li', 'skill-chip', s))); box.append(ul); groups.append(box);
  });

  const contacts = $('contactLinks');
  (P.contacts || []).forEach((c) => {
    const has = Boolean(c.url);
    const a = el(has ? 'a' : 'div', 'contact-link');
    if (has) { a.href = c.url; if (!c.url.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } }
    const ic = el('span', 'contact-ic'); ic.innerHTML = svg(ICONS[c.icon] || ICONS.link, 20);
    const txt = el('span', 'contact-txt'); txt.append(el('span', 'contact-label', c.label), el('span', 'contact-value', c.value));
    a.append(ic, txt); contacts.append(a);
  });
})();
