// index.js

import { getWeather } from './api.js';
import { processWeather } from './process.js';

const result = await getWeather('Guarapuava');
console.log(result);

const weather = processWeather(result);

console.log(weather.temp);
console.log(weather.conditions);
console.log(weather.min);
console.log(weather.max);
console.log(weather.feelslike);
console.log(weather.forecast.length);
