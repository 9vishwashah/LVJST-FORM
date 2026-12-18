// Shared layout, icons and helpers for the LVJST static site generator.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const sizes = JSON.parse(readFileSync(join(here, 'img-sizes.json'), 'utf8'));

export const SITE = {
  url: 'https://lvjst.org',
  name: 'Labdhi Vikram Janseva Trust',
  short: 'LVJST',
  tagline: 'Prosperity through Culture',
  email: 'info@labdhivikram.org',
  phones: [
    { name: 'Jainish Shah', tel: '+919510432680', show: '+91 95104 32680' },
    { name: 'Abhishek Madhani', tel: '+919930030230', show: '+91 99300 30230' },
    { name: 'Tejas Shah', tel: '+919824112292', show: '+91 98241 12292' },
  ],
  social: {
    instagram: 'https://www.instagram.com/lvjst_org/',
    youtube: 'https://www.youtube.com/@LVJST',
    linkedin: 'https://www.linkedin.com/company/labdhi-vikram-jan-seva-trust/',
  },
  rushabhayan: 'https://rushabhayan.org/',
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Responsive-safe image with intrinsic size to avoid layout shift.
export function img(src, alt, { cls = '', eager = false, sizesAttr = '' } = {}) {
  const wh = sizes[src];
  const dims = wh ? ` width="${wh[0]}" height="${wh[1]}"` : '';
  return `<img src="${src}" alt="${esc(alt)}"${dims}${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${sizesAttr ? ` sizes="${sizesAttr}"` : ''}>`;
}

// Lucide-style stroke icons (MIT), inlined so there is no icon font request.
const P = {
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowUR: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  hammer: '<path d="m15 12-8.4 8.4a2.1 2.1 0 1 1-3-3L12 9"/><path d="M17.6 15 22 10.6"/><path d="m20.9 11.7-1.3-1.3a2 2 0 0 1-.6-1.4V7.9l-2.3-2.3a5.5 5.5 0 0 0-3.9-1.6H9l.9.8A6.2 6.2 0 0 1 12 9.5V11l2 2h1.5a2 2 0 0 1 1.4.6l1.3 1.3"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  scroll: '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',
  landmark: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4z"/>',
  sparkle: '<path d="M12 3l1.9 5.8L20 10.7l-5.8 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9z"/>',
  sword: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  grad: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18"/><path d="M7 6h1v4"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7h2a5.6 5.6 0 0 0 5.6-5.6C22.2 6 17.6 2 12 2z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  map: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13h4M10 17h4"/>',
};
export const icon = (name, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;

// Jain heritage line motifs (original drawings): shikhara, lotus, kalash.
export const motif = {
  shikhara: '<svg class="block-motif" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M100 14v14"/><circle cx="100" cy="34" r="6"/><path d="M70 64c8-14 20-24 30-24s22 10 30 24"/><path d="M60 64h80l-8 22H68z"/><path d="M56 86c0 40 10 66 10 90h68c0-24 10-50 10-90"/><path d="M80 176v-40a20 20 0 0 1 40 0v40"/><path d="M40 176h120"/><path d="M76 100h48M72 118h56"/></svg>',
  lotus: '<svg class="block-motif" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M100 40c18 22 22 52 0 86-22-34-18-64 0-86z"/><path d="M100 126c-10-30-36-48-62-46 4 30 26 50 62 46z"/><path d="M100 126c10-30 36-48 62-46-4 30-26 50-62 46z"/><path d="M100 126c-26-6-50 0-70 18 26 14 50 10 70-18z"/><path d="M100 126c26-6 50 0 70 18-26 14-50 10-70-18z"/><path d="M50 160h100"/></svg>',
  kalash: '<svg class="block-motif" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M78 52c-10-12-6-26 4-30M122 52c10-12 6-26-4-30M100 46V20"/><path d="M76 56h48"/><path d="M82 56c-26 10-40 34-38 60 2 30 26 52 56 52s54-22 56-52c2-26-12-50-38-60"/><path d="M52 110h96"/><path d="M80 168l-6 14h52l-6-14"/><circle cx="100" cy="132" r="10"/></svg>',
};

const NAV = [
  { href: '/about/', label: 'About' },
  {
    label: 'Initiatives', href: '/initiatives/', menu: [
      { href: '/initiatives/tangible-heritage/', t: 'Tangible Heritage', d: 'Temple discovery, survey and restoration' },
      { href: '/initiatives/manuscripts/', t: 'Manuscripts & Research Corner', d: 'Shrutodhar: conserving written knowledge' },
      { href: '/initiatives/rushabhayan/', t: 'Rushabhayan', d: 'The flagship on Raja Rushabh’s knowledge' },
      { href: '/initiatives/intangible-heritage/', t: 'Intangible Heritage', d: 'Six vidyas, 72 and 64 arts, living traditions' },
      { href: '/initiatives/brahmi-script/', t: 'Brahmi Script', d: 'Rediscovering the roots of Indian scripts' },
    ],
  },
  { href: '/publications/', label: 'Research & Publications' },
  { href: '/events/', label: 'Events' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/contact/', label: 'Contact' },
];

function header(path) {
  const isCur = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  const desk = NAV.map((n) => {
    if (n.menu) {
      return `<li class="has-menu"><a class="nav-link" href="${n.href}"${isCur(n.href) ? ' aria-current="page"' : ''}>${n.label}${icon('chevron')}</a>
        <div class="menu">${n.menu.map((m) => `<a href="${m.href}"><strong>${m.t}</strong><span>${m.d}</span></a>`).join('')}</div></li>`;
    }
    return `<li><a class="nav-link" href="${n.href}"${isCur(n.href) ? ' aria-current="page"' : ''}>${n.label}</a></li>`;
  }).join('');
  const mob = NAV.map((n) => `<li><a href="${n.href}">${n.label}</a>${n.menu ? `<div class="sub">${n.menu.map((m) => `<a href="${m.href}">${m.t}</a>`).join('')}</div>` : ''}</li>`).join('');
  return `
<a class="skip" href="#main">Skip to content</a>
<div class="announce" role="region" aria-label="Announcement"><div class="wrap">
  <span>Meet LVJST at the <strong>World Hindu Congress 2026</strong>, 18–20 December, Jio World Convention Centre, Mumbai.</span>
  <a href="/get-involved/">Stay connected</a>
</div></div>
<header class="site-header">
  <div class="wrap nav-bar">
    <a class="brand" href="/" aria-label="LVJST home">
      <img src="/assets/img/lvjst-logo.png" alt="" width="48" height="48">
      <span class="brand-name"><strong>LVJST</strong><span>Labdhi Vikram Janseva Trust</span></span>
    </a>
    <nav aria-label="Main"><ul class="nav-pill">${desk}</ul></nav>
    <div class="nav-cta">
      <a class="btn btn--gold btn--sm" href="/get-involved/">Partner with us</a>
      <button class="menu-toggle" type="button" data-open-nav aria-controls="mobile-nav" aria-expanded="false" aria-label="Open menu">${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mobile-nav" id="mobile-nav" aria-hidden="true">
  <div class="mobile-nav__top">
    <a class="brand" href="/"><img src="/assets/img/lvjst-logo.png" alt="" width="48" height="48"><span class="brand-name"><strong>LVJST</strong></span></a>
    <button class="menu-toggle" type="button" data-close-nav aria-label="Close menu">${icon('x')}</button>
  </div>
  <nav aria-label="Mobile"><ul><li><a href="/">Home</a></li>${mob}<li><a href="/get-involved/">Get Involved</a></li></ul></nav>
  <div class="btn-row"><a class="btn btn--ink" href="/get-involved/">Partner with us ${icon('arrow', 'arrow')}</a><a class="btn btn--line" href="/register">Member registration</a></div>
</div>`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        <img src="/assets/img/lvjst-logo.png" alt="LVJST logo" width="64" height="64" loading="lazy">
        <h2>Labdhi Vikram Janseva Trust</h2>
        <p>Protecting, documenting, reviving and sharing India’s tangible and intangible heritage, so that it becomes cultural capital for the generations to come.</p>
        <div class="socials">
          <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="LVJST on Instagram">${icon('instagram')}</a>
          <a href="${SITE.social.youtube}" target="_blank" rel="noopener" aria-label="LVJST on YouTube">${icon('youtube')}</a>
          <a href="${SITE.social.linkedin}" target="_blank" rel="noopener" aria-label="LVJST on LinkedIn">${icon('linkedin')}</a>
        </div>
      </div>
      <div>
        <h3>Explore</h3>
        <ul><li><a href="/about/">About LVJST</a></li><li><a href="/publications/">Research &amp; Publications</a></li><li><a href="/events/">Events &amp; Activities</a></li><li><a href="/gallery/">Gallery</a></li><li><a href="/get-involved/">Get Involved</a></li><li><a href="/contact/">Contact</a></li></ul>
      </div>
      <div>
        <h3>Initiatives</h3>
        <ul><li><a href="/initiatives/tangible-heritage/">Tangible Heritage</a></li><li><a href="/initiatives/manuscripts/">Manuscripts</a></li><li><a href="/initiatives/rushabhayan/">Rushabhayan</a></li><li><a href="/initiatives/intangible-heritage/">Intangible Heritage</a></li><li><a href="/initiatives/brahmi-script/">Brahmi Script</a></li></ul>
      </div>
      <div>
        <h3>Contact</h3>
        <ul>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          ${SITE.phones.map((p) => `<li><a href="tel:${p.tel}">${p.name} · ${p.show}</a></li>`).join('')}
          <li><a href="/register">Member registration</a></li>
          <li><a href="/pre-survey/">Heritage site pre-survey</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-word" aria-hidden="true">Prosperity through Culture</div>
    <div class="footer-bottom">
      <span>© <span data-year>2026</span> Labdhi Vikram Janseva Trust (LVJST). All rights reserved.</span>
      <span><a href="/privacy/">Privacy Policy</a> · <a href="/terms/">Terms &amp; Conditions</a></span>
    </div>
  </div>
</footer>
<dialog class="lightbox" id="lightbox" aria-label="Photo viewer"><button class="close" type="button" aria-label="Close photo">${icon('x')}</button><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt=""><p></p></dialog>`;
}

const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: SITE.name,
  alternateName: ['LVJST', 'Labdhi Vikram Jan Seva Trust'],
  url: SITE.url + '/',
  logo: SITE.url + '/assets/img/lvjst-logo.png',
  email: SITE.email,
  slogan: SITE.tagline,
  description: 'A registered public trust working for the protection, conservation, documentation, revival and promotion of India’s tangible and intangible heritage.',
  sameAs: Object.values(SITE.social),
  contactPoint: SITE.phones.map((p) => ({ '@type': 'ContactPoint', telephone: p.tel, contactType: 'general enquiries', name: p.name })),
};

export function crumbs(items) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: SITE.url + c[1] })),
  };
  const html = `<nav aria-label="Breadcrumb"><ol class="crumbs">${items.map((c, i) => (i === items.length - 1 ? `<li aria-current="page">${c[0]}</li>` : `<li><a href="${c[1]}">${c[0]}</a></li>`)).join('')}</ol></nav>`;
  return { html, ld };
}

export function layout({ path, title, description, body, image = '/assets/img/brochure/temple-survey.jpg', ld = [], noindex = false }) {
  const full = path === '/' ? `${title}` : `${title} | LVJST`;
  const canonical = SITE.url + path;
  const lds = [ORG_LD, ...ld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en-IN" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#f2eee7">
<meta property="og:type" content="website">
<meta property="og:site_name" content="LVJST — Labdhi Vikram Janseva Trust">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${image}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/lvjst-logo.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/lvjst-logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,600..800&family=Geist:wght@400;500;600&family=Noto+Sans+Brahmi&family=Noto+Sans+Devanagari:wght@500;700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=1">
${lds}
</head>
<body>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/site.js?v=1" defer></script>
</body>
</html>
`;
}
