// index.js

import { getWeather } from './api.js';
import { processWeather } from './process.js';
import { renderWeather, showError } from './dom.js';

const selectLocation = document.querySelector('.select-location');
const locationInput = document.getElementById('location');

selectLocation.addEventListener('submit', async e => {
  e.preventDefault();
  const city = locationInput.value.trim();
  if (!city) return;
  try {
    const result = await getWeather(city);
    const weather = processWeather(result);
    console.log(weather);
  } catch (error) {
    showError(city);
  }
});
