// index.js

import { getWeather } from './api.js';
import { processWeather } from './process.js';
import { renderWeather, showError, clearError } from './dom.js';

const selectLocation = document.querySelector('.select-location');
const locationInput = document.getElementById('location');

selectLocation.addEventListener('submit', async e => {
  e.preventDefault();
  const city = locationInput.value.trim();
  if (!city) return;
  clearError();
  try {
    const result = await getWeather(city);
    const weather = processWeather(result);
    console.log(weather);
    renderWeather(weather);
  } catch (error) {
    showError(city);
  }
});
