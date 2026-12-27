import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({ selector: '.glightbox', loop: true });

function card({
  webformatURL,
  largeImageURL,
  tags,
  likes,
  views,
  comments,
  downloads,
}) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = largeImageURL;
  link.className = 'glightbox';
  link.setAttribute('data-description', tags);
  link.dataset.type = 'image';
  const image = document.createElement('img');
  image.src = webformatURL;
  image.alt = tags;
  link.append(image);
  const stats = document.createElement('dl');
  for (const [label, value] of Object.entries({
    Likes: likes,
    Views: views,
    Comments: comments,
    Downloads: downloads,
  })) {
    const pair = document.createElement('div');
    const term = document.createElement('dt');
    const count = document.createElement('dd');
    term.textContent = label;
    count.textContent = value;
    pair.append(term, count);
    stats.append(pair);
  }
  item.append(link, stats);
  return item;
}
export function createGallery(images) {
  gallery.append(...images.map(card));
  lightbox.reload();
}
export function clearGallery() {
  gallery.replaceChildren();
}
export function showLoader() {
  loader.classList.add('visible');
}
export function hideLoader() {
  loader.classList.remove('visible');
}
