import axios from "axios";

const apiKey = process.env.ACCUWEATHER_API_KEY;
const baseUrl = "https://dataservice.accuweather.com";

/**
 * 🔹 Recherche un lieu via nom (ex: Paris)
 */
export const searchLocation = async (query) => {
  try {
    const response = await axios.get(`${baseUrl}/locations/v1/cities/search`, {
      params: { apikey: apiKey, q: query, language: "fr" },
    });
    return response.data;
  } catch (error) {
    console.error("❌ Erreur AccuWeather (searchLocation):", error.message);
    throw new Error("Impossible de trouver la localisation demandée");
  }
};

/**
 * 🔹 Récupère la météo actuelle d’un lieu via son locationKey
 */
export const getCurrentConditions = async (locationKey) => {
  try {
    const response = await axios.get(
      `${baseUrl}/currentconditions/v1/${locationKey}`,
      {
        params: { apikey: apiKey, language: "fr", details: true },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Erreur AccuWeather (getCurrentConditions):", error.message);
    throw new Error("Impossible de récupérer les conditions actuelles");
  }
};

/**
 * 🔹 Récupère les prévisions sur 5 jours
 */
export const getFiveDayForecast = async (locationKey) => {
  try {
    const response = await axios.get(
      `${baseUrl}/forecasts/v1/daily/5day/${locationKey}`,
      {
        params: { apikey: apiKey, language: "fr", metric: true },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Erreur AccuWeather (getFiveDayForecast):", error.message);
    throw new Error("Impossible de récupérer les prévisions");
  }
};
