import axios from 'axios';

// Types pour la réponse API
interface CurrentWeather {
  temperature: number;
  windspeed: number;
  weathercode: number;
}

interface HourlyData {
  time: string[];
  precipitation_probability: number[];
  relative_humidity_2m: number[];
}

interface DailyData {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
}

interface AirQuality {
  index: number;
  level: string;
}

export const weatherService = {
  /**
   * Récupère les données météo actuelles
   * @param latitude Latitude GPS
   * @param longitude Longitude GPS
   * @returns Données météo formatées
   */
  async getCurrentWeather(latitude: number, longitude: number) {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude,
        longitude,
        hourly: 'precipitation_probability,relative_humidity_2m',
        current_weather: true,
        timezone: 'auto'
      }
    });

    const current = response.data.current_weather as CurrentWeather;
    const hourly = response.data.hourly as HourlyData;

    return {
      temperature: Math.round(current.temperature),
      humidity: hourly.relative_humidity_2m[0],
      windSpeed: Math.round(current.windspeed),
      conditionCode: current.weathercode,
      rainProb: hourly.precipitation_probability[0]
    };
  },

  /**
   * Récupère les prévisions météo sur 7 jours
   * @param latitude Latitude GPS
   * @param longitude Longitude GPS
   * @returns Prévisions quotidiennes
   */
  async getDailyForecast(latitude: number, longitude: number) {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude,
        longitude,
        daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max',
        timezone: 'auto'
      }
    });

    return response.data.daily as DailyData;
  },

  /**
   * Récupère la qualité de l'air pour Paris
   * @returns Données qualité de l'air
   */
  async getAirQuality(): Promise<AirQuality> {
    try {
      const response = await axios.get(
        'https://data.airparif.asso.fr/api/records/1.0/search/',
        {
          params: {
            dataset: 'indice-qualite-air',
            rows: 1,
            sort: '-date'
          }
        }
      );

      const record = response.data.records[0]?.fields;
      return {
        index: record?.valeur ?? 42,
        level: record?.niveau ?? 'bon'
      };
    } catch (error) {
      console.error('Erreur qualité de l\'air:', error);
      return { index: 42, level: 'bon' };
    }
  },

  /**
   * Convertit un code météo en emoji
   * @param code Code météo WMO
   * @returns Emoji représentatif
   */
  weatherCodeToEmoji(code: number): string {
    const codes = {
      0: '☀️',  // ciel clair
      1: '🌤️',  // peu nuageux
      2: '⛅',  // partiellement nuageux
      3: '☁️',  // couvert
      45: '🌫️', // brouillard
      48: '🌫️', // brouillard givrant
      51: '🌧️', // pluie légère
      53: '🌧️', // pluie modérée
      55: '🌧️', // pluie forte
      56: '🌨️', // pluie verglaçante légère
      57: '🌨️', // pluie verglaçante forte
      61: '🌧️', // pluie légère
      63: '🌧️', // pluie modérée
      65: '🌧️', // pluie forte
      66: '🌨️', // pluie verglaçante
      67: '🌨️', // pluie verglaçante forte
      71: '❄️',  // neige légère
      73: '❄️',  // neige modérée
      75: '❄️',  // neige forte
      77: '🌨️', // grains de neige
      80: '🌦️', // averses légères
      81: '🌦️', // averses modérées
      82: '🌧️', // fortes averses
      85: '🌨️', // averses de neige légères
      86: '🌨️', // averses de neige fortes
      95: '⛈️',  // orage léger
      96: '⛈️',  // orage avec grêle légère
      99: '⛈️'   // orage avec grêle forte
    };

    return codes[code as keyof typeof codes] || '🌀';
  }
};