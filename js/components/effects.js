/* Page effects: fade-in of .rv blocks on scroll.
   Loaded last so it also catches cards built by the other section scripts. */
(function () {
  "use strict";
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => reveal.observe(el));
})();
