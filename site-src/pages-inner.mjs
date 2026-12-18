import { img, icon, motif, crumbs, SITE } from './lib.mjs';
import { PHOTOS, CATS } from './gallery.mjs';

const pins = (list) => list.map((p) => `
  <figure class="pin reveal" data-cat="${p.cat}">${img(p.src, p.alt)}<figcaption>${p.cap}</figcaption><button class="zoom" type="button" aria-label="Open photo: ${p.cap}"></button></figure>`).join('');

function hero({ trail, eyebrow, title, lead, image, alt, actions = '' }) {
  const c = crumbs(trail);
  return {
    ld: c.ld,
    html: `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <div class="page-hero-grid">
    <div>
      <span class="eyebrow">${eyebrow}</span>
      <h1 class="display h-page">${title}</h1>
      <p class="lead">${lead}</p>
      ${actions ? `<div class="btn-row" style="margin-top:28px">${actions}</div>` : ''}
    </div>
    ${image ? `<div class="page-hero-media">${img(image, alt, { eager: true })}</div>` : ''}
  </div>
</div></section>`,
  };
}

const page = (o) => {
  const h = hero(o.hero);
  return { path: o.path, title: o.title, description: o.description, image: o.hero.image || undefined, ld: [h.ld, ...(o.ld || [])], body: h.html + o.body, noindex: o.noindex };
};

const field = (id, label, { type = 'text', req = true, hint = '', opts = null, rows = 0, auto = '' } = {}) => {
  const r = req ? ' required' : '';
  let control;
  if (opts) control = `<select id="${id}" name="${id}"${r}><option value="">Choose…</option>${opts.map((o) => `<option>${o}</option>`).join('')}</select>`;
  else if (rows) control = `<textarea id="${id}" name="${id}" rows="${rows}"${r}></textarea>`;
  else control = `<input id="${id}" name="${id}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''}${r}>`;
  return `<div class="field"><label for="${id}">${label}${req ? '' : ' <span class="meta">(optional)</span>'}</label>${control}${hint ? `<p class="hint">${hint}</p>` : ''}<p class="err">Please fill in ${label.toLowerCase()}.</p></div>`;
};

const form = (name, inner, submit) => `
<form class="form" name="${name}" method="POST" data-netlify="true" netlify-honeypot="company_website" novalidate>
  <input type="hidden" name="form-name" value="${name}">
  <p class="hp"><label>Leave this empty <input name="company_website" tabindex="-1" autocomplete="off"></label></p>
  ${inner}
  <p class="meta">By sending this form you agree that LVJST may contact you about your enquiry. See our <a href="/privacy/">privacy policy</a>.</p>
  <div><button class="btn btn--ink" type="submit">${submit}</button></div>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;

/* ------------------------------------------------------------------ */

const about = page({
  path: '/about/',
  title: 'About LVJST — Vision, Mission and Guidance',
  description: 'Labdhi Vikram Janseva Trust (LVJST) is a registered public trust working for India’s tangible and intangible heritage. Read our vision, mission, values and guidance.',
  hero: {
    trail: [['Home', '/'], ['About LVJST', '/about/']],
    eyebrow: 'About LVJST', title: 'Heritage as the foundation of our future',
    lead: 'Labdhi Vikram Janseva Trust is a registered public trust that works, under the guidance of Pujya Gurudev, for the conservation and promotion of India’s tangible and intangible heritage.',
    image: '/assets/img/brochure/museum-visit.jpg', alt: 'LVJST youth team outside the Baroda Museum and Picture Gallery',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="grid grid-2">
    <div class="block block--tea reveal"><span class="chip chip--glass">Vision</span><p class="display h-card" style="margin:18px 0 0">To strengthen India’s social and cultural ecosystem through value-based initiatives, heritage preservation and environmentally responsible practices, aligned with national priorities and sustainable development goals.</p>${motif.lotus}</div>
    <div class="block block--gold reveal"><span class="chip" style="background:rgb(29 29 27 / .1)">Mission</span><p class="display h-card" style="margin:18px 0 0">To safeguard and revitalise India’s cultural and spiritual heritage through research, education and community engagement, fostering a value-driven society rooted in wisdom, inclusivity and continuity.</p>${motif.kalash}</div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap split">
  <div class="reveal">
    <span class="eyebrow">Our philosophy</span>
    <h2 class="display h-sec" style="margin-bottom:20px">Prosperity through Culture</h2>
    <div class="prose">
      <p>India’s civilisation is unique. The monuments of Egypt, Greece and Rome survived, but their living traditions did not. Indian culture is still alive today in our homes, festivals and sanskars.</p>
      <p>That heritage takes two forms. <strong>Tangible</strong> heritage is temples, monuments and manuscripts. <strong>Intangible</strong> heritage is knowledge, arts, scripts and life values. LVJST works on both, so that our heritage becomes cultural capital for the coming generations rather than only a memory of the past.</p>
      <p>Our approach has three movements: <strong>preserve</strong> what survives, <strong>revive</strong> what has been forgotten, and <strong>transmit</strong> it to the next generation and to the world.</p>
    </div>
  </div>
  <div class="grid grid-3 reveal">
    <div class="block block--maroon" style="padding:24px"><div class="display" style="font-size:30px">Preserve</div><p class="muted-on" style="margin:8px 0 0;font-size:15px">Temples, monuments and manuscripts</p></div>
    <div class="block block--terracotta" style="padding:24px"><div class="display" style="font-size:30px">Revive</div><p class="muted-on" style="margin:8px 0 0;font-size:15px">Knowledge, arts and cultural wisdom</p></div>
    <div class="block block--tea" style="padding:24px"><div class="display" style="font-size:30px">Transmit</div><p class="muted-on" style="margin:8px 0 0;font-size:15px">To future generations and the world</p></div>
  </div>
</div></section>

<section class="section block--sand" style="border-radius:clamp(28px,4vw,48px);margin:0 clamp(8px,1.4vw,20px)"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">Guidance</span><h2 class="display h-sec">Visionaries</h2></div><p class="lead" style="max-width:46ch">LVJST’s work is inspired and guided by revered Jain acharyas.</p></div>
  <div class="grid grid-2">
    <div class="block block--surface reveal" style="display:grid;grid-template-columns:140px 1fr;gap:22px;align-items:center">
      <div class="rounded-img" style="border-radius:22px">${img('/assets/img/brochure/gurudev.jpg', 'Param Pujya Gachhadipati Acharya Bhagwant Yashovarma Surishwarji Maharaj')}</div>
      <div><p class="meta" style="margin:0 0 6px">Param Pujya Gachhadipati Acharya Bhagwant</p><h3 class="display h-card">Yashovarma Surishwarji Maharaj</h3></div>
    </div>
    <div class="block block--surface reveal" style="display:flex;flex-direction:column;justify-content:center">
      <p class="meta" style="margin:0 0 6px">Param Pujya Acharya Bhagwant</p><h3 class="display h-card">Bhagyayash Surishwarji Maharaj</h3>
    </div>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">What guides our work</span><h2 class="display h-sec">Core ethical values</h2></div></div>
  <div class="grid grid-4">
    ${[
    ['landmark', 'Heritage conservation responsibility', 'Protecting, restoring and documenting India’s cultural, spiritual and historical heritage in line with national heritage policies.'],
    ['users', 'Community-centric service', 'Programmes that meet social needs through selfless service, compassion and active community participation.'],
    ['handshake', 'Inclusivity and social harmony', 'Respecting cultural diversity, encouraging interfaith dialogue and creating space for equal participation.'],
    ['check', 'Outcome-oriented excellence', 'Measurable outcomes, quality standards and long-term social and cultural impact.'],
    ['book', 'Knowledge and capacity building', 'Helping people understand, study and apply India’s cultural knowledge through education, research and practice.'],
    ['sprout', 'Sustainable development', 'Integrating heritage preservation with sustainability, innovation and national development goals.'],
    ['grad', 'Youth and cultural leadership', 'Engaging and empowering youth through value-based education and leadership development.'],
    ['file', 'Transparency and good governance', 'Clear financial practice and accountability in planning, execution and reporting.'],
  ].map(([i, t, d], n) => `<div class="block ${['block--surface', 'block--sand'][n % 2]} feature reveal" style="padding:24px"><span class="icon-tile" style="background:var(--gold-soft);color:var(--maroon)">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">Key initiatives</span><h2 class="display h-sec">How LVJST works</h2></div></div>
  <div class="grid grid-3">
    <a class="block block--maroon card-link reveal" href="/initiatives/tangible-heritage/"><span class="chip chip--glass">01</span><h3 class="display h-card" style="margin:16px 0 8px">Protection of Ancient Cultural Heritage</h3><p class="muted-on">Exploration, survey, documentation and Jirnodhar of heritage sites.</p><span class="arrow-badge" style="margin-top:auto">${icon('arrowUR')}</span></a>
    <a class="block block--tea card-link reveal" href="/initiatives/manuscripts/"><span class="chip chip--glass">02</span><h3 class="display h-card" style="margin:16px 0 8px">Shrutodhar</h3><p class="muted-on">Conserving, digitising and sharing manuscript knowledge.</p><span class="arrow-badge" style="margin-top:auto">${icon('arrowUR')}</span></a>
    <a class="block block--gold card-link reveal" href="/initiatives/intangible-heritage/"><span class="chip" style="background:rgb(29 29 27 / .1)">03</span><h3 class="display h-card" style="margin:16px 0 8px">Preservation of Indian History &amp; Glory</h3><p>Rushabhayan, shibirs, publications and awareness campaigns.</p><span class="arrow-badge" style="margin-top:auto">${icon('arrowUR')}</span></a>
  </div>
  <div class="block block--surface reveal" style="margin-top:16px">
    <div class="split">
      <div><span class="eyebrow">Seva</span><h3 class="display h-card" style="margin-bottom:10px">Service alongside heritage</h3><p class="muted" style="margin:0">LVJST also carries out Jeevdaya (compassion for all living beings), Vaiyavacha (care for saints on their travels, including the Shraman Seva Group of 600+ trained volunteers) and social contribution through medical camps, Shankheshwar Hospital and free food service.</p></div>
      <div class="rounded-img">${img('/assets/img/brochure/vihar-seva.jpg', 'Shraman Seva volunteers walking with saints on the highway')}</div>
    </div>
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const tangible = page({
  path: '/initiatives/tangible-heritage/',
  title: 'Tangible Heritage — Temple Discovery, Survey and Restoration',
  description: 'How LVJST discovers, surveys (50+ questions), digitises and restores India’s heritage temples. 1000+ sites surveyed, case studies from Tajpuri and Vapi, and a target of 27,000+ temples.',
  hero: {
    trail: [['Home', '/'], ['Initiatives', '/initiatives/'], ['Tangible Heritage', '/initiatives/tangible-heritage/']],
    eyebrow: 'Protection of Ancient Cultural Heritage', title: 'Reviving India’s sacred and civilisational legacy',
    lead: 'LVJST revives and preserves culturally and spiritually significant heritage sites and protects them for future generations, from the first discovery to digital archive and restoration.',
    image: '/assets/img/brochure/temple-survey.jpg', alt: 'LVJST survey team at an ancient stone temple',
    actions: `<a class="btn btn--ink" href="#share-a-site">Share a heritage site ${icon('arrow', 'arrow')}</a><a class="btn btn--line" href="/pre-survey/">Pre-survey form</a>`,
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="stats">
    <div class="stat block--maroon reveal"><div class="v num">1000+</div><p>temples and heritage sites surveyed</p></div>
    <div class="stat block--gold reveal"><div class="v num">27,000+</div><p>temple survey target, commemorating the 500th Salgiri of Rushabhdev Dada at Shatrunjay Tirth</p></div>
    <div class="stat block--sand reveal"><div class="v num">50+</div><p>questions answered for every site</p></div>
    <div class="stat block--tea reveal"><div class="v num">500–700</div><p>year-old temples restored in Mewar, Rajasthan</p></div>
  </div>
  <p class="meta reveal" style="margin-top:14px">The “LVJST Temple Survey” model can also be applied to other heritage surveys.</p>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">Methodology</span><h2 class="display h-sec">Four steps for every site</h2></div></div>
  <ol class="steps" style="list-style:none;padding:0;margin:0">
    <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/idol-cleaning.jpg', 'Uncovering a sculpture at a neglected site')}</div><div class="step-body"><span class="step-num">01 · ${'Discovery'.toUpperCase()}</span><h3>Discovery</h3><p>Finding monuments that became dilapidated or were forgotten in history, often through tips from local communities.</p></div></li>
    <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/survey-phone.jpg', 'Photographing an inscription during a survey')}</div><div class="step-body"><span class="step-num">02 · SURVEY</span><h3>Survey</h3><p>A survey of more than 50 questions at every site, covering structure, idols, inscriptions, condition and history.</p></div></li>
    <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/manuscript-digitisation.jpg', 'Digitisation workstation')}</div><div class="step-body"><span class="step-num">03 · DIGITISATION</span><h3>Digitisation</h3><p>Photographs, maps and complete data are preserved in a digital archive for long-term access.</p></div></li>
    <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/tajpuri-after.jpg', 'Restored temple at Tajpuri')}</div><div class="step-body"><span class="step-num">04 · RESTORATION</span><h3>Restoration</h3><p>Conservation with experts and Jirnodhar of ancient temples, with community participation.</p></div></li>
  </ol>
</div></section>

<section class="section block--sand" style="border-radius:clamp(28px,4vw,48px);margin:0 clamp(8px,1.4vw,20px)"><div class="wrap">
  <div class="split">
    <div class="reveal">
      <span class="eyebrow">Case study · Tajpuri, Gujarat</span>
      <h2 class="display h-sec" style="margin-bottom:18px">A lost temple, reclaimed</h2>
      <ul class="ticks">
        <li>${icon('check')}<span>At Tajpuri, LVJST discovered an ancient Jain temple that had fallen into neglect. It had been recorded in a survey some 70 years earlier and then lost, its sacred idols hidden in jungle growth.</span></li>
        <li>${icon('check')}<span>With sensitivity and mutual respect, the premises were reclaimed and the temple was restored through Jirnodhar, with the idols reinstated with proper rituals.</span></li>
        <li>${icon('check')}<span>Nearly 50 Jain families originally from the village were traced and reconnected with their ancestral heritage.</span></li>
      </ul>
    </div>
    <div class="reveal">
      <div class="ba" aria-label="Before and after restoration at Tajpuri">
        ${img('/assets/img/brochure/tajpuri-before.jpg', 'Tajpuri temple before restoration, overgrown and neglected')}
        <img class="ba-after" src="/assets/img/brochure/tajpuri-after.jpg" alt="Tajpuri temple after restoration, whitewashed and restored" loading="lazy" decoding="async">
        <span class="ba-line"></span><span class="lbl lbl--b">Before</span><span class="lbl lbl--a">After</span>
        <input type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">
      </div>
      <p class="meta" style="margin-top:10px">Drag the handle to compare.</p>
    </div>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="grid grid-2">
    <div class="block block--surface reveal">
      <span class="eyebrow">Case study · Vapi</span>
      <h3 class="display h-card" style="margin-bottom:12px">Heritage identity correction</h3>
      <p class="muted">Shri Labdhisuri Gyan Mandir in Vapi had been incorrectly recorded in public records, which cost it its cultural recognition. Through research, documentation and official correction, its authentic heritage status was restored, a reminder of how much accuracy and public awareness matter in preservation.</p>
      <div class="rounded-img" style="margin-top:18px;max-width:320px">${img('/assets/img/brochure/vapi-gyan-mandir.jpg', 'Shri Labdhisuri Gyan Mandir, Vapi')}</div>
    </div>
    <div class="block block--maroon reveal">
      <span class="eyebrow" style="color:var(--gold)">Exploration &amp; excavation</span>
      <h3 class="display h-card" style="margin-bottom:12px">Where we have worked</h3>
      <p class="muted-on">LVJST has identified and explored many historically significant Jain heritage sites, where hidden structures and artefacts have been documented.</p>
      <ul class="tl-facts"><li>Rajasthan (Kumbhalgarh)</li><li>Gujarat (Vadali, Idar)</li><li>Maharashtra</li><li>Agra</li><li>Southern India</li></ul>
      <p class="muted-on" style="margin-top:18px">Survey sites span Gujarat, Rajasthan, Madhya Pradesh, Uttar Pradesh, Uttarakhand, Maharashtra and Odisha, and abroad including Nepal, Pakistan, Afghanistan and Sri Lanka.</p>
      ${motif.shikhara}
    </div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap split split--top">
  <div class="reveal">
    <span class="eyebrow">Establishment &amp; development</span>
    <h2 class="display h-sec" style="margin-bottom:18px">Documentation that lasts</h2>
    <ul class="ticks">
      <li>${icon('check')}<span>Excavation and documentation of ancient heritage sites</span></li>
      <li>${icon('check')}<span>Architectural documentation through <strong>Pura Vartamanam</strong> with SAL and Narmad University, at Vadali, Sabli, Derol, Kumbhalgarh and many more places</span></li>
      <li>${icon('check')}<span>Rectification and preservation of ancient tirthas</span></li>
      <li>${icon('check')}<span>Demographic compilation: mapping communities connected to heritage sites</span></li>
      <li>${icon('check')}<span>Inscription-based research with Sathey College, aligned with the archaeology and epigraphy work of the Archaeological Survey of India</span></li>
      <li>${icon('check')}<span>Exploratory studies of ancient caves and historic forts</span></li>
      <li>${icon('check')}<span>Digital archiving for long-term preservation and access</span></li>
    </ul>
  </div>
  <div class="masonry" style="columns:2 200px">${pins(PHOTOS.filter((p) => /surveys|sites/.test(p.cat)).slice(0, 8))}</div>
</div></section>

<section class="section" id="share-a-site" style="padding-top:0"><div class="wrap">
  <div class="cta-band block--surface reveal" style="align-items:start">
    <div>
      <span class="eyebrow">Heritage information</span>
      <h2 class="display h-sec">Know a forgotten temple, stepwell or manuscript collection?</h2>
      <p class="lead">Tell us where it is. Our team will review it for a survey. For a detailed site record, you can also use the <a href="/pre-survey/">pre-survey form</a>.</p>
    </div>
    ${form('heritage-site', `
      <div class="form-row">${field('name', 'Your name', { auto: 'name' })}${field('phone', 'Phone / WhatsApp', { type: 'tel', auto: 'tel' })}</div>
      ${field('email', 'Email', { type: 'email', req: false, auto: 'email' })}
      <div class="form-row">${field('site_type', 'Type of heritage', { opts: ['Temple', 'Stepwell', 'Monument / fort / cave', 'Inscription', 'Manuscript collection', 'Other'] })}${field('location', 'Village / town and district')}</div>
      ${field('details', 'What do you know about it?', { rows: 4, hint: 'Condition, approximate age, idols or inscriptions, a map link if you have one.' })}`, 'Send site details')}
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const manuscripts = page({
  path: '/initiatives/manuscripts/',
  title: 'Manuscripts & Research Corner — Shrutodhar',
  description: 'Shrutodhar is LVJST’s manuscript initiative: 10,00,000+ pages digitised, 1,111 rare manuscripts dedicated with the Research Corner portal, conservation, e-libraries and scholarship.',
  hero: {
    trail: [['Home', '/'], ['Initiatives', '/initiatives/'], ['Manuscripts', '/initiatives/manuscripts/']],
    eyebrow: 'Shrutodhar', title: 'Preserving the written treasures of India',
    lead: 'Manuscripts are a treasure trove of our knowledge. Shrutodhar preserves, revives and shares the wisdom held in India’s historical manuscripts, illuminating ancient knowledge for the modern world.',
    image: '/assets/img/brochure/manuscript-exhibition.jpg', alt: 'Manuscripts on display at an LVJST exhibition',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="stats">
    <div class="stat block--tea reveal"><div class="v num">10 lakh+</div><p>manuscript pages digitised</p></div>
    <div class="stat block--maroon reveal"><div class="v num">1,111</div><p>rare manuscripts dedicated, with the Research Corner digital portal</p></div>
    <div class="stat block--gold reveal"><div class="v num">1,100+</div><p>granths released at Rushabhayan 2.0, including rare handwritten manuscripts</p></div>
    <div class="stat block--sand reveal"><div class="v num">12+</div><p>rural schools supported through educational uplift</p></div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="grid grid-3">
    <div class="block block--surface feature reveal"><span class="icon-tile" style="background:var(--tea-soft);color:var(--tea)">${icon('scroll')}</span><h3>Conservation of manuscripts</h3>
      <ul class="ticks" style="margin-top:14px"><li>${icon('check')}<span>Digitisation of 10,00,000+ manuscript pages</span></li><li>${icon('check')}<span>Scientific and chemical conservation of deteriorated manuscripts</span></li><li>${icon('check')}<span>Structured online manuscript databases</span></li><li>${icon('check')}<span>e-libraries for wider access</span></li><li>${icon('check')}<span>Sustainable Green Libraries</span></li></ul></div>
    <div class="block block--surface feature reveal"><span class="icon-tile" style="background:var(--gold-soft);color:var(--maroon)">${icon('users')}</span><h3>Knowledge outreach</h3>
      <ul class="ticks" style="margin-top:14px"><li>${icon('check')}<span>Manuscript and rare-book exhibitions</span></li><li>${icon('check')}<span>Support to Pandit scholars</span></li><li>${icon('check')}<span>Academic collaborations and Jain Chairs at universities</span></li><li>${icon('check')}<span>National and international book festivals</span></li><li>${icon('check')}<span>Rare shrut made available to pandits and scholars through <strong>Labdhi Swadhyay</strong></span></li></ul></div>
    <div class="block block--surface feature reveal"><span class="icon-tile" style="background:var(--sand);color:var(--terracotta)">${icon('globe')}</span><h3>Wisdom made digital</h3>
      <ul class="ticks" style="margin-top:14px"><li>${icon('check')}<span>Seminars at reputed institutions, including Nalanda University</span></li><li>${icon('check')}<span>Online Jainayan courses</span></li><li>${icon('check')}<span>Devanagari and Pandulipi (manuscript) learning programmes</span></li><li>${icon('check')}<span>Research publications and the Vikram Krupa magazine</span></li><li>${icon('check')}<span>Podcasts and a digital knowledge series</span></li></ul></div>
  </div>
</div></section>

<section class="section block--tea" style="border-radius:clamp(28px,4vw,48px);margin:0 clamp(8px,1.4vw,20px)"><div class="wrap split">
  <div class="reveal">
    <span class="eyebrow" style="color:var(--gold)">Research Corner</span>
    <h2 class="display h-sec" style="margin-bottom:18px">Knowledge that scholars can reach</h2>
    <p class="lead" style="color:rgb(244 238 228 / .85)">Together with 1,111 rare manuscripts, LVJST has dedicated the Research Corner digital portal so that documented manuscript knowledge is accessible to researchers. Scholars interested in access or collaboration can write to us.</p>
    <p style="color:rgb(244 238 228 / .78)">The Government of India’s Gyan Bharatam Mission is a major national campaign to survey and digitise manuscripts. Shrutodhar is society’s contribution towards the same resolve. Gyan Bharatam is a government initiative, not an LVJST programme.</p>
    <div class="btn-row" style="margin-top:24px"><a class="btn btn--light" href="/contact/?topic=research">Ask about research access ${icon('arrow', 'arrow')}</a></div>
  </div>
  <div class="rounded-img reveal">${img('/assets/img/brochure/manuscript-digitisation.jpg', 'Manuscript digitisation workstation')}</div>
  ${motif.kalash}
</div></section>

<section class="section"><div class="wrap">
  <div class="block block--sand reveal"><span class="eyebrow">Shrutodhar’s vision</span><p class="display h-card" style="margin:0;max-width:30ch">To preserve India’s intellectual heritage, inspire conscious learning, and make ancient wisdom accessible to present and future generations, globally and digitally.</p></div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const rushabhayan = page({
  path: '/initiatives/rushabhayan/',
  title: 'Rushabhayan — Reviving the Knowledge of Raja Rushabh',
  description: 'Rushabhayan is LVJST’s flagship on Raja Rushabh, the six vidyas and the 72 and 64 arts. Rushabhayan 1.0 Ahmedabad 2024, 2.0 Mumbai 2025 and 3.0 Vadodara 2026.',
  hero: {
    trail: [['Home', '/'], ['Initiatives', '/initiatives/'], ['Rushabhayan', '/initiatives/rushabhayan/']],
    eyebrow: 'Flagship initiative', title: 'Rushabhayan: rediscovering the wisdom of our civilisation',
    lead: 'Our tradition says Raja Rushabh taught human society how to live. Rushabhayan keeps that knowledge alive, bringing scholars, saints of many traditions, students, artists and institutions onto one platform.',
    image: '/assets/img/site/temple-banner.jpg', alt: 'Rushabhayan conference stage with students and scholars',
    actions: `<a class="btn btn--ink" href="${SITE.rushabhayan}" target="_blank" rel="noopener">Visit rushabhayan.org ${icon('arrowUR')}</a><a class="btn btn--line" href="#editions">The three editions</a>`,
  },
  body: `
<section class="section block--maroon" style="border-radius:clamp(28px,4vw,48px);margin:0 clamp(8px,1.4vw,20px);position:relative;overflow:hidden"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow" style="color:var(--gold)">The six vidyas</span><h2 class="display h-sec">What Raja Rushabh taught</h2><p class="lead" style="color:rgb(244 238 228 / .82)">Tradition holds that Raja Rushabh taught Asi, Masi, Krishi, Vidya, Vanijya and Shilpa, and 72 arts and 64 arts. He is described with respect in the Shrimad Bhagavat as well, and tradition says that after his son Bharat our country came to be called Bharat. This is the shared heritage of all of India.</p></div></div>
  <div class="vidyas reveal">
    ${[['असि', 'Asi', 'Arms & defence', 'sword'], ['मसि', 'Masi', 'Writing & accounting', 'pen'], ['कृषि', 'Krishi', 'Agriculture', 'sprout'], ['विद्या', 'Vidya', 'Learning & education', 'grad'], ['वाणिज्य', 'Vanijya', 'Trade & commerce', 'coins'], ['शिल्प', 'Shilpa', 'Crafts & creative skill', 'palette']].map(([d, n, m, i]) => `<div class="vidya">${icon(i)}<span class="deva" lang="sa">${d}</span><strong>${n}</strong><span>${m}</span></div>`).join('')}
  </div>
  <div class="grid grid-2 reveal" style="margin-top:16px">
    <div class="block" style="background:rgb(244 238 228 / .08)"><div class="display" style="font-size:64px;line-height:.9">72</div><p class="muted-on" style="margin:8px 0 0">arts (kalas): traditionally associated with vocational and practical skills</p></div>
    <div class="block" style="background:rgb(244 238 228 / .08)"><div class="display" style="font-size:64px;line-height:.9">64</div><p class="muted-on" style="margin:8px 0 0">arts: traditionally associated with the fine and performing arts</p></div>
  </div>
</div>${motif.lotus}</section>

<section class="section" id="editions"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">Editions</span><h2 class="display h-sec">Three editions, one journey</h2></div><p class="lead" style="max-width:44ch">Across its editions, Rushabhayan has drawn more than one lakh people and launched more than 1,000 books.</p></div>
  <div class="timeline">
    <article class="tl-item block--surface reveal" id="r1">
      <div><div class="tl-year num">2024</div><p class="meta" style="margin-top:10px">19 October 2024<br>Ahmedabad, Gujarat</p></div>
      <div>
        <h3>Rushabhayan 1.0 · Foundation of Indic Civilisation Discourse</h3>
        <p class="muted">A pioneering Indic civilisation seminar honouring Lord Rushabhdev as the earliest torchbearer of Indian culture and civilisational values. It was held with the Shri Shahibaug Girdharnagar Jain Sangh and supported by the Sangeet Natya Academy under the Sports, Youth &amp; Cultural Activities Department, Government of Gujarat. Scholars from different faith traditions explored Rushabhdev’s influence on social structures, governance and the ethical foundations of Indian civilisation.</p>
        <ul class="tl-facts"><li>1,000+ visitors</li><li>200+ scholars &amp; experts</li><li>50+ acharyas, sadhus &amp; sadhvis</li><li>90+ research papers in a research compendium</li></ul>
        <p style="margin-top:16px"><a href="https://rushabhayan.org/rushabhayan-1-ahmedabad-2024/" target="_blank" rel="noopener">Edition archive on rushabhayan.org ${icon('arrowUR')}</a></p>
      </div>
    </article>
    <article class="tl-item block--sand reveal" id="r2">
      <div><div class="tl-year num">2025</div><p class="meta" style="margin-top:10px">December 2025<br>Kora Kendra, Borivali, Mumbai</p></div>
      <div>
        <h3>Rushabhayan 2.0 · A three-day international conference</h3>
        <p class="muted">Spiritual practitioners, leading academicians and cultural scholars from India and abroad gathered to present the arts, skills and civilisational values imparted by Raja Rushabh. A landmark was the Lokarpan of more than 1,100 granths, including rare handwritten manuscripts, forming a long-term scholarly resource for universities, researchers and Indian Knowledge Systems. Supported by the Governments of Maharashtra and Gujarat, the cultural departments of the Government of India, and a network of universities, colleges and cultural organisations.</p>
        <ul class="tl-facts"><li>1,00,000+ visitors</li><li>500+ scholars &amp; experts</li><li>200+ acharyas, sadhus &amp; sadhvis</li><li>1,100+ granths released</li><li>10+ institutional MoUs</li></ul>
        <p style="margin-top:16px"><a href="https://rushabhayan.org/rushabhayan-2-mumbai-2025/" target="_blank" rel="noopener">Edition archive on rushabhayan.org ${icon('arrowUR')}</a></p>
      </div>
    </article>
    <article class="tl-item block--gold reveal" id="r3">
      <div><div class="tl-year num">2026</div><p style="margin-top:10px;font-size:13px">27–29 November 2026<br>Navlakhi Ground, Vadodara</p></div>
      <div>
        <h3>Rushabhayan 3.0 · A living heritage, a shared tomorrow</h3>
        <p>An international conference and experiential cultural convention. The programme included a Sarva Dharma Aikya Parishad, a shastrarth samvad on the foundation of world peace, Rushabh Kala Prastuti and Rushabh Sangeetayan, world-peace meditation, and a research symposium.</p>
        <ul class="tl-facts"><li>124 student models on the 72 &amp; 64 arts</li><li>About 50 saints from many traditions</li><li>Agreements with 6 institutions, incl. Nalanda University</li></ul>
        <p style="margin-top:16px"><a href="https://rushabhayan.org/rushabhayan-3-vadodara-2026/" target="_blank" rel="noopener">Edition page on rushabhayan.org ${icon('arrowUR')}</a></p>
      </div>
    </article>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">Gallery</span><h2 class="display h-sec">Moments from Rushabhayan</h2></div><a class="btn btn--line" href="https://www.instagram.com/rushabhayan/" target="_blank" rel="noopener">${icon('instagram')} @rushabhayan</a></div>
  <div class="masonry">${pins(PHOTOS.filter((p) => /rushabhayan/.test(p.cat)))}
    <div class="pin-note block--tea reveal"><h3>Research &amp; publications</h3><p>Each edition gathers scholarly papers into a research compendium (shodh-granth). Researchers can submit papers through the call for papers on rushabhayan.org.</p><p style="margin-top:14px"><a class="btn btn--light btn--sm" href="https://rushabhayan.org/call-for-papers/" target="_blank" rel="noopener">Call for papers</a></p></div>
    <div class="pin-note block--sand reveal"><h3>Next edition</h3><p>Announcements for the next Rushabhayan will appear on rushabhayan.org and our social channels. Register your interest and we will send you the details.</p><p style="margin-top:14px"><a class="btn btn--ink btn--sm" href="/get-involved/">Stay informed</a></p></div>
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const intangible = page({
  path: '/initiatives/intangible-heritage/',
  title: 'Intangible Heritage — Six Vidyas, 72 and 64 Arts, Living Traditions',
  description: 'LVJST revives India’s intangible heritage: Raja Rushabh’s six vidyas, the 72 and 64 arts, traditional crafts, scripts, value-based education and global cultural outreach.',
  hero: {
    trail: [['Home', '/'], ['Initiatives', '/initiatives/'], ['Intangible Heritage', '/initiatives/intangible-heritage/']],
    eyebrow: 'Preservation of Indian History & Glory', title: 'Reviving values, traditions and knowledge systems',
    lead: 'Intangible heritage lives in knowledge, arts, scripts and values. LVJST revives and promotes it through Rushabhayan, shibirs, publications, workshops and awareness campaigns.',
    image: '/assets/img/brochure/shibir-1.jpg', alt: 'Youth gathered at an LVJST shibir',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="grid grid-3">
    <a class="block block--maroon card-link reveal span-2" href="/initiatives/rushabhayan/"><span class="chip chip--glass">Flagship</span><h2 class="display h-sec" style="margin:16px 0 10px">Raja Rushabh and the six vidyas</h2><p class="muted-on" style="max-width:52ch">Asi, Masi, Krishi, Vidya, Vanijya and Shilpa, and the 72 and 64 arts, revived through Rushabhayan with students, artists, researchers and young entrepreneurs.</p><span class="arrow-badge" style="margin-top:auto">${icon('arrowUR')}</span>${motif.lotus}</a>
    <a class="block block--gold card-link reveal" href="/initiatives/brahmi-script/"><span class="chip" style="background:rgb(29 29 27 / .1)">Scripts</span><h3 class="display h-card" style="margin:16px 0 10px">Brahmi script</h3><p class="brahmi" style="font-size:36px;margin:0 0 8px" lang="sa-Brah">𑀪𑀸𑀭𑀢</p><p>Workshops and name-writing in the script of the Ashokan inscriptions.</p><span class="arrow-badge" style="margin-top:auto">${icon('arrowUR')}</span></a>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap split split--top">
  <div class="reveal">
    <span class="eyebrow">Shibirs &amp; workshops</span>
    <h2 class="display h-sec" style="margin-bottom:18px">Global cultural outreach</h2>
    <p class="lead">These programmes take Indian culture and traditional values beyond national boundaries through structured learning and meaningful dialogue.</p>
    <ul class="tl-facts" style="margin-bottom:20px"><li class="chip">Jaina Convention, USA</li><li class="chip">Nepal</li><li class="chip">Pakistan</li><li class="chip">Bangladesh</li></ul>
    <ul class="ticks">
      <li>${icon('check')}<span>Value-based programmes for youth: LVKS for boys and for girls</span></li>
      <li>${icon('check')}<span>Over <strong>6,000 youth</strong> inspired with lifelong moral and cultural values</span></li>
      <li>${icon('check')}<span>Heritage walks and knowledge talks promoting Desh Darshan</span></li>
      <li>${icon('check')}<span>Support for the Government of India’s Cultural Heritage Youth Leadership Programme</span></li>
      <li>${icon('check')}<span>Awareness campaigns: Pavagadh, and programmes for the advocate and CA communities</span></li>
    </ul>
  </div>
  <div class="masonry" style="columns:2 200px">${pins(PHOTOS.filter((p) => /outreach/.test(p.cat)).slice(0, 6))}</div>
</div></section>

<section class="section block--sand" style="border-radius:clamp(28px,4vw,48px);margin:0 clamp(8px,1.4vw,20px)"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">Areas of revival</span><h2 class="display h-sec">What we keep alive</h2></div></div>
  <div class="grid grid-4">
    ${[['book', 'Traditional knowledge', 'Civilisational wisdom carried in texts, teachers and practice.'], ['palette', 'Arts and crafts', 'The 72 and 64 arts, and traditional skills presented for today.'], ['pen', 'Languages and scripts', 'Devanagari, Pandulipi and Brahmi learning programmes.'], ['grad', 'Cultural education', 'Introductory booklets on Raja Rushabhdev for pathshalas and value education.']].map(([i, t, d]) => `<div class="block block--surface feature reveal" style="padding:24px"><span class="icon-tile" style="background:var(--gold-soft);color:var(--maroon)">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const brahmi = page({
  path: '/initiatives/brahmi-script/',
  title: 'Brahmi Script — Rediscovering the Roots of Indian Scripts',
  description: 'Brahmi is known through the inscriptions of Emperor Ashoka, about 2,300 years ago, and many later Indian scripts developed from its family. LVJST’s Brahmi workshops and name-writing.',
  hero: {
    trail: [['Home', '/'], ['Initiatives', '/initiatives/'], ['Brahmi Script', '/initiatives/brahmi-script/']],
    eyebrow: 'Brahmi script', title: 'Rediscovering the roots of Indian scripts',
    lead: 'Brahmi is known to us through the inscriptions of Emperor Ashoka, dating to about 2,300 years ago. Many later Indian scripts developed from the Brahmi script family.',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="block block--maroon reveal" style="text-align:center;padding:clamp(40px,7vw,96px) 24px">
    <p class="brahmi" style="font-size:clamp(64px,12vw,160px);line-height:1;margin:0;color:var(--gold)" lang="sa-Brah">𑀋𑀱𑀪 𑀪𑀸𑀭𑀢</p>
    <p class="muted-on" style="margin:18px 0 0">“Ṛṣabha” and “Bhārata”, written in Brahmi</p>
    ${motif.kalash}
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap split split--top">
  <div class="reveal prose">
    <span class="eyebrow">Why Brahmi</span>
    <h2 class="display h-sec" style="margin-bottom:18px">A script that connects us to our past</h2>
    <p>Learning to read Brahmi opens up India’s earliest inscriptions and helps people see how the scripts they use today are related. At LVJST, Brahmi is part of how we make heritage personal and memorable.</p>
    <h3>What we do</h3>
    <ul>
      <li>Brahmi calligraphy workshops</li>
      <li>Name-writing in Brahmi at our exhibitions and stalls: our artists write your name on a card you can keep</li>
      <li>Brahmi as a theme in the Rushabhayan conferences, alongside writing, mathematics and the arts</li>
    </ul>
    <h3>A note on accuracy</h3>
    <p>We describe Brahmi carefully. It is not “the world’s oldest script”, and not every script came from Brahmi. It is a historically important script family from which many Indian scripts developed.</p>
  </div>
  <div class="block block--sand reveal">
    <span class="eyebrow">Brahmi letters</span>
    <div class="brahmi" style="font-size:40px;line-height:1.6;color:var(--maroon);word-break:break-all" lang="sa-Brah">${Array.from({ length: 40 }, (_, i) => String.fromCodePoint(0x11005 + i)).join(' ')}</div>
    <p class="meta" style="margin-top:14px">Shown with the Noto Sans Brahmi typeface.</p>
    <a class="btn btn--ink" style="margin-top:16px" href="/contact/?topic=brahmi">Host a Brahmi workshop ${icon('arrow', 'arrow')}</a>
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const initiatives = page({
  path: '/initiatives/',
  title: 'Our Initiatives — Tangible and Intangible Heritage',
  description: 'LVJST’s initiatives: temple discovery and survey, manuscript conservation (Shrutodhar), Rushabhayan, intangible heritage and Brahmi script.',
  hero: {
    trail: [['Home', '/'], ['Initiatives', '/initiatives/']],
    eyebrow: 'Our initiatives', title: 'Preserve. Revive. Transmit.',
    lead: 'Our work covers India’s tangible heritage, in temples, monuments and manuscripts, and its intangible heritage, in knowledge, arts and scripts.',
    image: '/assets/img/brochure/field-team.jpg', alt: 'LVJST volunteers examining a fragment at a site',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="grid grid-3">
    ${[
    ['/initiatives/tangible-heritage/', 'block--maroon', 'Tangible Heritage', 'Discovery, 50+ question surveys, digitisation and restoration. 1000+ sites surveyed.', motif.shikhara],
    ['/initiatives/manuscripts/', 'block--tea', 'Manuscripts & Research Corner', 'Shrutodhar: 10 lakh+ pages digitised and 1,111 rare manuscripts dedicated.', motif.kalash],
    ['/initiatives/rushabhayan/', 'block--gold', 'Rushabhayan', 'The flagship on Raja Rushabh, the six vidyas and the 72 and 64 arts.', motif.lotus],
    ['/initiatives/intangible-heritage/', 'block--sand', 'Intangible Heritage', 'Shibirs, global outreach, value education and awareness campaigns.', ''],
    ['/initiatives/brahmi-script/', 'block--terracotta', 'Brahmi Script', 'Workshops and name-writing in the script of the Ashokan inscriptions.', ''],
    ['/publications/', 'block--ink', 'Research & Publications', 'Books, site studies, research compendia and the Vikram Krupa magazine.', ''],
  ].map(([h, c, t, d, m]) => `<a class="block ${c} card-link reveal" href="${h}" style="min-height:280px"><h2 class="display h-card" style="margin-bottom:10px">${t}</h2><p style="opacity:.85">${d}</p><span class="arrow-badge" style="margin-top:auto">${icon('arrowUR')}</span>${m}</a>`).join('')}
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const publications = page({
  path: '/publications/',
  title: 'Research & Publications',
  description: 'LVJST research and publications: site studies on Sopara, Vadali, Polo Forest, Pavagadh and Jamla, Sabarkantha Heritage Studies, Jain Tirth Sarva Sangrah and Rushabhayan research compendia.',
  hero: {
    trail: [['Home', '/'], ['Research & Publications', '/publications/']],
    eyebrow: 'Research & publications', title: 'Research that documents and endures',
    lead: 'Research-based documentation of Indian heritage is central to our work: researching, writing and publishing books and academic papers.',
    image: '/assets/img/brochure/publications.jpg', alt: 'Covers of LVJST research publications',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="grid grid-2">
    <div class="block block--surface reveal">
      <span class="eyebrow">Site-based research</span>
      <h2 class="display h-card" style="margin-bottom:14px">Publications based on research locations</h2>
      <ul class="pill-list">${['Sopara (Maharashtra)', 'Vadali (Gujarat)', 'Polo Forest', 'Pavagadh', 'Jamla (ancient site)', 'Vadodara: a study of Jainism'].map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
    <div class="block block--sand reveal">
      <span class="eyebrow">Books</span>
      <h2 class="display h-card" style="margin-bottom:14px">Publications also include</h2>
      <ul class="ticks">
        <li>${icon('book')}<span>Sabarkantha Heritage Studies</span></li>
        <li>${icon('book')}<span>Jain Tirth Sarva Sangrah</span></li>
        <li>${icon('book')}<span>Books on the life and teachings of Brahma Murti Kamalsuriji MS, Acharya Labdhisuriji MS and Acharya Laxmansuriji MS</span></li>
        <li>${icon('book')}<span>An introductory booklet on Raja Rushabhdev for pathshalas and value-education programmes</span></li>
      </ul>
    </div>
    <div class="block block--maroon reveal">
      <span class="eyebrow" style="color:var(--gold)">Research compendia</span>
      <h2 class="display h-card" style="margin-bottom:14px">Rushabhayan shodh-granth</h2>
      <p class="muted-on">Rushabhayan 1.0 released a research compendium of 90+ scholarly papers from researchers across the globe, documenting Lord Rushabhdev’s lasting influence on Indian philosophical thought. Rushabhayan 2.0 saw the release of more than 1,100 granths.</p>
      <a class="btn btn--light btn--sm" href="/initiatives/rushabhayan/">About Rushabhayan</a>
      ${motif.kalash}
    </div>
    <div class="block block--tea reveal">
      <span class="eyebrow" style="color:var(--gold)">Ongoing research</span>
      <h2 class="display h-card" style="margin-bottom:14px">In progress</h2>
      <ul class="ticks">
        <li>${icon('check')}<span>Inscription-based research with Sathey College, aligned with the archaeology and epigraphy work of the ASI</span></li>
        <li>${icon('check')}<span>Exploratory studies of ancient caves and historic forts</span></li>
        <li>${icon('check')}<span>Architectural documentation through Pura Vartamanam with SAL and Narmad University</span></li>
      </ul>
    </div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="sec-head reveal"><div><span class="eyebrow">Digital platforms</span><h2 class="display h-sec">Watch and listen</h2></div></div>
  <div class="grid grid-3">
    <a class="contact-card reveal" href="${SITE.social.youtube}" target="_blank" rel="noopener"><span class="icon-tile" style="background:var(--maroon);color:var(--seashell)">${icon('youtube')}</span><span><strong>LVJST on YouTube</strong><span>The Trust’s work, events and cultural programmes</span></span></a>
    <a class="contact-card reveal" href="https://www.youtube.com/@VikramKrupa" target="_blank" rel="noopener"><span class="icon-tile" style="background:var(--gold);color:var(--ink)">${icon('youtube')}</span><span><strong>Vikram Krupa</strong><span>Discourses on Jain philosophy and cultural wisdom</span></span></a>
    <a class="contact-card reveal" href="https://www.youtube.com/@SandhyaBhakti" target="_blank" rel="noopener"><span class="icon-tile" style="background:var(--tea);color:var(--seashell)">${icon('youtube')}</span><span><strong>Sandhya Bhakti</strong><span>Jain prayers, bhajans and sacred recitations</span></span></a>
  </div>
  <div class="block block--surface reveal" style="margin-top:16px;display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center">
    <p style="margin:0;max-width:60ch" class="muted">Researchers, universities and institutions interested in collaboration, research papers or access to our documentation are welcome to contact us.</p>
    <a class="btn btn--ink" href="/contact/?topic=research">Research collaboration ${icon('arrow', 'arrow')}</a>
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const EVENTS = [
  { id: 'whc-2026', d: '18–20', m: 'Dec 2026', t: 'LVJST stall at the World Hindu Congress 2026', loc: 'Jio World Convention Centre, BKC, Mumbai', tag: 'Exhibition', desc: 'Our stall presents the temple survey process, before-and-after restorations, manuscripts and coins, Raja Rushabh’s six vidyas and the Rushabhayan timeline, with name-writing in Brahmi script.', img: '/assets/img/brochure/heritage-walk.jpg' },
  { id: 'r3', d: '27–29', m: 'Nov 2026', t: 'Rushabhayan 3.0', loc: 'Navlakhi Ground, Vadodara', tag: 'Rushabhayan', desc: 'An international conference and experiential cultural convention, with 124 student models on the 72 and 64 arts, about 50 saints from many traditions on one platform, and agreements with six institutions including Nalanda University.', img: '/assets/img/site/temple-banner.jpg', link: '/initiatives/rushabhayan/#r3' },
  { id: 'vadodara-survey', d: 'Aug', m: '2026', t: 'Field survey: Jain heritage in Vadodara', loc: 'Vadodara, Gujarat', tag: 'Survey', desc: 'Documentation of sculptures, shrines, museum collections and excavated sites for a study of Jainism in Vadodara.', img: '/assets/img/survey/vadodara-02.jpg', link: '/gallery/' },
  { id: 'gachhadhipati', d: '20–22', m: 'Feb 2026', t: 'Gachhadhiraj Padvi Mahotsav', loc: 'Surat, Gujarat', tag: 'Guidance', desc: 'The coronation of Pujya Acharya Bhagwant Yashovarma Surishwarji Maharaj as Gachhadhipati. LVJST had a stall at the venue.', img: '/assets/img/brochure/gurudev.jpg' },
  { id: 'meet-2026', d: '18', m: 'Jan 2026', t: '“ऐ शासन तेरे लिये”: LVJST meet with Gurubhagwant', loc: 'Geetanjali Jain Sangh, Borivali, Mumbai', tag: 'Community', desc: 'A meeting with Gurubhagwant reflecting on the past, present and future roadmap to preserve and conserve our ancient heritage, and preparing volunteers for practical, systematic field documentation.', img: '/assets/img/site/meet-1.jpg' },
  { id: 'r2', d: 'Dec', m: '2025', t: 'Rushabhayan 2.0', loc: 'Kora Kendra, Borivali, Mumbai', tag: 'Rushabhayan', desc: 'A three-day international conference with 1,00,000+ visitors, 500+ scholars and the release of more than 1,100 granths.', img: '/assets/img/brochure/rushabhayan-2-collage.jpg', link: '/initiatives/rushabhayan/#r2' },
  { id: 'jainayan', d: '13', m: 'Aug 2025', t: 'Jainayan: exploration experience of the LVJST youth team', loc: 'Online', tag: 'Talk', desc: 'An online session by Jainish Shah and team sharing the research and exploration experiences of LVJST’s youth team.', img: '/assets/img/brochure/field-team.jpg' },
  { id: 'r1', d: '19', m: 'Oct 2024', t: 'Rushabhayan 1.0', loc: 'Ahmedabad, Gujarat', tag: 'Rushabhayan', desc: 'The first edition: an Indic civilisation seminar on Lord Rushabhdev with 200+ scholars and a compendium of 90+ research papers.', img: '/assets/img/brochure/rushabhayan-1-stage.jpg', link: '/initiatives/rushabhayan/#r1' },
];

const events = page({
  path: '/events/',
  title: 'Events & Activities',
  description: 'LVJST events and activities: World Hindu Congress 2026, Rushabhayan 1.0, 2.0 and 3.0, field surveys, talks and community meets.',
  hero: {
    trail: [['Home', '/'], ['Events & Activities', '/events/']],
    eyebrow: 'Events & activities', title: 'Where heritage meets people',
    lead: 'Conferences, exhibitions, field surveys, talks and community meets, newest first.',
  },
  ld: EVENTS.filter((e) => /^\d/.test(e.d)).slice(0, 3).map((e) => ({ '@context': 'https://schema.org', '@type': 'Event', name: e.t, location: { '@type': 'Place', name: e.loc }, organizer: { '@type': 'Organization', name: 'Labdhi Vikram Janseva Trust', url: 'https://lvjst.org' }, description: e.desc, startDate: { 'whc-2026': '2026-12-18', r3: '2026-11-27', gachhadhipati: '2026-02-20' }[e.id] })).filter((x) => x.startDate),
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  ${EVENTS.map((e) => `
  <article class="event reveal" id="${e.id}">
    <div class="event-date"><span class="d">${e.d}</span><span class="m">${e.m}</span></div>
    <div>
      <div class="news-meta" style="margin-bottom:10px"><span class="chip ${e.tag === 'Rushabhayan' ? 'chip--gold' : e.tag === 'Survey' ? 'chip--tea' : ''}">${e.tag}</span><span class="meta">${icon('pin', '').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${e.loc}</span></div>
      <h3>${e.t}</h3>
      <p>${e.desc}</p>
      ${e.link ? `<a class="btn btn--line btn--sm" href="${e.link}">More ${icon('arrow', 'arrow')}</a>` : ''}
    </div>
    <div class="event-media">${img(e.img, e.t)}</div>
  </article>`).join('')}
</div></section>`,
});

/* ------------------------------------------------------------------ */

const gallery = page({
  path: '/gallery/',
  title: 'Gallery — Heritage Sites, Surveys, Manuscripts and Rushabhayan',
  description: 'Photographs of LVJST’s work: temple surveys, heritage sites, sculpture and iconography, conservation, manuscripts, Rushabhayan and outreach.',
  hero: {
    trail: [['Home', '/'], ['Gallery', '/gallery/']],
    eyebrow: 'Gallery', title: 'Our work in pictures',
    lead: 'Real photographs from LVJST’s field surveys, restorations, exhibitions and conferences. Tap any photo to enlarge it.',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="filters" role="toolbar" aria-label="Filter photos" data-filter-group="gallery-grid">
    ${CATS.map(([k, l], i) => `<button class="filter" type="button" data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}
  </div>
  <div class="masonry" id="gallery-grid">${pins(PHOTOS)}</div>
  <p class="muted reveal" style="margin-top:24px">More photographs and videos on <a href="${SITE.social.instagram}" target="_blank" rel="noopener">Instagram</a> and <a href="${SITE.social.youtube}" target="_blank" rel="noopener">YouTube</a>.</p>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const involved = page({
  path: '/get-involved/',
  title: 'Get Involved — Volunteer, Research, Partner, Support',
  description: 'Join LVJST: share a forgotten heritage site, volunteer on surveys, collaborate as a researcher or university, or support conservation through CSR partnerships and donations.',
  hero: {
    trail: [['Home', '/'], ['Get Involved', '/get-involved/']],
    eyebrow: 'Get involved', title: 'Be a part of India’s heritage journey',
    lead: 'Our ancestors safeguarded this heritage for thousands of years and handed it to us. Now it is our responsibility to take it to the next generation and to the whole world.',
    image: '/assets/img/brochure/field-team.jpg', alt: 'Volunteers at a heritage site',
    actions: `<a class="btn btn--ink" href="#partner">Become a heritage partner ${icon('arrow', 'arrow')}</a><a class="btn btn--line" href="/register">Member registration</a>`,
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="grid grid-3">
    ${[
    ['map', 'block--maroon', 'Heritage site contributors', 'Tell us about an old temple, stepwell, inscription or manuscript collection near you.', '/initiatives/tangible-heritage/#share-a-site', 'Share a site'],
    ['users', 'block--gold', 'Volunteers', 'Join field surveys, documentation, exhibitions and events. Register as an LVJST member.', '/register', 'Register'],
    ['search', 'block--tea', 'Researchers', 'Survey data, manuscripts and the Research Corner, research papers for Rushabhayan, and monographs.', '/contact/?topic=research', 'Collaborate'],
    ['building', 'block--sand', 'Universities', 'Research collaborations, MoUs, seminars and student participation in Rushabhayan.', '#partner', 'Explore an MoU'],
    ['handshake', 'block--terracotta', 'CSR partners', 'Partner on the survey or conservation of a site, manuscript digitisation or cultural programmes.', '#partner', 'Partner with us'],
    ['heart', 'block--surface', 'Donors & cultural organisations', 'Support conservation and education, or bring an exhibition or Rushabhayan programme to your community.', '#partner', 'Get in touch'],
  ].map(([i, c, t, d, h, b]) => `<div class="block ${c} reveal" style="display:flex;flex-direction:column;min-height:300px"><span class="icon-tile" style="background:rgb(255 255 255 / .16)">${icon(i)}</span><h2 class="display h-card" style="margin-bottom:10px">${t}</h2><p style="opacity:.86">${d}</p><a class="btn ${/maroon|tea|terracotta/.test(c) ? 'btn--light' : 'btn--ink'} btn--sm" style="margin-top:auto;align-self:flex-start" href="${h}">${b}</a></div>`).join('')}
  </div>
</div></section>

<section class="section" id="partner" style="padding-top:0"><div class="wrap">
  <div class="cta-band block--surface reveal" style="align-items:start">
    <div>
      <span class="eyebrow">Partner enquiry</span>
      <h2 class="display h-sec">Become a heritage partner</h2>
      <p class="lead">Tell us how you would like to be involved and the LVJST team will get back to you.</p>
      <ul class="ticks" style="margin-top:20px">
        <li>${icon('check')}<span>Survey or conserve a heritage site</span></li>
        <li>${icon('check')}<span>Research collaboration or university MoU</span></li>
        <li>${icon('check')}<span>CSR partnership or donation</span></li>
        <li>${icon('check')}<span>Participate in Rushabhayan and cultural programmes</span></li>
      </ul>
    </div>
    ${form('partner', `
      <div class="form-row">${field('name', 'Full name', { auto: 'name' })}${field('organisation', 'Organisation / institution', { req: false, auto: 'organization' })}</div>
      <div class="form-row">${field('email', 'Email', { type: 'email', auto: 'email' })}${field('phone', 'Phone / WhatsApp', { type: 'tel', auto: 'tel' })}</div>
      ${field('interest', 'I would like to', { opts: ['Volunteer', 'Collaborate on research', 'Sign a university / institutional MoU', 'Partner through CSR', 'Donate / support conservation', 'Bring a programme to my community', 'Participate in Rushabhayan', 'Something else'] })}
      ${field('message', 'Message', { rows: 4, req: false })}`, 'Send enquiry')}
  </div>
</div></section>`,
});

/* ------------------------------------------------------------------ */

const contact = page({
  path: '/contact/',
  title: 'Contact LVJST',
  description: 'Contact Labdhi Vikram Janseva Trust (LVJST): email info@labdhivikram.org or call Jainish Shah, Abhishek Madhani or Tejas Shah.',
  hero: {
    trail: [['Home', '/'], ['Contact', '/contact/']],
    eyebrow: 'Contact us', title: 'Talk to the LVJST team',
    lead: 'For surveys, research, partnerships, events or general questions, write to us or call one of our coordinators.',
  },
  body: `
<section class="section" style="padding-top:0"><div class="wrap split split--top">
  <div class="grid reveal">
    <a class="contact-card" href="mailto:${SITE.email}"><span class="icon-tile" style="background:var(--maroon);color:var(--seashell)">${icon('mail')}</span><span><strong>Email</strong><span>${SITE.email}</span></span></a>
    ${SITE.phones.map((p, i) => `<a class="contact-card" href="tel:${p.tel}"><span class="icon-tile" style="background:${['var(--gold)', 'var(--tea)', 'var(--sand)'][i]};color:${i === 1 ? 'var(--seashell)' : 'var(--ink)'}">${icon('phone')}</span><span><strong>${p.name}</strong><span>${p.show}</span></span></a>`).join('')}
    <a class="contact-card" href="${SITE.social.instagram}" target="_blank" rel="noopener"><span class="icon-tile" style="background:var(--sunken)">${icon('instagram')}</span><span><strong>Instagram</strong><span>@lvjst_org</span></span></a>
  </div>
  <div class="block block--surface reveal">
    <h2 class="display h-card" style="margin-bottom:18px">Send a message</h2>
    ${form('contact', `
      <div class="form-row">${field('name', 'Full name', { auto: 'name' })}${field('email', 'Email', { type: 'email', auto: 'email' })}</div>
      <div class="form-row">${field('phone', 'Phone', { type: 'tel', req: false, auto: 'tel' })}${field('topic', 'Topic', { opts: ['General enquiry', 'Heritage site / survey', 'Research / manuscripts', 'Rushabhayan', 'Brahmi workshop', 'Partnership / CSR', 'Media'] })}</div>
      ${field('message', 'Message', { rows: 5 })}`, 'Send message')}
  </div>
</div></section>
<script>
(function(){var t=new URLSearchParams(location.search).get('topic');var s=document.getElementById('topic');if(!t||!s)return;var m={research:'Research / manuscripts',brahmi:'Brahmi workshop'};if(m[t])s.value=m[t];})();
</script>`,
});

/* ------------------------------------------------------------------ */

const privacy = page({
  path: '/privacy/',
  title: 'Privacy Policy',
  description: 'How Labdhi Vikram Janseva Trust (LVJST) collects and uses information submitted through lvjst.org.',
  hero: { trail: [['Home', '/'], ['Privacy Policy', '/privacy/']], eyebrow: 'Policies', title: 'Privacy Policy', lead: 'How we handle the information you share with us through this website.' },
  body: `
<section class="section" style="padding-top:0"><div class="wrap prose">
  <h3>What we collect</h3>
  <p>When you fill in a form on this website (contact, partner enquiry, heritage-site information, member registration or pre-survey), we receive the details you enter, such as your name, phone number, email address and message. We do not ask for financial or government identity information on these forms.</p>
  <h3>How we use it</h3>
  <p>We use your details only to respond to your enquiry, to follow up on heritage information you share, to keep you informed about LVJST’s activities if you have asked us to, and to administer membership. We do not sell or rent your information.</p>
  <h3>Where it is stored</h3>
  <p>Form submissions are processed by our website hosting provider and by the database services used for our registration and survey forms. Access is limited to the LVJST team members who need it.</p>
  <h3>Photographs</h3>
  <p>Photographs on this website show LVJST’s own work and events. If you appear in a photograph and would like it removed, please write to us.</p>
  <h3>Your choices</h3>
  <p>You can ask us to update or delete the information you have shared by writing to <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
</div></section>`,
});

const terms = page({
  path: '/terms/',
  title: 'Terms & Conditions',
  description: 'Terms for using lvjst.org, the website of Labdhi Vikram Janseva Trust (LVJST).',
  hero: { trail: [['Home', '/'], ['Terms & Conditions', '/terms/']], eyebrow: 'Policies', title: 'Terms & Conditions', lead: 'The terms for using this website.' },
  body: `
<section class="section" style="padding-top:0"><div class="wrap prose">
  <h3>Use of content</h3>
  <p>Text, photographs, logos and documents on this website belong to Labdhi Vikram Janseva Trust unless stated otherwise. You may share links and short extracts with credit to LVJST. Please ask us before reusing photographs or documents.</p>
  <h3>Accuracy</h3>
  <p>We take care to publish only confirmed information. Figures and event details may be updated as our work progresses. If you notice an error, please let us know.</p>
  <h3>External links</h3>
  <p>This website links to other sites, such as rushabhayan.org and our social media pages. We are not responsible for the content of external sites.</p>
  <h3>Government initiatives</h3>
  <p>References to government programmes such as the Gyan Bharatam Mission describe alignment with their goals. They do not imply that LVJST owns or operates those programmes.</p>
  <h3>Contact</h3>
  <p>Questions about these terms can be sent to <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
</div></section>`,
});

const notFound = {
  path: '/404.html', out: '404.html', noindex: true,
  title: 'Page not found',
  description: 'The page you were looking for could not be found on lvjst.org.',
  body: `
<section class="section notfound"><div class="wrap">
  <p class="brahmi" aria-hidden="true">𑀪𑀸𑀭𑀢</p>
  <h1 class="display h-page" style="margin:12px 0 16px">This page has been lost to time</h1>
  <p class="lead" style="margin:0 auto 28px">Like many of the temples we survey, it may have moved. Let us take you somewhere we know well.</p>
  <div class="btn-row" style="justify-content:center"><a class="btn btn--ink" href="/">Go to the homepage</a><a class="btn btn--line" href="/initiatives/">Our initiatives</a><a class="btn btn--line" href="/register">Member registration</a></div>
</div></section>`,
};

export default [about, initiatives, tangible, manuscripts, rushabhayan, intangible, brahmi, publications, events, gallery, involved, contact, privacy, terms, notFound];
