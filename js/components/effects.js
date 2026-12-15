/* Page effects: fade-in of .rv blocks on scroll, and the floating WhatsApp button (on the homepage, once past the hero).
   Loaded last so it also catches cards built by the other section scripts. */
(function () {
  "use strict";
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => reveal.observe(el));

  const hero = byId('hero');   // homepage only; other pages show the button straight away
  if (!hero) byId('fab').classList.add('show');
  else new IntersectionObserver(([e]) => byId('fab').classList.toggle('show', !e.isIntersecting)).observe(hero);
})();
