/* Quote form: 4-step wizard (product, extras, contact, review) with validation.
   On submit it shows a reference number and WhatsApp / email / copy buttons with the full request,
   and also posts it to SITE.formEndpoint when one is set. */
(function () {
  "use strict";
  const form = byId('qForm'), card = byId('qCard'), done = byId('qDone'), progress = byId('qProg');
  const steps = [...form.querySelectorAll('.q-step')], bars = [...progress.children], LAST = steps.length - 1;
  const btnBack = byId('qBack'), btnNext = byId('qNext'), btnSubmit = byId('qSubmit');
  let cur = 0;

  const COUNTRIES = ['United States','United Kingdom','United Arab Emirates','Saudi Arabia','Qatar','Oman','Kuwait','Germany','Netherlands','France','Italy','Spain','Belgium','Poland','Canada','Mexico','Brazil','Australia','New Zealand','Singapore','Malaysia','Indonesia','Thailand','Vietnam','Japan','South Korea','China','Bangladesh','Sri Lanka','Nepal','India','Kenya','South Africa','Nigeria','Egypt','Turkey'];
  byId('countries').innerHTML = COUNTRIES.map(c => `<option value="${c}">`).join('');
  form.elements.ready.min = new Date().toISOString().slice(0, 10);

  // review screen + message layout: [heading, step index, [[field, label], ...]]
  const GROUPS = [
    ['Product', 0, [['product','Product'],['size','Grade / specification'],['qty','Quantity'],['packaging','Packaging'],['repeat','Order type'],['mode','Shipping mode'],['dest','Deliver to'],['ready','Needed by'],['incoterm','Price basis']]],
    ['Extras', 1, [['services','Extras'],['notes','Notes']]],
    ['Contact',  2, [['name','Name'],['company','Company'],['email','Email'],['phone','Phone / WhatsApp'],['prefer','Reach me by']]]
  ];

  const keepCardInView = () => { if (card.getBoundingClientRect().top < 70) card.scrollIntoView({ block: 'start' }); };

  function go(n, focus) {
    cur = n;
    steps.forEach((s, i) => s.hidden = i !== n);
    bars.forEach((b, i) => b.classList.toggle('on', i <= n));
    btnBack.hidden = n === 0; btnNext.hidden = n === LAST; btnSubmit.hidden = n !== LAST;
    if (n === LAST) renderReview();
    if (focus) {
      keepCardInView();
      const f = steps[n].querySelector('input:not([type=radio]):not([type=checkbox]),select,textarea');
      if (f && n !== LAST) f.focus({ preventScroll: true });
    }
  }

  function stepValid(i) {
    for (const f of steps[i].querySelectorAll('input,select,textarea'))
      if (!f.checkValidity()) { f.reportValidity(); return false; }
    return true;
  }

  function collect() {
    const fd = new FormData(form), g = k => (fd.get(k) || '').toString().trim(), ready = g('ready');
    return {
      product: g('product'), packaging: g('packaging'), qty: `${g('qty')} ${g('unit')}`, size: g('size'), repeat: g('repeat'), mode: g('mode'),
      dest: [g('destPort'), g('destCountry')].filter(Boolean).join(', '),
      ready: ready ? new Date(ready + 'T00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '',
      incoterm: g('incoterm'), services: fd.getAll('services').join(', '), notes: g('notes'),
      name: g('name'), company: g('company'), email: g('email'), phone: g('phone'), prefer: g('prefer')
    };
  }

  function renderReview() {
    const d = collect();
    byId('qReview').innerHTML = GROUPS.map(([title, step, rows]) => `
      <section class="rv-group"><header><h4>${title}</h4><button type="button" class="link-btn" data-go="${step}">Edit</button></header>
        <dl>${rows.map(([k, l]) => `<dt>${l}</dt><dd>${d[k] ? esc(d[k]) : '—'}</dd>`).join('')}</dl></section>`).join('');
  }

  const summary = (d, ref) => [`Raisin quote request — ${ref}`, '', ...GROUPS.flatMap(([title, , rows]) => {
    const r = rows.filter(([k]) => d[k]);
    return r.length ? [title.toUpperCase(), ...r.map(([k, l]) => `${l}: ${d[k]}`), ''] : [];
  })].join('\n').trim();

  function makeRef() {
    const n = new Date(), p = v => String(v).padStart(2, '0');
    return `EXQ-${String(n.getFullYear()).slice(2)}${p(n.getMonth() + 1)}${p(n.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  }

  async function sendToEndpoint(ref, d) {
    if (!SITE.formEndpoint) return false;
    try {
      const r = await fetch(SITE.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ reference: ref, ...d, _subject: `Raisin quote request ${ref}`, _replyto: d.email })
      });
      return r.ok;
    } catch (_) { return false; }
  }

  function showDone(ref, d, body, sent) {
    form.hidden = true; progress.hidden = true; done.hidden = false;
    byId('qRef').textContent = 'Reference: ' + ref;
    byId('qDoneTitle').textContent = sent ? 'Request received' : 'Your request is ready';
    byId('qDoneMsg').textContent = sent
      ? `Thank you, ${d.name.split(' ')[0]}. We will reply within ${SITE.replyTime}. Need it faster? Send it on WhatsApp too.`
      : `One last step: send it to us on WhatsApp or by email, and we'll reply within ${SITE.replyTime}.`;
    byId('qWa').href = waUrl(body);
    byId('qMail').href = mailUrl(`Raisin quote request ${ref} — ${d.company}`, body);
    byId('qCopy').onclick = () => navigator.clipboard.writeText(body)
      .then(() => toast('Request details copied'), () => toast('Could not copy — please use WhatsApp or email'));
    keepCardInView();
    done.focus({ preventScroll: true });
  }

  function reset() { form.reset(); form.hidden = false; progress.hidden = false; done.hidden = true; go(0); }

  btnNext.addEventListener('click', () => { if (stepValid(cur)) go(cur + 1, true); });
  btnBack.addEventListener('click', () => go(cur - 1, true));
  byId('qReview').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go, true); });
  byId('qNew').addEventListener('click', () => { reset(); go(0, true); });

  // quote.html?product=golden|green|black|malayar (links on the product pages) preselects the product
  const prod = new URLSearchParams(location.search).get('product');
  const preset = [...form.querySelectorAll('[data-product]')].find(i => i.dataset.product === prod);
  if (preset) preset.checked = preset.defaultChecked = true;

  // quote.html?sample=1 ("Request a Sample" on the product pages) ticks "Sample first"
  if (new URLSearchParams(location.search).get('sample') === '1') {
    const s = form.querySelector('input[name="services"][value="Sample first"]');
    if (s) s.checked = s.defaultChecked = true;
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (cur < LAST) { if (stepValid(cur)) go(cur + 1, true); return; }   // Enter key moves to the next step
    for (let i = 0; i < LAST; i++) if (steps[i].querySelector(':invalid')) { go(i, true); stepValid(i); return; }
    const d = collect(), ref = makeRef(), body = summary(d, ref);
    btnSubmit.disabled = true; btnSubmit.textContent = 'Sending…';
    const sent = await sendToEndpoint(ref, d);
    btnSubmit.disabled = false; btnSubmit.textContent = 'Submit request';
    showDone(ref, d, body, sent);
  });
})();
