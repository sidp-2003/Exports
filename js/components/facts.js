/* Fills <dl data-facts="about|specs|certificates"> from js/config.js.
   An empty value shows a dashed "To be confirmed" tag, so nothing unverified looks like a fact. */
(function () {
  "use strict";
  document.querySelectorAll('[data-facts]').forEach(dl => {
    dl.innerHTML = SITE[dl.dataset.facts].map(([label, value, note]) =>
      `<div><dt>${esc(label)}</dt><dd>${value ? esc(value) : '<span class="todo">To be confirmed</span>'}${note ? `<br>${esc(note)}` : ''}</dd></div>`).join('');
  });
})();
