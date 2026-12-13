// Publication details live here so they can be revised without changing the layout.
const publications = [
  { title: 'INSID3: Training-Free In-Context Segmentation with DINOv3', authors: 'Claudia Cuttano, Gabriele Trivigno, Christoph Reich, Daniel Cremers, Carlo Masone, Stefan Roth', venue: 'CVPR 2026', distinction: 'Oral', paper: 'https://arxiv.org/abs/2603.28480', project: 'https://visinf.github.io/INSID3', code: 'https://github.com/visinf/INSID3', video: 'videos/publications/insid3.mp4' },
  { title: 'MARCO: Navigating the Unseen Space of Semantic Correspondence', authors: 'Claudia Cuttano, Gabriele Trivigno, Carlo Masone, Stefan Roth', venue: 'CVPR 2026', distinction: 'Oral', paper: 'https://arxiv.org/abs/2604.18267', project: 'https://visinf.github.io/MARCO/', code: 'https://github.com/visinf/MARCO', video: 'videos/publications/marco.mp4' },
  { title: 'RAID: Representation Autoencoder for Intrinsic Decomposition', authors: 'Claudia Cuttano, Tamy Boubekeur, Elena Garces, Giuseppe Vecchio', venue: 'arXiv preprint, November 2026', note: 'Work done during my internship at Adobe Research.', paper: 'https://arxiv.org/abs/2611.24521', image: 'images/publications/raid.png' },
  { title: 'FoundYou: A Unified Model for Personalized Segmentation and Retrieval', authors: 'Gabriele Trivigno, Marcos Alfaro, Claudia Cuttano, Gabriele Berton, Luis Payá, Carlo Masone', equalFirst: 3, venue: 'ECCV 2026', paper: 'https://arxiv.org/abs/2608.29917', project: 'https://ga1i13o.github.io/FoundYou/', code: 'https://github.com/ga1i13o/FoundYou', image: 'images/publications/foundyou.png' },
  { title: 'Φeat: Physically Grounded Material Feature Representation', authors: 'Giuseppe Vecchio, Adrien Kaiser, Claudia Cuttano, Romain Rouffet, Rosalie Martin, Elena Garces, Tamy Boubekeur', venue: 'ECCV 2026', note: 'Work done during my internship at Adobe Research.', paper: 'https://arxiv.org/abs/2511.11270v2', project: 'https://research.adobe.com/publication/%CF%86eat/', image: 'images/publications/feat.png' },
  { title: 'SANSA: Unleashing the Hidden Semantics in SAM2 for Few-Shot Segmentation', authors: 'Claudia Cuttano, Gabriele Trivigno, Giuseppe Averta, Carlo Masone', venue: 'NeurIPS 2025', distinction: 'Spotlight', paper: 'https://arxiv.org/abs/2505.21795', code: 'https://github.com/ClaudiaCuttano/SANSA', video: 'videos/publications/sansa.mp4' },
  { title: 'SAMWISE: Infusing Wisdom in SAM2 for Text-Driven Video Segmentation', authors: 'Claudia Cuttano, Gabriele Trivigno, Gabriele Rosi, Carlo Masone, Giuseppe Averta', venue: 'CVPR 2025', distinction: 'Highlight', paper: 'https://arxiv.org/abs/2411.17646', project: 'https://claudiacuttano.github.io/SAMWISE', code: 'https://github.com/ClaudiaCuttano/SAMWISE', video: 'videos/publications/samwise.mp4' },
  { title: 'PEM: Prototype-based Efficient MaskFormer for Image Segmentation', authors: 'Niccolò Cavagnero, Gabriele Rosi, Claudia Cuttano, Francesca Pistilli, Marco Ciccone, Giuseppe Averta, Fabio Cermelli', venue: 'CVPR 2024', paper: 'https://arxiv.org/abs/2402.19422', project: 'https://niccolocavagnero.github.io/PEM', image: 'images/publications/pem.png' },
  { title: 'What does CLIP know about peeling a banana?', authors: 'Claudia Cuttano, Gabriele Rosi, Gabriele Trivigno, Giuseppe Averta', venue: 'CVPR Workshops 2024', paper: 'https://arxiv.org/abs/2404.12015', image: 'images/publications/clip.png' }
];
const list = document.querySelector('#publication-list');
for (const item of publications) {
  const article = document.createElement('article'); article.className = 'paper';
  if (item.authors.startsWith('Claudia Cuttano') || item.equalFirst) article.classList.add('first-author');
  const media = document.createElement('div'); media.className = 'teaser';
  if (item.image) { const img = document.createElement('img'); img.src = item.image; img.alt = `Research illustration for ${item.title}`; img.loading = 'lazy'; media.append(img); }
  else if (item.video) { const video = document.createElement('video'); video.src = item.video; video.autoplay = true; video.muted = true; video.loop = true; video.playsInline = true; video.setAttribute('aria-label', `${item.title} research teaser`); video.addEventListener('error', () => { media.textContent = 'Research video unavailable'; }); media.append(video); }
  else { media.textContent = 'Research image'; media.setAttribute('aria-hidden', 'true'); }
  const detail = document.createElement('div');
  const title = document.createElement('h3'); title.textContent = item.title; detail.append(title);
  const authors = document.createElement('p'); authors.className = item.authors ? 'authors' : 'pending';
  if (item.authors) { for (const [index, name] of item.authors.split(', ').entries()) { if (index) authors.append(', '); if (name === 'Claudia Cuttano') { const strong = document.createElement('strong'); strong.textContent = name; authors.append(strong); } else authors.append(name); if (index < item.equalFirst) authors.append('*'); } } else authors.textContent = 'Author list to be verified';
  detail.append(authors);
  if (item.equalFirst) { const note = document.createElement('p'); note.className = 'contribution'; note.textContent = '* Equal contribution'; detail.append(note); }
  const venue = document.createElement('p'); venue.className = 'venue'; venue.textContent = item.venue;
  if (item.distinction) { const distinction = document.createElement('span'); distinction.className = 'distinction'; distinction.textContent = ` · ${item.distinction}`; venue.append(distinction); } detail.append(venue);
  if (item.note) { const note = document.createElement('p'); note.className = 'work-note'; note.textContent = item.note; detail.append(note); }
  const links = document.createElement('p'); links.className = 'paper-links';
  for (const [label, url] of [['Paper', item.paper], ['Project', item.project], ['Code', item.code]]) { if (url) { const a = document.createElement('a'); a.href = url; a.textContent = label; links.append(a); } } detail.append(links);
  article.append(media, detail); list.append(article);
}

// Keep research teasers still for readers who request reduced motion.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const updateTeaserMotion = () => {
  for (const video of document.querySelectorAll('.teaser video')) {
    video.autoplay = !reducedMotion.matches;
    video.controls = reducedMotion.matches;
    if (reducedMotion.matches) video.pause();
    else video.play().catch(() => {});
  }
};
updateTeaserMotion();
reducedMotion.addEventListener('change', updateTeaserMotion);
