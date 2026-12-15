/* Contact: "Quick question?" form. Opens WhatsApp or the visitor's email app with the message filled in. */
(function () {
  "use strict";
  byId('cForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    for (const el of form.querySelectorAll('input,textarea'))
      if (!el.checkValidity()) { el.reportValidity(); return; }
    const fd = new FormData(form), name = fd.get('name').trim();
    const body = `Hi ${SITE.brand},\n\n${fd.get('msg').trim()}\n\n— ${name} (${fd.get('reply').trim()})`;
    if (e.submitter && e.submitter.value === 'mail') location.href = mailUrl('Website enquiry from ' + name, body);
    else window.open(waUrl(body), '_blank', 'noopener');
    toast('Opening your message — just press send');
    form.reset();
  });
})();
