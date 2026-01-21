import express from "express";
import Activity from "../models/Activity.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireCoach } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ Publier une activité (coach uniquement)
router.post("/", protect, requireCoach, async (req, res) => {
  const { title, description } = req.body;

  try {
    const activity = await Activity.create({
      title,
      description,
      createdBy: req.user.id,
      createdByRole: "coach",
    });

    res.status(201).json(activity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur création activité coach" });
  }
});

// ✅ Récupérer les activités du coach connecté
router.get("/", protect, requireCoach, async (req, res) => {
  const activities = await Activity.find({ createdBy: req.user.id });
  res.json(activities);
});

export default router;
