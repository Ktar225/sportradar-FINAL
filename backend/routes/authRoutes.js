import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

/* -------------------- 🔹 INSCRIPTION -------------------- */
router.post("/register", async (req, res) => {
  const { firstName, lastName, email, password, isBusinessUser } = req.body;

  try {
    console.log("📩 [REGISTER] Données reçues :", req.body);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "Un compte avec cet email existe déjà." });
    }

    const newUser = new User({
      firstName,
      lastName,
      email,
      password,
      isBusinessUser: !!isBusinessUser,
    });

    await newUser.save();

    const payload = {
      user: {
        id: newUser.id,
        isBusinessUser: newUser.isBusinessUser,
        role: newUser.role, // ✅ AJOUT
      },
    };

    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5d" }, (err, token) => {
      if (err) throw err;

      console.log(`✅ [REGISTER] Compte créé : ${newUser.email} (${newUser.isBusinessUser ? "Entreprise" : "Utilisateur"})`);

      res.json({
        token,
        user: {
          id: newUser.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          isBusinessUser: newUser.isBusinessUser,
          role: newUser.role, // ✅ AJOUT
        },
      });
    });
  } catch (err) {
    console.error("❌ Erreur inscription :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

/* -------------------- 🔹 CONNEXION -------------------- */
router.post("/login", async (req, res) => {
  const { email, password, isBusinessLogin } = req.body;

  try {
    console.log("📩 [LOGIN] Données reçues :", req.body);

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Identifiants invalides (email non trouvé)." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Identifiants invalides (mot de passe incorrect)." });
    }

    // ✅ Admin peut se connecter sans être bloqué par les checks business/user
    const isAdmin = user.role === "admin";

    if (!isAdmin) {
      if (isBusinessLogin && !user.isBusinessUser) {
        return res.status(403).json({ msg: "Ce compte est réservé à un espace utilisateur." });
      }

      if (!isBusinessLogin && user.isBusinessUser) {
        return res.status(403).json({ msg: "Ce compte est réservé à un espace entreprise." });
      }
    }

    const payload = {
      user: {
        id: user.id,
        isBusinessUser: user.isBusinessUser,
        role: user.role, // ✅ AJOUT
      },
    };

    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5d" }, (err, token) => {
      if (err) throw err;

      console.log(`✅ [LOGIN] Connexion réussie : ${email} (${user.isBusinessUser ? "Entreprise" : "Utilisateur"})`);

      res.json({
        token,
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          isBusinessUser: user.isBusinessUser,
          role: user.role, // ✅ AJOUT
        },
      });
    });
  } catch (err) {
    console.error("❌ Erreur connexion :", err.message);
    res.status(500).send("Erreur serveur");
  }
});

/* -------------------- 🔹 ROUTE DE VÉRIFICATION (auth/me) -------------------- */
router.get("/me", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "Aucun token fourni." });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.user.id).select("-password");
    if (!user) return res.status(404).json({ msg: "Utilisateur non trouvé." });

    res.json(user);
  } catch (err) {
    console.error("❌ Erreur /auth/me :", err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

export default router;
