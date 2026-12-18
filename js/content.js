/* Copy and icons for the hero animation. ICONS is also used for the small icons on the page (svg[data-i]). */
"use strict";
const ICONS={
 air:'<path d="M2 13h7l4-9h2l-2 9h5l2-3h2l-1 4 1 4h-2l-2-3h-5l2 9h-2l-4-9H2z"/>',
 sea:'<path d="M2 15h20l-3 5H5zM5 15v-5h14v5M8 10V6h4v4M14 10V7h3v3"/>',
 cus:'<path d="M4 6h16M12 3v3M6 6l-3 7h6zM18 6l-3 7h6zM3 13a3 3 0 006 0M15 13a3 3 0 006 0M8 21h8M12 6v15"/>',
 whs:'<path d="M2 10l10-6 10 6v11H2zM6 21v-8h12v8M6 16h12"/>',
 prj:'<path d="M3 4h18M12 4v4M5 8h14v6H5zM3 18h18v3H3zM8 14v4M16 14v4"/>',
 dom:'<circle cx="12" cy="12" r="8"/><path d="M8 12l3 3 5-6M18 18l3 3"/>',
 pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/><path d="M8 22h8"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18M5 7h14M5 17h14"/>',
 head:'<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13" width="4" height="7" rx="1"/><rect x="17" y="13" width="4" height="7" rx="1"/><path d="M19 20c0 1.5-2 2-5 2"/>',
 usr:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18c1.5-2.5 3.5-3.5 5.5-3.5s4 1 5.5 3.5"/>',
 eye:'<rect x="3" y="4" width="7" height="7"/><rect x="14" y="4" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 17.5h7M17.5 14v7"/>',
 chk:'<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-6.5"/>',
 usd:'<path d="M12 2v20M17 6.5C17 4.8 14.8 4 12 4S7 5 7 7.5 9.5 10.5 12 11s5 1.5 5 4-2.2 4-5 4-5-1-5-3"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>',
 chat:'<path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 doc:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',
 route:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3.5 3.5 0 000-7H9a3.5 3.5 0 010-7h6.5"/>'
};
const CARDS=[
 ['dom','Golden<br>Raisins','Golden-coloured dried grapes with a naturally sweet taste, for dry fruit distribution, bakery and confectionery.'],
 ['chk','Green<br>Raisins','Green to light-green raisins in different shapes and sizes, for wholesalers and retail markets.'],
 ['eye','Black<br>Raisins','Dark-coloured raisins with a rich, sweet flavour, for snacks, bakery and food processing.'],
 ['prj','Malayar<br>Raisins','Commercial raisin varieties for bulk trading, bakery, confectionery and food applications.'],
 ['whs','Bulk<br>Packaging','5, 10 and 12.5 kg bulk cartons with food-grade inner liners, customised carton markings and buyer-specific labelling.'],
 ['sea','Sea & Air<br>Freight','Sea freight, air freight, LCL and FCL shipments, arranged with our logistics partners.']
];
const RELS=[
 ['dom','Checked<br>before<br>shipment','Size and grade verification, moisture analysis and pre-shipment inspection.'],
 ['route','Updates<br>at each<br>step','Communication throughout the commercial transaction, from quotation to shipment.'],
 ['head','One<br>person<br>to call','Speak to the people handling your order on WhatsApp, by phone or by email.']
];
const FEATS=[
 [-1,0,'usr','Transparent<br>communication','Clear quotations, accurate product information and responsible commercial commitments.'],
 [1,0,'dom','Graded to<br>your spec','Classification according to buyer-approved requirements.'],
 [-1,344,'doc','Export<br>coordination','Documentation assistance and shipment coordination for your destination.'],
 [1,344,'usd','FOB, CFR<br>or CIF','Commercial quotations can be discussed under applicable Incoterms, including FOB, CFR and CIF.'],
 [0,678,'chk','Samples and<br>trial orders','Samples, commercial trial orders and long-term bulk supply.']
];
