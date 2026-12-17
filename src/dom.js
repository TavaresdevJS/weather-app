// dom.js

const errorSpan = document.querySelector('.error-message');
const weatherContainer = document.querySelector('.weather-container');

export const showError = city => {
  errorSpan.textContent = `Couldn't find "${city}" please try again`;
};

export const clearError = () => {
  errorSpan.textContent = '';
};

export const renderWeather = weather => {
  const weatherMarkup = `<div class="city-name">
     <h2 class="city-header">${weather.resolvedAddress.charAt(0).toUpperCase() + weather.resolvedAddress.slice(1)}</h2>
   </div> 
  `;
  weatherContainer.innerHTML = weatherMarkup;
};
