// process.js

import { getWeather } from './api.js';

export const processWeather = weather => {
  const { resolvedAddress, timezone } = weather;
  const { temp, humidity, feelsLike, windspeed } = weather.currentConditions;
  const min = weather.days[0].tempmin;
  const max = weather.days[0].tempmax;
  const chanceRain = weather.days[0].precipprob;
  const condition = weather.days[0].conditions;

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
