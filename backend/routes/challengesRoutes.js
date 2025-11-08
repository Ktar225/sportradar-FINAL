import express from "express";
import { check, validationResult } from "express-validator";
import { protect } from "../middleware/authMiddleware.js";
import Challenge from "../models/Challenge.js";

const router = express.Router();

/* =========================================================
   📋 1. LISTER TOUS LES DÉFIS D’UNE ENTREPRISE
   ========================================================= */
router.get("/", protect, async (req, res) => {
  try {
    if (!req.user?.isBusinessUser) {
      return res.status(403).json({ msg: "Accès non autorisé" });
    }

    const challenges = await Challenge.find({ business: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(challenges);
  } catch (err) {
    console.error("❌ Erreur récupération défis :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

/* =========================================================
   ➕ 2. CRÉER UN NOUVEAU DÉFI
   ========================================================= */
router.post(
  "/",
  [
    protect,
    [
      check("name", "Le nom est requis").not().isEmpty(),
      check("goal", "L'objectif doit être un nombre").isNumeric(),
      check("unit", "L'unité est requise").not().isEmpty(),
      check("startDate", "Date de début requise").not().isEmpty(),
      check("endDate", "Date de fin requise").not().isEmpty(),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    if (!req.user?.isBusinessUser) {
      return res.status(403).json({ msg: "Accès non autorisé" });
    }

    try {
      const { name, description, goal, unit, startDate, endDate } = req.body;

      const newChallenge = await Challenge.create({
        business: req.user.id,
        name,
        description,
        goal,
        unit,
        startDate,
        endDate,
      });

      res.status(201).json({ msg: "Défi créé", challenge: newChallenge });
    } catch (err) {
      console.error("❌ Erreur création défi :", err.message);
      res.status(500).send("Erreur serveur");
    }
  }
);

/* =========================================================
   ✏️ 3. MODIFIER UN DÉFI EXISTANT
   ========================================================= */
router.put("/:id", protect, async (req, res) => {
  try {
    if (!req.user?.isBusinessUser) {
      return res.status(403).json({ msg: "Accès non autorisé" });
    }

    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ msg: "Défi introuvable" });
    }

    if (String(challenge.business) !== String(req.user.id)) {
      return res
        .status(403)
        .json({ msg: "Ce défi n'appartient pas à votre entreprise." });
    }

    const updates = req.body;
    const updated = await Challenge.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    res.json({ msg: "Défi mis à jour", challenge: updated });
  } catch (err) {
    console.error("❌ Erreur modification défi :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

/* =========================================================
   ❌ 4. SUPPRIMER UN DÉFI
   ========================================================= */
router.delete("/:id", protect, async (req, res) => {
  try {
    if (!req.user?.isBusinessUser) {
      return res.status(403).json({ msg: "Accès non autorisé" });
    }

    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ msg: "Défi introuvable" });
    }

    if (String(challenge.business) !== String(req.user.id)) {
      return res
        .status(403)
        .json({ msg: "Ce défi n'appartient pas à votre entreprise." });
    }

    await challenge.deleteOne();
    res.json({ msg: "Défi supprimé" });
  } catch (err) {
    console.error("❌ Erreur suppression défi :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

export default router;
