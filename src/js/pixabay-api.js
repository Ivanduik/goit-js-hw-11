import axios from 'axios';

export function getImagesByQuery(query) {
  const params = {
    key:
      import.meta.env.VITE_PIXABAY_API_KEY ||
      sessionStorage.getItem('pixabayKey'),
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };
  return axios
    .get('https://pixabay.com/api/', { params, timeout: 15000 })
    .then(response => response.data);
}
