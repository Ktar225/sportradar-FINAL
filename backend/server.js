process.on("uncaughtException", (err) => {
  console.error("💥 Erreur non interceptée :", err);
  console.error(err.stack);
});

import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

// ⚙️ Dossier Config avec un C majuscule
import connectDB from "./Config/db.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

// 🔹 Import des routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import activityRoutes from "./routes/activitiesRoutes.js";
import challengeRoutes from "./routes/challengesRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import badgeRoutes from "./routes/badgesRoutes.js";
import businessEmployeesRoutes from "./routes/businessEmployeesRoutes.js";
import businessDashboardRoutes from "./routes/businessDashboardRoutes.js";

// ====================================
// 🧩 Configuration de base
// ====================================
dotenv.config();

const app = express();

// --- PATCH Render : empêche les URL complètes dans app.use() ---
const normalizeMount = (raw) => {
  if (typeof raw !== "string") return raw;
  try {
    const url = new URL(raw, "http://example.com");
    return url.pathname || "/";
  } catch {
    return raw;
  }
};

const _origUse = app.use.bind(app);
app.use = (...args) => {
  if (typeof args[0] === "string" && /^https?:\/\//i.test(args[0])) {
    const old = args[0];
    args[0] = normalizeMount(args[0]);
    console.warn(`[Render Debug] Normalized mount "${old}" → "${args[0]}"`);
  }
  return _origUse(...args);
};

// ====================================
// ⚙️ Variables d’environnement
// ====================================
const PORT = process.env.PORT || 5000;

// Obtenir __dirname (utile pour servir le frontend en prod)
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

// ====================================
// ⚙️ Gestion du build React en production
// ====================================
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  // ✅ Middleware fallback : capture les routes non API pour le SPA
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api")) {
      return res.sendFile(
        path.resolve(__dirname, "../frontend", "dist", "index.html")
      );
    }
    next();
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
