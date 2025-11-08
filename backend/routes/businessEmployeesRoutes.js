import express from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================================================
   ➕ 1. CRÉER UN EMPLOYÉ (réservé aux entreprises)
   ========================================================= */
router.post("/employees", protect, async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;

    // Vérification des droits
    if (!req.user.isBusinessUser) {
      return res
        .status(403)
        .json({ msg: "Accès refusé : réservé aux comptes entreprise." });
    }

    // Champs requis
    if (!firstName || !lastName || !email) {
      return res.status(400).json({ msg: "Tous les champs sont requis." });
    }

    // Vérifie si l'email existe déjà
    const existing = await User.findOne({ email });
    if (existing) {
      return res
        .status(400)
        .json({ msg: "Un utilisateur avec cet email existe déjà." });
    }

    // Génère un mot de passe temporaire
    const tempPassword = crypto.randomBytes(6).toString("base64url");
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    // Crée l'employé lié à l'entreprise
    const newEmployee = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      isBusinessUser: false,
      company: req.user._id, // 🔗 lien vers l’entreprise connectée
    });

    res.status(201).json({
      msg: "Employé ajouté avec succès.",
      user: {
        id: newEmployee._id,
        firstName: newEmployee.firstName,
        lastName: newEmployee.lastName,
        email: newEmployee.email,
        isBusinessUser: newEmployee.isBusinessUser,
        company: newEmployee.company,
      },
      tempPassword, // ⚠️ à retirer en production
    });
  } catch (err) {
    console.error("❌ Erreur création employé :", err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

/* =========================================================
   📋 2. OBTENIR TOUS LES EMPLOYÉS DE L’ENTREPRISE
   ========================================================= */
router.get("/employees", protect, async (req, res) => {
  try {
    if (!req.user.isBusinessUser) {
      return res
        .status(403)
        .json({ msg: "Accès refusé : réservé aux comptes entreprise." });
    }

    const employees = await User.find({ company: req.user._id }).select(
      "-password"
    );
    res.json(employees);
  } catch (err) {
    console.error("❌ Erreur récupération employés :", err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

/* =========================================================
   ❌ 3. SUPPRIMER UN EMPLOYÉ (optionnel)
   ========================================================= */
router.delete("/employees/:id", protect, async (req, res) => {
  try {
    if (!req.user.isBusinessUser) {
      return res
        .status(403)
        .json({ msg: "Accès refusé : réservé aux comptes entreprise." });
    }

    const employee = await User.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ msg: "Employé introuvable." });
    }

    // Vérifie que l’employé appartient bien à l’entreprise
    if (String(employee.company) !== String(req.user._id)) {
      return res
        .status(403)
        .json({ msg: "Cet employé n’appartient pas à votre entreprise." });
    }

    await employee.deleteOne();
    res.json({ msg: "Employé supprimé avec succès." });
  } catch (err) {
    console.error("❌ Erreur suppression employé :", err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

export default router;
