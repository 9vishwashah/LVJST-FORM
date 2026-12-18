import { img, icon, motif, SITE } from './lib.mjs';
import { PHOTOS } from './gallery.mjs';

const brahmiLetters = Array.from({ length: 46 }, (_, i) => String.fromCodePoint(0x11005 + i)).filter((c) => !/[\u{1100D}\u{1100E}]/u.test(c)).join(' ');

const pins = (list) => list.map((p) => `
  <figure class="pin reveal">${img(p.src, p.alt)}<figcaption>${p.cap}</figcaption><button class="zoom" type="button" aria-label="Open photo: ${p.cap}"></button></figure>`).join('');

export default {
  path: '/',
  title: 'LVJST — Labdhi Vikram Janseva Trust | Preserving India’s Heritage',
  description: 'Labdhi Vikram Janseva Trust (LVJST) protects, surveys, documents and revives India’s tangible and intangible heritage: 1000+ temples surveyed, manuscript conservation and the Rushabhayan conferences.',
  image: '/assets/img/brochure/temple-survey.jpg',
  body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow">Labdhi Vikram Janseva Trust</span>
      <h1 class="display h-hero">Preserving our heritage. <em>Inspiring our future.</em></h1>
      <p class="lead">LVJST works for the protection, conservation, documentation, revival and promotion of India’s tangible and intangible heritage, so that the wisdom of our civilisation reaches the generations to come.</p>
      <div class="btn-row">
        <a class="btn btn--ink" href="/initiatives/">Explore our work ${icon('arrow', 'arrow')}</a>
        <a class="btn btn--line" href="/get-involved/">Partner with us</a>
      </div>
      <div class="hero-brahmi">
        <span class="brahmi" lang="sa-Brah">𑀪𑀸𑀭𑀢</span>
        <span class="meta"><strong>Bhārata</strong>, written in Brahmi script.<br>Ask for your name in Brahmi at our stall.</span>
      </div>
    </div>
    <div class="hero-mosaic" aria-label="Photographs of LVJST’s work">
      <figure>${img('/assets/img/brochure/temple-survey.jpg', 'LVJST team surveying an ancient stone temple', { eager: true })}<figcaption>Temple survey</figcaption></figure>
      <div class="block block--maroon"><div class="big num">1000+</div><p style="margin:10px 0 0">temples and heritage sites surveyed</p></div>
      <figure>${img('/assets/img/survey/vadodara-02.jpg', 'Carved Jina image within a stone arch', { eager: true })}<figcaption>Vadodara field survey</figcaption></figure>
      <figure>${img('/assets/img/brochure/manuscript-exhibition.jpg', 'Manuscripts on display at an LVJST exhibition')}<figcaption>Manuscripts</figcaption></figure>
      <div class="block block--gold"><div class="big num">10 lakh+</div><p style="margin:10px 0 0">manuscript pages digitised</p></div>
      <figure>${img('/assets/img/site/temple-banner.jpg', 'Rushabhayan conference stage with students and scholars')}<figcaption>Rushabhayan</figcaption></figure>
    </div>
  </div>
</section>

<div class="brahmi-strip" aria-hidden="true"><div class="brahmi-track">
  <span>${brahmiLetters}</span><span class="lat">Brahmi · the script of the Ashokan inscriptions</span><span>${brahmiLetters}</span><span class="lat">Brahmi · the script of the Ashokan inscriptions</span>
</div></div>

<section class="section">
  <div class="wrap split">
    <div class="reveal">
      <span class="eyebrow">About LVJST</span>
      <h2 class="display h-sec" style="margin-bottom:20px">A commitment to India’s living heritage</h2>
      <p class="lead">Labdhi Vikram Janseva Trust is a registered public trust that works, under the guidance of Pujya Gurudev, for the conservation and promotion of India’s tangible and intangible heritage.</p>
      <p class="muted">We rediscover forgotten monuments, document cultural treasures, conserve manuscripts and revive traditional knowledge, and we create ways for young people to connect with India’s civilisational legacy.</p>
      <div class="btn-row" style="margin-top:28px"><a class="btn btn--ink" href="/about/">About LVJST ${icon('arrow', 'arrow')}</a></div>
    </div>
    <div class="grid grid-2 reveal">
      <div class="block block--tea span-2">
        <span class="chip chip--glass">Vision</span>
        <p class="h-card display" style="margin:16px 0 0">To strengthen India’s social and cultural ecosystem through value-based initiatives, heritage preservation and environmentally responsible practices.</p>
        ${motif.lotus}
      </div>
      <div class="block block--sand span-2">
        <span class="chip">Mission</span>
        <p style="margin:14px 0 0;font-size:18px">To safeguard and revitalise India’s cultural and spiritual heritage through research, education and community engagement, fostering a value-driven society rooted in wisdom, inclusivity and continuity.</p>
      </div>
    </div>
  </div>
</section>

<section class="section block--ink" style="border-radius:clamp(28px,4vw,48px);margin:0 clamp(8px,1.4vw,20px)">
  <div class="wrap">
    <div class="sec-head reveal">
      <div>
        <span class="eyebrow" style="color:var(--gold)">Why heritage matters</span>
        <h2 class="display h-sec">Heritage is our future capital</h2>
        <p class="lead" style="color:rgb(244 238 228 / .78)">The monuments of Egypt, Greece and Rome survived, but their living traditions did not. India is the world’s oldest living civilisation: its culture still lives in our homes, festivals and values. Preserving it is an investment in the generations ahead.</p>
      </div>
    </div>
    <ul class="pill-list reveal" style="--x:0">
      ${['Traditions and values', 'Knowledge systems', 'Architecture and monuments', 'Manuscripts and literature', 'Arts and crafts', 'Languages and scripts', 'Festivals and cultural practice'].map((t) => `<li style="background:rgb(244 238 228 / .08);box-shadow:inset 0 0 0 1px rgb(244 238 228 / .18);color:var(--seashell)">${t}</li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <div><span class="eyebrow">Our two pillars</span><h2 class="display h-sec">Two forms of one heritage</h2></div>
      <p class="lead" style="max-width:44ch">Heritage is tangible, in temples, monuments and manuscripts, and intangible, in knowledge, arts, scripts and values. LVJST works on both.</p>
    </div>
    <div class="grid grid-2">
      <a class="block block--maroon card-link reveal" href="/initiatives/tangible-heritage/" style="min-height:420px">
        <span class="chip chip--glass">Pillar 01 · Tangible heritage</span>
        <h3 class="display h-sec" style="margin:18px 0 14px">Temples, monuments and manuscripts</h3>
        <p class="muted-on" style="max-width:46ch">Discovering forgotten and neglected sites, surveying them in detail, archiving them digitally and supporting their restoration with experts.</p>
        <ul class="tl-facts"><li>Temples &amp; monuments</li><li>Inscriptions</li><li>Manuscripts</li><li>Artefacts</li></ul>
        <span style="margin-top:auto;padding-top:28px;display:flex;justify-content:space-between;align-items:center"><strong>Tangible Heritage</strong><span class="arrow-badge">${icon('arrowUR')}</span></span>
        ${motif.shikhara}
      </a>
      <a class="block block--gold card-link reveal" href="/initiatives/intangible-heritage/" style="min-height:420px">
        <span class="chip" style="background:rgb(29 29 27 / .1);color:var(--ink)">Pillar 02 · Intangible heritage</span>
        <h3 class="display h-sec" style="margin:18px 0 14px">Knowledge, arts and living traditions</h3>
        <p style="max-width:46ch">Reviving the six vidyas and the 72 and 64 arts associated with Raja Rushabh, traditional skills, scripts and cultural education, above all through Rushabhayan.</p>
        <ul class="tl-facts"><li>Six vidyas</li><li>72 &amp; 64 arts</li><li>Scripts</li><li>Crafts &amp; skills</li></ul>
        <span style="margin-top:auto;padding-top:28px;display:flex;justify-content:space-between;align-items:center"><strong>Intangible Heritage</strong><span class="arrow-badge">${icon('arrowUR')}</span></span>
        ${motif.lotus}
      </a>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="sec-head reveal">
      <div><span class="eyebrow">Our work in action</span><h2 class="display h-sec">From a forgotten site to a living archive</h2></div>
      <a class="btn btn--line" href="/initiatives/tangible-heritage/">How we survey ${icon('arrow', 'arrow')}</a>
    </div>
    <ol class="steps" style="list-style:none;padding:0;margin:0">
      <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/idol-cleaning.jpg', 'Volunteers uncovering a stone idol at a neglected site')}</div><div class="step-body"><span class="step-num">01</span><h3>Discovery</h3><p>Identifying forgotten, neglected or dilapidated temples and monuments.</p></div></li>
      <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/temple-survey.jpg', 'Survey team recording details at a temple')}</div><div class="step-body"><span class="step-num">02</span><h3>Survey</h3><p>More than 50 questions at every site: structure, idols, inscriptions, condition and history.</p></div></li>
      <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/manuscript-digitisation.jpg', 'Digitising records on a scanner')}</div><div class="step-body"><span class="step-num">03</span><h3>Digitisation</h3><p>Photographs, maps and complete site data preserved in a digital archive.</p></div></li>
      <li class="step reveal"><div class="step-media">${img('/assets/img/brochure/tajpuri-after.jpg', 'Restored temple at Tajpuri, Gujarat')}</div><div class="step-body"><span class="step-num">04</span><h3>Restoration</h3><p>Conservation and restoration carried out with the right experts.</p></div></li>
    </ol>
    <div class="stats" style="margin-top:16px">
      <div class="stat block--maroon reveal"><div class="v num">1000+</div><p>temples and heritage sites surveyed</p></div>
      <div class="stat block--gold reveal"><div class="v num">27,000+</div><p>temples: our commemorative survey target for the 500th Salgiri of Rushabhdev Dada at Shatrunjay Tirth</p></div>
      <div class="stat block--sand reveal"><div class="v num">50+</div><p>questions in every site survey</p></div>
      <div class="stat block--tea reveal"><div class="v num">500–700</div><p>year-old temples restored through Jirnodhar in Mewar, Rajasthan</p></div>
    </div>
  </div>
</section>

<section class="section block--maroon" style="border-radius:clamp(28px,4vw,48px);margin:0 clamp(8px,1.4vw,20px);position:relative;overflow:hidden">
  <div class="wrap">
    <div class="split split--top">
      <div class="reveal">
        <span class="eyebrow" style="color:var(--gold)">Flagship · Rushabhayan</span>
        <h2 class="display h-sec" style="margin-bottom:20px">Rediscovering the wisdom of our civilisation</h2>
        <p class="lead" style="color:rgb(244 238 228 / .82)">Tradition says Raja Rushabh taught human society how to live, through the six vidyas and the 72 and 64 arts. According to the Shrimad Bhagavat tradition, India came to be called Bharat after his son Bharat. This is the shared heritage of all of India. Rushabhayan revives it through students, artists, researchers, institutions and young entrepreneurs.</p>
        <div class="btn-row" style="margin-top:28px"><a class="btn btn--light" href="/initiatives/rushabhayan/">Discover Rushabhayan ${icon('arrow', 'arrow')}</a><a class="btn btn--ghost-light" href="${SITE.rushabhayan}" target="_blank" rel="noopener">rushabhayan.org ${icon('arrowUR')}</a></div>
      </div>
      <div class="timeline reveal">
        <div class="tl-item" style="background:rgb(244 238 228 / .08)"><div class="tl-year num">2024</div><div><h3>Rushabhayan 1.0 · Ahmedabad</h3><ul class="tl-facts"><li>1,000+ visitors</li><li>90+ research papers</li></ul></div></div>
        <div class="tl-item" style="background:rgb(244 238 228 / .08)"><div class="tl-year num">2025</div><div><h3>Rushabhayan 2.0 · Mumbai</h3><ul class="tl-facts"><li>1,00,000+ visitors</li><li>1,100+ granths released</li></ul></div></div>
        <div class="tl-item block--gold"><div class="tl-year num">2026</div><div><h3>Rushabhayan 3.0 · Vadodara</h3><ul class="tl-facts"><li>124 student models</li><li>~50 saints, one platform</li><li>6 institutional agreements</li></ul></div></div>
      </div>
    </div>
    <div class="vidyas reveal" style="margin-top:48px">
      ${[['असि', 'Asi', 'Arms & defence', 'sword'], ['मसि', 'Masi', 'Writing & accounting', 'pen'], ['कृषि', 'Krishi', 'Agriculture', 'sprout'], ['विद्या', 'Vidya', 'Learning & education', 'grad'], ['वाणिज्य', 'Vanijya', 'Trade & commerce', 'coins'], ['शिल्प', 'Shilpa', 'Crafts & creative skill', 'palette']].map(([d, n, m, i]) => `<div class="vidya">${icon(i)}<span class="deva" lang="sa">${d}</span><strong>${n}</strong><span>${m}</span></div>`).join('')}
    </div>
  </div>
  ${motif.kalash}
</section>

<section class="section">
  <div class="wrap split">
    <div class="rounded-img reveal">${img('/assets/img/brochure/manuscript-exhibition.jpg', 'Rare manuscripts displayed at an LVJST exhibition')}</div>
    <div class="reveal">
      <span class="eyebrow">Shrutodhar · Manuscripts</span>
      <h2 class="display h-sec" style="margin-bottom:20px">Preserving the written treasures of India</h2>
      <p class="lead">Manuscripts hold centuries of Indian knowledge. LVJST digitises, conserves and opens them to scholars, and has dedicated 1,111 rare manuscripts to the public together with the Research Corner digital portal.</p>
      <div class="grid grid-2" style="margin:24px 0">
        <div class="block block--sand" style="padding:22px"><div class="display num" style="font-size:44px">1,111</div><p style="margin:6px 0 0">rare manuscripts dedicated</p></div>
        <div class="block block--tea" style="padding:22px"><div class="display num" style="font-size:44px">10 lakh+</div><p style="margin:6px 0 0">manuscript pages digitised</p></div>
      </div>
      <p class="muted">Our work is society’s contribution to the same resolve as the Government of India’s Gyan Bharatam Mission to survey and digitise the country’s manuscripts.</p>
      <a class="btn btn--ink" href="/initiatives/manuscripts/">Manuscripts &amp; Research Corner ${icon('arrow', 'arrow')}</a>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="grid grid-2">
      <a class="block block--surface card-link reveal" href="/initiatives/brahmi-script/">
        <span class="eyebrow">Brahmi script</span>
        <h3 class="display h-sec" style="margin-bottom:14px">Rediscovering the roots of Indian scripts</h3>
        <p class="brahmi" style="font-size:44px;color:var(--maroon);margin:4px 0 14px" lang="sa-Brah">𑀋𑀱𑀪 · 𑀪𑀸𑀭𑀢</p>
        <p class="muted">Brahmi is known to us through the inscriptions of Emperor Ashoka, about 2,300 years ago, and many later Indian scripts developed from its family. Visitors can have their name written in Brahmi.</p>
        <span style="margin-top:auto;padding-top:20px;display:flex;justify-content:space-between;align-items:center"><strong>Learn about Brahmi</strong><span class="arrow-badge">${icon('arrowUR')}</span></span>
      </a>
      <div class="block block--terracotta reveal">
        <span class="eyebrow" style="color:var(--gold-soft)">Virasat bhi, Vikas bhi</span>
        <h3 class="display h-sec" style="margin-bottom:14px">Heritage and development go together</h3>
        <p class="muted-on">Cultural knowledge can feed education, livelihoods and enterprise. LVJST’s work runs alongside national efforts such as the Gyan Bharatam Mission, and India Biennale ’26, whose theme is “Tat Tvam Asi”. These are government initiatives, not LVJST programmes.</p>
        <ul class="ticks" style="margin-top:18px">
          <li>${icon('check')}<span>Manuscript survey and digitisation, aligned with Gyan Bharatam</span></li>
          <li>${icon('check')}<span>Traditional arts presented for contemporary audiences</span></li>
          <li>${icon('check')}<span>Students and young entrepreneurs building on the 72 and 64 arts</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="sec-head reveal">
      <div><span class="eyebrow">From the field</span><h2 class="display h-sec">Our work in pictures</h2></div>
      <a class="btn btn--line" href="/gallery/">Open the gallery ${icon('arrow', 'arrow')}</a>
    </div>
    <div class="masonry">
      ${pins(PHOTOS.slice(0, 6))}
      <div class="pin-note block--gold reveal"><h3>Know a forgotten temple?</h3><p>Tell us about an old temple, stepwell or manuscript collection near you and we will survey it.</p><p style="margin-top:14px"><a class="btn btn--ink btn--sm" href="/get-involved/#share-a-site">Share a site</a></p></div>
      ${pins(PHOTOS.slice(6, 12))}
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="sec-head reveal"><div><span class="eyebrow">Latest updates</span><h2 class="display h-sec">News from LVJST</h2></div><a class="btn btn--line" href="/events/">All events ${icon('arrow', 'arrow')}</a></div>
    <div class="grid grid-3">
      <a class="news reveal" href="/events/#whc-2026"><div class="news-media">${img('/assets/img/brochure/heritage-walk.jpg', 'LVJST team')}</div><div class="news-body"><div class="news-meta"><span class="chip chip--gold">Now</span><span class="meta">18–20 Dec 2026 · Mumbai</span></div><h3>LVJST at the World Hindu Congress 2026</h3><p>Visit our stall at Jio World Convention Centre, BKC: temple surveys, manuscripts, Rushabhayan and your name in Brahmi.</p></div></a>
      <a class="news reveal" href="/initiatives/rushabhayan/#r3"><div class="news-media">${img('/assets/img/site/temple-banner.jpg', 'Rushabhayan stage')}</div><div class="news-body"><div class="news-meta"><span class="chip chip--tea">Rushabhayan</span><span class="meta">27–29 Nov 2026 · Vadodara</span></div><h3>Rushabhayan 3.0 held in Vadodara</h3><p>124 student models on the 72 and 64 arts, around 50 saints of many traditions, and agreements with six institutions including Nalanda University.</p></div></a>
      <a class="news reveal" href="/events/#vadodara-survey"><div class="news-media">${img('/assets/img/survey/vadodara-09.jpg', 'Standing Jina sculpture documented in Vadodara')}</div><div class="news-body"><div class="news-meta"><span class="chip">Survey</span><span class="meta">Aug 2026 · Vadodara</span></div><h3>Field study of Jain heritage in Vadodara</h3><p>Our team documented sculptures, shrines and excavated sites across Vadodara for a study of Jainism in the city.</p></div></a>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="cta-band block--ink reveal">
      <div>
        <span class="eyebrow" style="color:var(--gold)">Get involved</span>
        <h2 class="display h-sec">Be a part of India’s heritage journey</h2>
        <p class="lead" style="color:rgb(244 238 228 / .78)">Share a forgotten site, volunteer on surveys, collaborate as a researcher or university, or support conservation through CSR.</p>
      </div>
      <div class="btn-row" style="justify-content:flex-end">
        <a class="btn btn--gold" href="/get-involved/">Become a heritage partner ${icon('arrow', 'arrow')}</a>
        <a class="btn btn--ghost-light" href="/register">Member registration</a>
      </div>
      ${motif.shikhara}
    </div>
  </div>
</section>

<section class="section--tight quote-band"><div class="wrap reveal">
  <blockquote>Heritage is not just our past. It is the foundation of our future.</blockquote>
  <span class="deva" lang="hi">संस्कृति से ही समृद्धि · Prosperity through Culture</span>
</div></section>
`,
};
