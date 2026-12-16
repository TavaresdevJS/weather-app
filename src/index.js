// index.js

import { getWeather } from './api.js';

const result = await getWeather('Guarapuava');
console.log(result);
