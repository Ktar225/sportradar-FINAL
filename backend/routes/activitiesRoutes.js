import express from "express";
import Activity from "../models/Activity.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================================================
   ✅ PUBLIC — DISCOVER
   GET /api/activities
   -> toutes les activités publiées (visibles par tous)
========================================================= */
router.get("/", async (req, res) => {
  try {
    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .populate("coach", "firstName lastName email role");

    res.json(activities);
  } catch (err) {
    console.error("❌ GET /api/activities:", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

/* =========================================================
   ✅ COACH — LISTE SES ACTIVITÉS
   GET /api/activities/coach
========================================================= */
router.get("/coach", protect, async (req, res) => {
  try {
    if (req.user?.role !== "coach") {
      return res.status(403).json({ msg: "Accès refusé (coach uniquement)" });
    }

    const activities = await Activity.find({ coach: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(activities);
  } catch (err) {
    console.error("❌ GET /api/activities/coach:", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

/* =========================================================
   ✅ COACH — CREATE
   POST /api/activities
========================================================= */
router.post("/", protect, async (req, res) => {
  try {
    if (req.user?.role !== "coach") {
      return res.status(403).json({ msg: "Seuls les coachs peuvent publier" });
    }

    const { title, description, city, latitude, longitude, durationMin } =
      req.body;

    if (!title || !description || !city || !durationMin) {
      return res.status(400).json({
        msg: "Champs requis : title, description, city, durationMin",
      });
    }

    const activity = await Activity.create({
      title,
      description,
      city,
      latitude: latitude ?? null,
      longitude: longitude ?? null,
      durationMin,
      coach: req.user.id,
    });

    res.status(201).json(activity);
  } catch (err) {
    console.error("❌ POST /api/activities:", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

/* =========================================================
   ✅ COACH — DELETE (propriétaire)
   DELETE /api/activities/:id
========================================================= */
router.delete("/:id", protect, async (req, res) => {
  try {
    if (req.user?.role !== "coach") {
      return res.status(403).json({ msg: "Accès refusé (coach uniquement)" });
    }

    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ msg: "Activité introuvable" });
    }

    if (activity.coach.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Non autorisé" });
    }

    await activity.deleteOne();
    res.json({ msg: "Activité supprimée" });
  } catch (err) {
    console.error("❌ DELETE /api/activities/:id:", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

export default router;
