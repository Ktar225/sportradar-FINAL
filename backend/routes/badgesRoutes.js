import express from "express";
import Badge from "../models/Badge.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/badges
// @desc    Récupère tous les badges disponibles
// @access  Privé (utilisateurs connectés)
router.get("/", protect, async (req, res) => {
  try {
    const badges = await Badge.find();
    res.json(badges);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
