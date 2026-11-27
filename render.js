// Đổ nội dung từ profile.js vào trang. Không cần sửa file này.
(() => {
  'use strict';
  const P = window.PROFILE || {};
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const svg = (inner, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M3 15h18M8 4v16M16 4v16"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };

  document.title = (P.name && !/^THAY/.test(P.name) ? P.name + ' · ' : '') + 'Trang cá nhân';
  $('navName').textContent = P.name || 'Trang cá nhân';
  $('name').textContent = P.name || '';
  $('lead').textContent = P.lead || '';
  $('aboutText').textContent = P.about || '';
  $('contactText').textContent = P.contactText || '';
  $('footerText').textContent = `© ${new Date().getFullYear()} ${P.name || ''}. ${P.footer || ''}`.trim();

  // Huy hiệu đầu trang
  const badge = $('badge');
  if (P.badge) { badge.append(el('span', 'pulse-dot'), document.createTextNode(P.badge)); } else { badge.remove(); }

  // Con số
  const stats = $('stats');
  (P.stats || []).forEach((s) => {
    const li = el('li', 'stat');
    const v = el('b', 'stat-value', String(s.value)); v.dataset.count = String(s.value); if (s.suffix) v.dataset.suffix = s.suffix;
    li.append(v, el('span', 'stat-label', s.label)); stats.append(li);
  });

  // Thông tin nhanh
  const facts = $('facts');
  (P.facts || []).forEach((f) => {
    const li = el('li', 'fact'); li.append(el('span', 'fact-k', f.k), el('span', 'fact-v', f.v)); facts.append(li);
  });

  // Dự án
  const grid = $('projectGrid');
  (P.projects || []).forEach((p) => {
    const a = el('article', 'card glass project tilt reveal'); a.style.setProperty('--accent', p.accent || '#0ea5b7');
    const top = el('div', 'project-top');
    const ic = el('span', 'project-ic'); ic.innerHTML = svg(ICONS[p.icon] || ICONS.code, 24);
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
  });

  // Kỹ năng: dải chạy + nhóm
  const all = (P.skills || []).flatMap((g) => g.items);
  const track = $('marquee');
  for (let n = 0; n < 2; n++) all.forEach((s) => track.append(el('span', 'chip', s)));
  const groups = $('skillGroups');
  (P.skills || []).forEach((g) => {
    const box = el('div', 'skill-group glass tilt reveal'); box.append(el('h3', '', g.group));
    const ul = el('ul', 'skill-list'); g.items.forEach((s) => ul.append(el('li', 'skill-chip', s))); box.append(ul); groups.append(box);
  });

  // Liên hệ (bỏ mục còn để giữ chỗ chưa có liên kết nhưng vẫn hiện giá trị để bạn thấy cần sửa)
  const contacts = $('contactLinks');
  (P.contacts || []).forEach((c) => {
    const has = Boolean(c.url);
    const a = el(has ? 'a' : 'div', 'contact-link glass');
    if (has) { a.href = c.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    const ic = el('span', 'contact-ic'); ic.innerHTML = svg(ICONS[c.icon] || ICONS.link, 22);
    const txt = el('span', 'contact-txt'); txt.append(el('span', 'contact-label', c.label), el('small', 'contact-value', c.value));
    a.append(ic, txt); contacts.append(a);
  });
})();
