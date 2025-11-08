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

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "Un compte avec cet email existe déjà." });
    }

    // ✅ Laisse le modèle User.js hacher le mot de passe automatiquement
    const newUser = new User({
      firstName,
      lastName,
      email,
      password,
      isBusinessUser: !!isBusinessUser, // assure qu'on a bien un booléen
    });

    await newUser.save();

    // ✅ Création du token JWT
    const payload = {
      user: {
        id: newUser.id,
        isBusinessUser: newUser.isBusinessUser,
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

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Identifiants invalides (email non trouvé)." });
    }

    // Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Identifiants invalides (mot de passe incorrect)." });
    }

    // Vérifier le type de compte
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

      console.log(`✅ [LOGIN] Connexion réussie : ${email} (${user.isBusinessUser ? "Entreprise" : "Utilisateur"})`);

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
