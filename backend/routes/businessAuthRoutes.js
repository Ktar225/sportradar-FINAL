import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// ✅ Inscription entreprise
router.post("/register", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "Cette entreprise est déjà enregistrée." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newBusiness = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      isBusinessUser: true, // 🔹 clé importante
    });

    await newBusiness.save();

    const token = jwt.sign(
      { id: newBusiness._id, isBusinessUser: true },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      msg: "Entreprise enregistrée avec succès.",
      token,
      user: {
        id: newBusiness._id,
        email: newBusiness.email,
        firstName: newBusiness.firstName,
        isBusinessUser: newBusiness.isBusinessUser,
      },
    });
  } catch (err) {
    console.error("Erreur serveur :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

// ✅ Connexion entreprise
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, isBusinessUser: true });
    if (!user) {
      return res.status(404).json({ msg: "Aucun compte entreprise trouvé." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Mot de passe incorrect." });
    }

    const token = jwt.sign(
      { id: user._id, isBusinessUser: true },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      msg: "Connexion réussie.",
      token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        isBusinessUser: true,
      },
    });
  } catch (err) {
    console.error("Erreur serveur :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

export default router;
