import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const settings = document.querySelector('details');
const keyInput = settings.querySelector('input');
settings.hidden = Boolean(import.meta.env.VITE_PIXABAY_API_KEY);
keyInput.value = sessionStorage.getItem('pixabayKey') || '';
settings.open = !settings.hidden && !keyInput.value;

function notify(message) {
  iziToast.error({ message, position: 'topRight' });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (form.querySelector('button').disabled) return;
  const query = form.elements['search-text'].value.trim();
  clearGallery();
  if (!query) return;
  if (!settings.hidden) {
    const key = keyInput.value.trim();
    if (!key) {
      settings.open = true;
      keyInput.focus();
      notify('Enter your Pixabay API key first.');
      return;
    }
    sessionStorage.setItem('pixabayKey', key);
    settings.open = false;
  }
  const button = form.querySelector('button');
  button.disabled = true;
  showLoader();
  getImagesByQuery(query)
    .then(data => {
      if (!data.hits.length) {
        notify(
          'Sorry, there are no images matching your search query. Please try again!'
        );
        return;
      }
      createGallery(data.hits);
    })
    .catch(() => {
      notify(
        'Search failed. Check your API key and connection, then try again.'
      );
    })
    .finally(() => {
      hideLoader();
      button.disabled = false;
    });
});
