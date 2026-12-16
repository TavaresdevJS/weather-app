// process.js

import { getWeather } from './api.js';

export const processWeather = weather => {
  const { resolvedAddress, timezone } = weather;
  const { temp, humidity, feelslike, windspeed } = weather.currentConditions;
  const forecast = weather.days.slice(1, 5).map(day => {
    const {
      datetime,
      tempmin: min,
      tempmax: max,
      precipprob: chanceRain,
      conditions: condition,
      icon,
    } = day;
    return {
      datetime,
      min,
      max,
      chanceRain,
      condition,
      icon,
    };
  });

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
    humidity,
    feelslike,
    windspeed,
    forecast,
    min,
    max,
    chanceRain,
    condition,
  };
};
