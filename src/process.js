// process.js

import { getWeather } from './api.js';

export const processWeather = weather => {
  const { resolvedAddress, timezone } = weather;
  const { temp, humidity, feelsLike, windspeed } = weather.currentConditions;
  const {
    tempmin: min,
    tempmax: max,
    precipprob: chanceRain,
    conditions: condition,
  } = weather.days[0];

  return {
    resolvedAddress,
    timezone,
    temp,
    condition,
    humidity,
    feelsLike,
    windspeed,
    min,
    max,
    chanceRain,
  };
};
