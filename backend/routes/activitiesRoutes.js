import express from "express";
import Activity from "../models/Activity.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ Petit middleware local : autorise seulement certains rôles
 * (Si ton token ne contient pas role, on retombe sur "user")
 */
const requireRole = (allowed = []) => (req, res, next) => {
  const role = req.user?.role || "user";
  if (!allowed.includes(role)) {
    return res.status(403).json({ msg: "Accès refusé (rôle non autorisé)." });
  }
  next();
};

// @route   GET /api/activities
// @desc    Get current user's activities (user ou coach = ses propres activités)
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(activities);
  } catch (err) {
    console.error("❌ GET /activities :", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

// @route   POST /api/activities
// @desc    Coach publishes a new activity (ou admin)
// @access  Private (coach/admin)
router.post("/", protect, requireRole(["coach", "admin"]), async (req, res) => {
  try {
    /**
     * ✅ Compatibilité :
     * - ton front envoie: title, description
     * - ton ancien code attend: name, type, date, time, duration
     */
    const {
      title,
      description,
      name,
      type,
      date,
      time,
      duration,
      // si plus tard tu ajoutes:
      location,
      price,
    } = req.body;

    const activityName = (title || name || "").trim();

    if (!activityName) {
      return res.status(400).json({ msg: "Le titre est obligatoire." });
    }

    const newActivity = new Activity({
      user: req.user.id, // owner (coach)
      name: activityName, // ✅ on stocke dans name pour rester compatible avec ton modèle actuel
      description: (description || "").trim(), // ✅ si ton schema a description, sinon ça sera ignoré
      type: type || "other",
      date: date || null,
      time: time || null,
      duration: duration ?? null,
      location: location || undefined,
      price: price ?? undefined,
    });

    const saved = await newActivity.save();
    return res.status(201).json(saved);
  } catch (err) {
    console.error("❌ POST /activities :", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

// @route   DELETE /api/activities/:id
// @desc    Delete an activity (owner only)
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ msg: "Activity not found" });
    }

    if (activity.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    await Activity.findByIdAndDelete(req.params.id);
    res.json({ msg: "Activity removed" });
  } catch (err) {
    console.error("❌ DELETE /activities/:id :", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

export default router;
import { requireCoach } from "../middleware/authMiddleware.js";

/**
 * ✅ Publier une annonce coach
 * POST /api/activities/coach
 */
router.post("/coach", protect, requireCoach, async (req, res) => {
  const { title, description, location } = req.body;

  if (!title) return res.status(400).json({ msg: "Titre requis" });

  try {
    const activity = await Activity.create({
      kind: "coach",
      coach: req.user.id,
      title,
      description: description || "",
      location: location || "",
    });

    res.status(201).json(activity);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

/**
 * ✅ Liste des annonces du coach connecté
 * GET /api/activities/coach/mine
 */
router.get("/coach/mine", protect, requireCoach, async (req, res) => {
  try {
    const activities = await Activity.find({
      kind: "coach",
      coach: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(activities);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});