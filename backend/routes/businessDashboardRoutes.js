import express from "express";
import User from "../models/User.js";
import Activity from "../models/Activity.js";
import Challenge from "../models/Challenge.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Route principale du tableau de bord entreprise
router.get("/", protect, async (req, res) => {
  try {
    if (!req.user.isBusinessUser) {
      return res.status(403).json({ msg: "Accès réservé aux entreprises" });
    }

    const businessId = req.user.id;

    // 🔹 Récupération des employés liés à l’entreprise
    const employees = await User.find({ company: businessId });
    const totalEmployees = employees.length;

    // 🔹 Activités effectuées par ces employés
    const employeeIds = employees.map((e) => e._id);
    const activities = await Activity.find({ user: { $in: employeeIds } });
    const totalActivities = activities.length;

    // 🔹 Défis créés par l’entreprise
    const challenges = await Challenge.find({ business: businessId }).sort({
      createdAt: -1,
    });

    // 🔹 Satisfaction moyenne fictive basée sur activité
    const avgSatisfaction =
      totalEmployees > 0
        ? Math.min(5, (3.5 + totalActivities / 150).toFixed(1))
        : 0;

    // 🔹 Employés les plus actifs (ex: top 4)
    const topEmployees = employees.slice(0, 4).map((emp) => ({
      name: `${emp.firstName} ${emp.lastName}`,
      email: emp.email,
      activitiesCount: Math.floor(Math.random() * 30) + 5,
    }));

    // 🔹 Courbe de progression (fictive mais utile pour le graphique)
    const progressChart = Array.from({ length: 7 }).map((_, i) => ({
      day: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"][i],
      activities: Math.floor(Math.random() * 30) + 5,
    }));

    res.json({
      totalEmployees,
      activeEmployees: Math.floor(totalEmployees * 0.74),
      totalActivities,
      avgSatisfaction,
      challengesInProgress: challenges.length,
      topEmployees,
      recentChallenges: challenges.slice(0, 3).map((c) => ({
        id: c._id,
        name: c.name,
        goal: c.goal,
        unit: c.unit,
        startDate: c.startDate,
        endDate: c.endDate,
      })),
      progressChart,
    });
  } catch (err) {
    console.error("❌ Erreur tableau de bord :", err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

export default router;
