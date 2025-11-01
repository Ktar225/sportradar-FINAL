import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function getCurrentWeather(lat, lon) {
    const API_KEY = process.env.OPENWEATHER_API_KEY; // <-- Lis la clé ici
    const url = `${BASE_URL}/weather`;
    const response = await axios.get(url, {
        params: {
            lat,
            lon,
            appid: API_KEY,
            units: 'metric',
            lang: 'fr'
        }
    });
    return response.data;
}

export async function getForecast(lat, lon) {
    const API_KEY = process.env.OPENWEATHER_API_KEY; // <-- Lis la clé ici aussi
    const url = `${BASE_URL}/forecast`;
    const response = await axios.get(url, {
        params: {
            lat,
            lon,
            appid: API_KEY,
            units: 'metric',
            lang: 'fr'
        }
    });
    return response.data;
} 