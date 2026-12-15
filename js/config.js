/* =====================================================================================
   SITE SETTINGS: replace these placeholders with your real business details.
   This is the only file you need to edit to change contact details.
   ===================================================================================== */
"use strict";
const SITE = {
  brand: 'Ocean Empire',
  whatsapp: '910000000000',            // full international number, digits only (no +, spaces or dashes)
  phone: '+91 00000 00000',
  email: 'quotes@example.com',
  address: 'Your office address, City, Country',
  hours: 'Mon–Sat, 9:00–19:00',
  replyTime: 'one business day',
  // Facts shown on the pages: ['Label', 'Value', 'optional note']. Leave the value '' until it is confirmed:
  // the page then shows "To be confirmed". Delete a whole line to remove that row.
  about: [                             // About Us page
    ['Founded', ''],
    ['Based in', ''],
    ['Growing region', ''],
    ['Countries supplied', '']
  ],
  specs: [                             // Banana Leaves page
    ['Variety', ''],
    ['Whole leaf length', ''],
    ['Cut sizes', ''],
    ['Leaves per bundle', ''],
    ['Carton weight', ''],
    ['Shelf life', ''],
    ['Minimum order', '']
  ],
  certificates: [                      // Certifications page: keep only the ones actually held
    ['Import Export Code (IEC)', '', 'Issued by DGFT, the Indian foreign trade directorate.'],
    ['APEDA registration', '', 'Registration with the Indian agricultural export authority.'],
    ['FSSAI licence', '', 'Issued by the Indian food safety authority.'],
    ['GST registration', '', 'Indian tax registration.']
  ],
  formEndpoint: ''                     // optional: a form-backend URL (e.g. https://formspree.io/f/xxxx).
                                       // When set, quote requests are also delivered there automatically.
};
