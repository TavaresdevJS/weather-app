// process.js

import { getWeather } from './api.js';

export const processWeather = weather => {
  const { resolvedAddress, timezone } = weather;
  const { temp, humidity, feelslike, windspeed, conditions, icon } =
    weather.currentConditions;
  const forecast = weather.days.slice(1, 6).map(day => {
    const {
      datetime,
      tempmin: min,
      tempmax: max,
      precipprob: chanceRain,
      conditions: conditions,
      icon,
    } = day;
    return {
      datetime,
      min,
      max,
      chanceRain,
      conditions,
      icon,
    };
  });

  const {
    tempmin: min,
    tempmax: max,
    precipprob: chanceRain,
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
    conditions,
    icon,
  };
};
