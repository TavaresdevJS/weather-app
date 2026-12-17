// dom.js

const errorSpan = document.querySelector('.error-message');

export const showError = city => {
  errorSpan.textContent = `Couldn't find "${city}" please try again`;
};

export const clearError = () => {
  errorSpan.textContent = '';
};

export const renderWeather = () => {};
