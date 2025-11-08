import axios from "axios";

const apiKey = process.env.OPENWEATHER_API_KEY;

/**
 * 🔹 Récupère la météo actuelle pour une latitude/longitude
 */
export const getCurrentWeather = async (lat, lon) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          lat,
          lon,
          appid: apiKey,
          units: "metric",
          lang: "fr",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Erreur API météo (getCurrentWeather):", error.message);
    throw new Error("Impossible de récupérer la météo actuelle");
  }
};

/**
 * 🔹 Récupère la prévision météo à 5 jours
 */
export const getForecast = async (lat, lon) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast`,
      {
        params: {
          lat,
          lon,
          appid: apiKey,
          units: "metric",
          lang: "fr",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Erreur API météo (getForecast):", error.message);
    throw new Error("Impossible de récupérer la prévision météo");
  }
};
