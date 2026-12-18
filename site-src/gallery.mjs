// Photographs used across the site. Every image is LVJST's own: brochure photographs,
// field-survey photographs (Vadodara, August 2026) and event photographs.
const B = (n) => `/assets/img/brochure/${n}.jpg`;
const V = (n) => `/assets/img/survey/vadodara-${String(n).padStart(2, '0')}.jpg`;
const S = (n) => `/assets/img/site/${n}.jpg`;

export const CATS = [
  ['all', 'All'],
  ['surveys', 'Temple Surveys'],
  ['sites', 'Heritage Sites'],
  ['conservation', 'Conservation'],
  ['sculpture', 'Sculpture & Iconography'],
  ['manuscripts', 'Manuscripts'],
  ['rushabhayan', 'Rushabhayan'],
  ['outreach', 'Workshops & Outreach'],
];

export const PHOTOS = [
  { src: B('temple-survey'), alt: 'LVJST survey team documenting an ancient stone temple', cap: 'Field survey at an ancient stone temple', cat: 'surveys sites' },
  { src: V(2), alt: 'Carved Jina image within an ornate stone arch, Vadodara', cap: 'Carved Jina image, Vadodara survey', cat: 'sculpture surveys' },
  { src: B('idol-cleaning'), alt: 'Volunteers uncovering a weathered stone idol from undergrowth', cap: 'Uncovering a sculpture lost in undergrowth', cat: 'conservation surveys' },
  { src: B('manuscript-exhibition'), alt: 'Exhibition of palm-leaf and paper manuscripts with labels', cap: 'Manuscript exhibition', cat: 'manuscripts' },
  { src: V(9), alt: 'Standing Jina sculpture on a carved pedestal in a garden', cap: 'Standing Jina sculpture, Vadodara', cat: 'sculpture surveys' },
  { src: S('temple-banner'), alt: 'Students and scholars on stage at Rushabhayan', cap: 'Rushabhayan 1.0, Ahmedabad, 2024', cat: 'rushabhayan' },
  { src: B('jina-relief'), alt: 'Seated Jina relief carved in a stone niche', cap: 'Seated Jina relief in a stone niche', cat: 'sculpture sites' },
  { src: B('survey-phone'), alt: 'Volunteer photographing an inscription on a marble image', cap: 'Recording inscriptions during a survey', cat: 'surveys' },
  { src: V(4), alt: 'Carved stone torana arch preserved in a garden', cap: 'Stone torana, Vadodara survey', cat: 'sculpture sites' },
  { src: B('museum-visit'), alt: 'LVJST youth team outside the Baroda Museum and Picture Gallery', cap: 'Heritage walk, Baroda Museum & Picture Gallery', cat: 'outreach' },
  { src: B('manuscript-digitisation'), alt: 'Manuscript being digitised on an overhead scanner', cap: 'Digitising manuscripts', cat: 'manuscripts' },
  { src: V(17), alt: 'Small shrine with a saffron flag at an archaeological site', cap: 'Shrine at an excavated site, Vadodara', cat: 'sites surveys' },
  { src: S('g1'), alt: 'Volunteer cleaning a carved idol set in a wall niche', cap: 'Care of a carved image during Jirnodhar', cat: 'conservation' },
  { src: B('rushabhayan-2-collage'), alt: 'Collage of moments from Rushabhayan 2.0 in Mumbai', cap: 'Rushabhayan 2.0, Mumbai, 2025', cat: 'rushabhayan' },
  { src: V(6), alt: 'Seated deity sculpture on a red stone plinth', cap: 'Sculpture on a carved plinth, Vadodara', cat: 'sculpture' },
  { src: V(18), alt: 'Excavated brick foundations of an ancient structure', cap: 'Excavated brick foundations, Vadodara', cat: 'sites surveys' },
  { src: B('shibir-1'), alt: 'Large gathering of youth at an LVJST shibir', cap: 'Value-based shibir for youth', cat: 'outreach' },
  { src: V(11), alt: 'Pair of standing figures carved in stone in a display case', cap: 'Carved figures, Vadodara survey', cat: 'sculpture' },
  { src: B('heritage-walk'), alt: 'LVJST team on a heritage walk among historic buildings', cap: 'Heritage walk', cat: 'outreach' },
  { src: V(16), alt: 'Seated Jina image displayed in a museum', cap: 'Seated Jina image in a museum collection', cat: 'sculpture' },
  { src: B('field-team'), alt: 'LVJST volunteers examining a fragment at a site', cap: 'Examining fragments on site', cat: 'surveys conservation' },
  { src: V(8), alt: 'Multi-tiered carved stone pedestal with animal friezes', cap: 'Carved pedestal with friezes', cat: 'sculpture' },
  { src: B('vapi-gyan-mandir'), alt: 'Shri Labdhisuri Gyan Mandir, Vapi', cap: 'Labdhisuri Gyan Mandir, Vapi', cat: 'sites conservation' },
  { src: V(13), alt: 'Weathered seated image coloured with sindoor in a wall niche', cap: 'Image in a wall niche', cat: 'sculpture surveys' },
  { src: B('shibir-2'), alt: 'Saints and students at an outdoor gathering', cap: 'Outreach gathering', cat: 'outreach' },
  { src: B('publications'), alt: 'Covers of LVJST research publications', cap: 'Research publications', cat: 'manuscripts outreach' },
  { src: V(3), alt: 'Carved female figure on a temple pillar fragment', cap: 'Pillar fragment, Vadodara survey', cat: 'sculpture' },
  { src: B('sculpture-detail'), alt: 'Weathered carved Jina relief with a flower offering', cap: 'Relief found during exploration', cat: 'sculpture sites' },
  { src: V(5), alt: 'Ornate carved stele of a standing deity', cap: 'Carved stele, Vadodara', cat: 'sculpture' },
  { src: S('poster'), alt: 'Rushabhayan 2.0 poster: The pioneer of Indic civilization', cap: 'Rushabhayan 2.0 poster', cat: 'rushabhayan' },
];
