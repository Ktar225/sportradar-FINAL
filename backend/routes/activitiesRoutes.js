import express from "express";
import Activity from "../models/Activity.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ Autorisation par rôle
 */
const requireRole = (allowed = []) => (req, res, next) => {
  const role = req.user?.role || "user";
  if (!allowed.includes(role)) {
    return res.status(403).json({ msg: "Accès refusé (rôle non autorisé)." });
  }
  next();
};

/**
 * ✅ PUBLIC — pour DISCOVER
 * GET /api/activities/public
 */
router.get("/public", async (req, res) => {
  try {
    const activities = await Activity.find({ isPublic: true })
      .populate("user", "firstName lastName role isBusinessUser")
      .sort({ createdAt: -1 });

    res.json(activities);
  } catch (err) {
    console.error("❌ GET /activities/public :", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

/**
 * ✅ PRIVATE — activités du user connecté (coach => ses publications)
 * GET /api/activities
 */
router.get("/", protect, async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(activities);
  } catch (err) {
    console.error("❌ GET /activities :", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

/**
 * ✅ COACH/ADMIN — publier une activité
 * POST /api/activities
 */
router.post("/", protect, requireRole(["coach", "admin"]), async (req, res) => {
  try {
    const { title, description, name, type, date, time, duration } = req.body;

    const activityName = (title || name || "").trim();
    if (!activityName) {
      return res.status(400).json({ msg: "Le titre est obligatoire." });
    }

    const newActivity = new Activity({
      user: req.user.id,
      name: activityName,
      description: (description || "").trim(),
      type: type || "other",
      date: date || null,
      time: time || null,
      duration: duration || null,
      isPublic: true,
    });

    const saved = await newActivity.save();
    return res.status(201).json(saved);
  } catch (err) {
    console.error("❌ POST /activities :", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
});

/**
 * ✅ DELETE owner
 * DELETE /api/activities/:id
 */
router.delete("/:id", protect, async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) return res.status(404).json({ msg: "Activity not found" });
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
