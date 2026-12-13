// Keep this list oldest to newest; the gallery displays it newest first.
// Edit captions, photos, positions or LinkedIn posts here.
// LinkedIn cards may include one optional uploaded photo beside their post preview.
// Add: photo: { src: "images/stories/example.jpg", alt: "Description", position: "center" }
const stories = [
  { type: 'photo', caption: 'ICCV 2023 · Paris',
    images: [{ src: 'images/stories/paris.jpg', alt: 'A group of attendees at ICCV 2023 in Paris.', position: 'center', fit: 'contain' }] },
  { type: 'photo', slide: true, caption: 'CVPR 2024 · Seattle', note: '(and a great tour of national parks 🦬 🐻)',
    images: [
      { src: 'images/stories/seattle-cvpr-2024.jpg', alt: 'Claudia standing beside her research poster at CVPR 2024.', position: 'center 45%' },
      { src: 'images/stories/yellowstone.jpg', alt: 'A collage of Yellowstone waterfalls, hot springs and landscapes.', position: 'center' },
      { src: 'images/stories/seattle-trip-2024.jpg', alt: 'Four people together in front of a mountain lake.', position: 'center 50%' }
    ] },
  { type: 'photo', slide: true, caption: 'Visiting Researcher at TU Darmstadt ☀️',
    images: [
      { src: 'images/stories/darmstadt-visit.jpg', alt: 'Claudia standing on a lawn in front of a building.', position: 'center 45%' },
      { src: 'images/stories/darmstadt-mountains.jpg', alt: 'A mountain summit and a sign beside a cross.', position: 'center 48%' },
      { src: 'images/stories/darmstadt-window.jpg', alt: 'A view through a window onto trees and grass.', position: 'center' }
    ] },
  { type: 'linkedin', url: 'https://lnkd.in/p/eqevirnj',
    photo: { src: 'images/stories/nashville-cvpr-2025.jpg', alt: 'Claudia in front of a CVPR sign in Nashville.', position: 'center 50%' },
    preview: { title: 'CVPR 2025 · Nashville', image: 'images/stories/linkedin-cvpr2025.jpg', alt: 'Claudia presenting the SAMWISE poster at CVPR.', position: 'center 45%' } },
  { type: 'photo', caption: 'NeurIPS 2025 · San Diego',
    images: [{ src: 'images/stories/neurips-2025.jpg', alt: 'Claudia presenting the SANSA Spotlight poster at NeurIPS 2025.', position: 'center 48%' }] },
  { type: 'linkedin', url: 'https://lnkd.in/p/eGer3hgV',
    photo: { src: 'images/stories/lyon-river.jpg', alt: 'The Lyon riverside at sunset.', position: 'center 45%' },
    preview: { title: 'Moved to Lyon for my internship at Adobe Research 🥐', image: 'images/stories/linkedin-adobe.jpg', alt: 'An Adobe badge, notebook and coffee.', position: 'center 40%' } },
  { type: 'linkedin', url: 'https://lnkd.in/p/e4knjexY',
    photo: { src: 'images/stories/denver-cvpr-2026.jpg', alt: 'Claudia at the Colorado Convention Center in Denver.', position: '68% 50%' },
    preview: { title: 'CVPR 2026 · Denver', image: 'images/stories/linkedin-cvpr2026.jpg', alt: 'Researchers at the INSID3 and MARCO posters at CVPR.', position: 'center 50%' } },
  { type: 'linkedin', url: 'https://lnkd.in/p/ehpqwaWT',
    preview: { title: 'Off to the Big Apple for my internship at Meta 🗽', image: 'images/stories/linkedin-meta.jpg', alt: 'An internship badge against the New York skyline.', position: 'center 70%' } }
];

(() => {
  const gallery = document.querySelector('.story-gallery');
  if (!gallery) return;
  gallery.id = 'personal-moments';
  gallery.setAttribute('aria-label', 'Personal moments, newest first. Use left and right arrows to browse, Home for newest, End for oldest.');
  const navigation = document.createElement('div');
  navigation.className = 'gallery-navigation';
  const buttons = [-1, 1].map(direction => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = direction < 0 ? 'gallery-arrow previous' : 'gallery-arrow next';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      (direction < 0 ? 'M14 6l-6 6 6 6' : 'M10 6l6 6-6 6') + '"/></svg>';
    button.setAttribute('aria-label', direction < 0 ? 'Browse newer moments' : 'Browse older moments');
    button.setAttribute('aria-controls', gallery.id);
    button.addEventListener('click', () => move(direction));
    navigation.append(button);
    return button;
  });
  gallery.after(navigation);
  const step = () => {
    const card = gallery.firstElementChild;
    return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(gallery).gap) : gallery.clientWidth;
  };
  const move = direction => gallery.scrollBy({
    left: direction * step(),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  });
  const updateNavigation = () => {
    buttons[0].disabled = gallery.scrollLeft <= 2;
    buttons[1].disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 2;
  };
  gallery.addEventListener('scroll', updateNavigation, { passive: true });
  new ResizeObserver(updateNavigation).observe(gallery);
  gallery.addEventListener('keydown', event => {
    if (event.target !== gallery || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home' || event.key === 'End') {
      gallery.scrollTo({ left: event.key === 'Home' ? 0 : gallery.scrollWidth, behavior: 'auto' });
    } else {
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  for (const story of [...stories].reverse()) {
    if (story.type === 'photo' && story.images?.length) {
      const card = document.createElement('article');
      card.className = 'story-card';
      const photos = document.createElement('div');
      photos.className = 'story-photos';
      if (story.slide && story.images.length > 1) {
        photos.classList.add('story-photos-slide');
        photos.tabIndex = 0;
        photos.setAttribute('role', 'region');
        photos.setAttribute('aria-label', `${story.caption.split(' · ')[0]} photos; swipe or use left and right arrow keys`);
        photos.addEventListener('keydown', event => {
          if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          photos.scrollBy({ left: (event.key === 'ArrowRight' ? 1 : -1) * (photos.clientWidth * .86 + 2), behavior: 'auto' });
        });
      }
      for (const photo of story.images) {
        const image = document.createElement('img');
        image.src = photo.src;
        image.alt = photo.alt;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.style.objectPosition = photo.position || 'center';
        image.style.objectFit = photo.fit || 'cover';
        image.addEventListener('error', () => { image.remove(); if (!photos.children.length) photos.remove(); });
        photos.append(image);
      }
      const caption = document.createElement('p');
      caption.className = 'story-card-caption';
      caption.textContent = story.caption;
      if (story.note) {
        const note = document.createElement('span');
        note.className = 'story-card-note';
        note.textContent = story.note;
        caption.append(note);
      }
      if (story.slide && story.images.length > 1) {
        const frame = document.createElement('div');
        frame.className = 'story-photo-frame';
        frame.append(photos);
        const buttons = [-1, 1].map(direction => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = `story-photo-arrow ${direction < 0 ? 'previous' : 'next'}`;
          button.setAttribute('aria-label', `${direction < 0 ? 'Previous' : 'Next'} ${story.caption.split(' · ')[0]} photo`);
          button.textContent = direction < 0 ? '‹' : '›';
          button.addEventListener('click', () => photos.scrollBy({ left: direction * (photos.clientWidth * .86 + 2), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
          frame.append(button);
          return button;
        });
        const updateArrows = () => {
          buttons[0].hidden = photos.scrollLeft < 2;
          buttons[1].hidden = photos.scrollLeft >= photos.scrollWidth - photos.clientWidth - 2;
        };
        photos.addEventListener('scroll', updateArrows, { passive: true });
        requestAnimationFrame(updateArrows);
        card.append(frame, caption);
      } else {
        card.append(photos, caption);
      }
      gallery.append(card);
    } else if (story.type === 'linkedin' && story.url && story.preview) {
      const card = document.createElement('article');
      card.className = 'story-card linkedin-card';
      const imageLink = document.createElement('a');
      imageLink.className = 'linkedin-preview-image';
      imageLink.href = story.url;
      imageLink.target = '_blank';
      imageLink.rel = 'noopener noreferrer';
      imageLink.setAttribute('aria-label', `View ${story.preview.title} on LinkedIn`);
      const image = document.createElement('img');
      image.src = story.preview.image;
      image.alt = story.preview.alt;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.style.objectPosition = story.preview.position || 'center';
      image.addEventListener('error', () => imageLink.remove());
      imageLink.append(image);
      const content = document.createElement('div');
      content.className = 'linkedin-preview-caption';
      const title = document.createElement('span');
      title.textContent = story.preview.title;
      const link = document.createElement('a');
      link.href = story.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'View on LinkedIn ↗';
      link.setAttribute('aria-label', `View ${story.preview.title} on LinkedIn`);
      content.append(title, link);
      const media = document.createElement('div');
      media.className = 'linkedin-media';
      media.append(imageLink);
      // Optional uploaded photo stays separate from the clickable post preview.
      if (story.photo?.src) {
        const personalPhoto = document.createElement('img');
        personalPhoto.className = 'linkedin-personal-photo';
        personalPhoto.src = story.photo.src;
        personalPhoto.alt = story.photo.alt || '';
        personalPhoto.loading = 'lazy';
        personalPhoto.decoding = 'async';
        personalPhoto.style.objectPosition = story.photo.position || 'center';
        personalPhoto.style.objectFit = story.photo.fit || 'cover';
        personalPhoto.addEventListener('error', () => personalPhoto.remove());
        media.append(personalPhoto);
      }
      card.append(media, content);
      gallery.append(card);
    }
  }
  // New DOM order makes the initial view newest-first without a scroll-to-end jump.
  requestAnimationFrame(updateNavigation);
})();
