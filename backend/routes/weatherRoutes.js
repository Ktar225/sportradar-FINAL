import express from "express";
import { getCurrentWeather, getForecast } from "../services/openweatherService.js";

const router = express.Router();

// ✅ Route principale simplifiée
router.get("/", async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: "lat et lon requis" });
    }

    const current = await getCurrentWeather(lat, lon);
    const forecast = await getForecast(lat, lon);

    res.json({ current, forecast });
  } catch (error) {
    console.error("Erreur OpenWeatherMap :", error);
    res.status(500).json({
      error: "Erreur OpenWeatherMap",
      details: error.message,
    });
  }
});

export default router;
