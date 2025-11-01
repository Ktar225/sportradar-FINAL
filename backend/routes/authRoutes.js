import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

/* -------------------- 🔹 INSCRIPTION -------------------- */
router.post("/register", async (req, res) => {
  const { firstName, lastName, email, password, isBusinessUser } = req.body;

  try {
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "Un compte avec cet email existe déjà." });
    }

    // ✅ Hachage du mot de passe
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      isBusinessUser,
    });

    await newUser.save();

    // ✅ Création du token
    const payload = {
      user: {
        id: newUser.id,
        isBusinessUser: newUser.isBusinessUser,
      },
    };

    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5d" }, (err, token) => {
      if (err) throw err;

      res.json({
        token,
        user: {
          id: newUser.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          isBusinessUser: newUser.isBusinessUser,
        },
      });
    });
  } catch (err) {
    console.error("Erreur inscription :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

/* -------------------- 🔹 CONNEXION -------------------- */
router.post("/login", async (req, res) => {
  const { email, password, isBusinessLogin } = req.body; // 🔹 on récupère le type de connexion

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Identifiants invalides." });

    // ✅ Vérifier la correspondance du mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Identifiants invalides." });

    // ✅ Vérifier le type de compte
    if (isBusinessLogin && !user.isBusinessUser) {
      return res.status(403).json({ msg: "Ce compte est réservé à un espace utilisateur." });
    }

    if (!isBusinessLogin && user.isBusinessUser) {
      return res.status(403).json({ msg: "Ce compte est réservé à un espace entreprise." });
    }

    // ✅ Création du token JWT
    const payload = {
      user: {
        id: user.id,
        isBusinessUser: user.isBusinessUser,
      },
    };

    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5d" }, (err, token) => {
      if (err) throw err;

      res.json({
        token,
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          isBusinessUser: user.isBusinessUser,
        },
      });
    });
  } catch (err) {
    console.error("Erreur connexion :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

export default router;
