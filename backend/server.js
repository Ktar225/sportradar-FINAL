import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import connectDB from "./Config/db.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import path from "path";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import activityRoutes from "./routes/activitiesRoutes.js";
import challengeRoutes from "./routes/challengesRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import badgeRoutes from "./routes/badgesRoutes.js";
import businessAuthRoutes from "./routes/businessAuthRoutes.js";
import businessDashboardRoutes from "./routes/businessDashboardRoutes.js";



// Charger les variables d'environnement
dotenv.config();
console.log("Clé OpenWeatherMap :", process.env.OPENWEATHER_API_KEY);
// Initialiser l'application Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging des requêtes (dev only)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Connexion à MongoDB puis lancement du serveur
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/challenges', challengeRoutes);
app.use('/api', weatherRoutes);
app.use('/api/badges', badgeRoutes);
app.use('/api/business/auth', businessAuthRoutes);
app.use('/api/business/dashboard', businessDashboardRoutes);

// Gestion des fichiers statiques en production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(path.dirname(new URL(import.meta.url).pathname), '../frontend/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(path.dirname(new URL(import.meta.url).pathname), '../frontend', 'build', 'index.html'));
  });
}

// Middleware de gestion d'erreurs
app.use(errorHandler);