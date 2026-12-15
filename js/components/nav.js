/* Navigation: menu toggle on small screens. The current page is marked in each page's HTML. */
(function () {
  "use strict";
  const nav = byId('nav'), tog = byId('navTog');
  const setOpen = open => {
    nav.classList.toggle('open', open);
    tog.setAttribute('aria-expanded', open);
    tog.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  tog.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); tog.focus(); } });
})();
