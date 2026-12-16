// dom.js

import { getWeather } from './api.js';
import { processWeather } from './process.js';

const selectLocation = document.querySelector('.select-location');
const locationInput = document.getElementById('location');

selectLocation.addEventListener('submit', e => {
  e.preventDefault();
  const city = locationInput.value.trim();
  if (!city) return;
});

const renderWeather = () => {};
