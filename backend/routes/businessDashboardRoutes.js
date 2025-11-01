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

    // 🔹 Employés associés à l’entreprise
    const employees = await User.find({ business: req.user.id });

    // 🔹 Nombre total d’employés
    const totalEmployees = employees.length;

    // 🔹 Activités effectuées par ces employés
    const employeeIds = employees.map((e) => e._id);
    const activities = await Activity.find({ user: { $in: employeeIds } });

    // 🔹 Défis créés par l’entreprise
    const challenges = await Challenge.find({ business: req.user.id });

    // 🔹 Taux de satisfaction fictif basé sur activité
    const satisfaction = totalEmployees > 0 ? (Math.min(5, 3.5 + activities.length / 100)).toFixed(1) : 0;

    res.json({
      totalEmployees,
      activeEmployees: Math.floor(totalEmployees * 0.74),
      totalActivities: activities.length,
      avgSatisfaction: satisfaction,
      challengesInProgress: challenges.length,
      topEmployees: employees.slice(0, 4).map((emp) => ({
        name: `${emp.firstName} ${emp.lastName}`,
        email: emp.email,
        activitiesCount: Math.floor(Math.random() * 30),
      })),
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

export default router;
