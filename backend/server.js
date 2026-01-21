process.on("uncaughtException", (err) => {
  console.error("💥 Erreur non interceptée :", err);
  console.error(err.stack);
});

import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

// ⚙️ Config DB
import connectDB from "./Config/db.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

// 🔹 Routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import activityRoutes from "./routes/activitiesRoutes.js";
import challengeRoutes from "./routes/challengesRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import badgeRoutes from "./routes/badgesRoutes.js";
import businessEmployeesRoutes from "./routes/businessEmployeesRoutes.js";
import businessDashboardRoutes from "./routes/businessDashboardRoutes.js";
import coachActivitiesRoutes from "./routes/coachActivitiesRoutes.js";

// ✅ AJOUT ADMIN
import adminRoutes from "./routes/adminRoutes.js";

// ====================================
// 🧩 Configuration de base
// ====================================
dotenv.config();
const app = express();

// ====================================
// ⚙️ Variables d’environnement
// ====================================
const PORT = process.env.PORT || 5000;

// Obtenir __dirname (ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ====================================
// 🧠 Middleware
// ====================================
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// ====================================
// 🌍 Connexion MongoDB
// ====================================
connectDB().then(() => {
  console.log("✅ Connexion MongoDB réussie");
});

// ====================================
// 📡 Routes API
// ====================================
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/badges", badgeRoutes);
app.use("/api/business", businessEmployeesRoutes);
app.use("/api/businessDashboard", businessDashboardRoutes);
app.use("/api/coach/activities", coachActivitiesRoutes);

// ✅ ROUTES ADMIN
app.use("/api/admin", adminRoutes);

// ====================================
// ⚙️ Build React en production
// ====================================
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  // Fallback SPA (React Router)
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
  });
}

// ====================================
// 🚨 Middleware d’erreurs global
// ====================================
app.use(errorHandler);

// ====================================
// 🚀 Lancement du serveur
// ====================================
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
