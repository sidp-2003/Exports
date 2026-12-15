/* Shared helpers used by every section, plus filling SITE settings into the page.
   Needs: SITE (js/config.js), ICONS (js/content.js). */
"use strict";
const byId = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waUrl = text => `https://wa.me/${SITE.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;
const mailUrl = (subject, body) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

function toast(msg) {
  const t = byId('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2600);
}

(function applySiteSettings() {
  // <span data-site="email"></span> -> SITE.email
  document.querySelectorAll('[data-site]').forEach(el => el.textContent = SITE[el.dataset.site]);
  // <svg data-i="phone"></svg> -> icon
  document.querySelectorAll('svg[data-i]').forEach(s => { s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = ICONS[s.dataset.i]; });
  // <a data-href="wa|tel|mail"> -> real links
  document.querySelectorAll('[data-href]').forEach(a => {
    const k = a.dataset.href;
    if (k === 'wa') { a.href = waUrl(`Hi ${SITE.brand}, I have a question about your banana leaves.`); a.target = '_blank'; a.rel = 'noopener'; }
    else if (k === 'tel') a.href = 'tel:' + SITE.phone.replace(/[^\d+]/g, '');
    else if (k === 'mail') a.href = 'mailto:' + SITE.email;
  });
  byId('year').textContent = new Date().getFullYear();
})();
