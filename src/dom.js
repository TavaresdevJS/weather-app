// dom.js
import { icons } from './icons.js';

const errorSpan = document.querySelector('.error-message');
const weatherContainer = document.querySelector('.weather-container');

export const showError = city => {
  errorSpan.textContent = `Couldn't find "${city}" please try again`;
};

export const clearError = () => {
  errorSpan.textContent = '';
};

export const clearWeather = () => {
  weatherContainer.innerHTML = '';
};

export const renderWeather = weather => {
  const weatherMarkup = `<div class="city-name">
     <h2 class="city-header">${weather.resolvedAddress.charAt(0).toUpperCase() + weather.resolvedAddress.slice(1)}</h2>
   </div> 
   <div class="city-stats">
     <div class="city-temperature">
        <img class="weather-icon" src="${icons[weather.icon]}" alt="${weather.conditions}">
        <div class="temperature-display">
            <p class="temperature">${weather.temp}</p>
            <p>${weather.conditions}</p>
            <p class="temp-min-max">min: ${weather.min}, max: ${weather.max}</p>
        </div>
     </div>
   </div>
  `;
  weatherContainer.innerHTML = weatherMarkup;
};
