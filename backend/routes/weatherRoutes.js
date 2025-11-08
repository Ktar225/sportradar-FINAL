import express from "express";
import {
  getCurrentWeather,
  getForecast,
} from "../services/openweatherService.js";
import {
  searchLocation,
  getCurrentConditions,
  getFiveDayForecast,
} from "../services/accuweatherService.js";

const router = express.Router();

/**
 * 🌤️ Route : météo actuelle et prévisions via OpenWeather
 * Exemple : /api/weather/open?lat=48.8566&lon=2.3522
 */
router.get("/open", async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res
        .status(400)
        .json({ error: "Les paramètres lat et lon sont requis." });
    }

    const current = await getCurrentWeather(lat, lon);
    const forecast = await getForecast(lat, lon);

    res.json({ current, forecast });
  } catch (error) {
    console.error("❌ Erreur météo OpenWeather :", error.message);
    res
      .status(500)
      .json({ error: "Erreur lors de la récupération de la météo OpenWeather." });
  }
});

/**
 * 🌍 Route : recherche d'une ville via AccuWeather
 * Exemple : /api/weather/accu/search?query=Paris
 */
router.get("/accu/search", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ error: "Le paramètre query est requis." });
    }

    const results = await searchLocation(query);
    res.json(results);
  } catch (error) {
    console.error("❌ Erreur recherche AccuWeather :", error.message);
    res.status(500).json({
      error: "Erreur lors de la recherche de localisation AccuWeather.",
    });
  }
});

/**
 * ☀️ Route : conditions actuelles via AccuWeather
 * Exemple : /api/weather/accu/current?locationKey=623
 */
router.get("/accu/current", async (req, res) => {
  try {
    const { locationKey } = req.query;
    if (!locationKey) {
      return res
        .status(400)
        .json({ error: "Le paramètre locationKey est requis." });
    }

    const current = await getCurrentConditions(locationKey);
    res.json(current);
  } catch (error) {
    console.error("❌ Erreur conditions AccuWeather :", error.message);
    res
      .status(500)
      .json({ error: "Erreur lors de la récupération des conditions météo." });
  }
});

/**
 * 🌦️ Route : prévisions 5 jours via AccuWeather
 * Exemple : /api/weather/accu/forecast?locationKey=623
 */
router.get("/accu/forecast", async (req, res) => {
  try {
    const { locationKey } = req.query;
    if (!locationKey) {
      return res
        .status(400)
        .json({ error: "Le paramètre locationKey est requis." });
    }

    const forecast = await getFiveDayForecast(locationKey);
    res.json(forecast);
  } catch (error) {
    console.error("❌ Erreur prévisions AccuWeather :", error.message);
    res.status(500).json({
      error: "Erreur lors de la récupération des prévisions météo.",
    });
  }
});

export default router;
