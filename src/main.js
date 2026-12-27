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
function notify(message) {
  iziToast.error({ message, position: 'topRight' });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (form.querySelector('button').disabled) return;
  const query = form.elements['search-text'].value.trim();
  clearGallery();
  if (!query) return;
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
      notify('Search failed. Check your connection, then try again.');
    })
    .finally(() => {
      hideLoader();
      button.disabled = false;
    });
});
