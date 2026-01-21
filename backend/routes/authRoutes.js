import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

/* -------------------- 🔹 INSCRIPTION -------------------- */
router.post("/register", async (req, res) => {
  const { firstName, lastName, email, password, isBusinessUser, role } = req.body;

  try {
    console.log("📩 [REGISTER] Données reçues :", req.body);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "Un compte avec cet email existe déjà." });
    }

    // ✅ Rôle final : priorité au role (coach), sinon business, sinon user
    const finalRole = role || (isBusinessUser ? "business" : "user");

    const newUser = new User({
      firstName,
      lastName,
      email,
      password,
      isBusinessUser: !!isBusinessUser,
      role: finalRole, // ✅ IMPORTANT
    });

    await newUser.save();

    const payload = {
      user: {
        id: newUser.id,
        isBusinessUser: newUser.isBusinessUser,
        role: newUser.role,
      },
    };

    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5d" }, (err, token) => {
      if (err) throw err;

      console.log(
        `✅ [REGISTER] Compte créé : ${newUser.email} (role=${newUser.role})`
      );

      res.json({
        token,
        user: {
          id: newUser.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          isBusinessUser: newUser.isBusinessUser,
          role: newUser.role,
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

    // ✅ Admin ne subit pas les checks
    const isAdmin = user.role === "admin";

    // ✅ Coach = espace “user” (donc autorisé si isBusinessLogin = false)
    const isCoach = user.role === "coach";

    if (!isAdmin) {
      // Si on tente "Connexion entreprise"
      if (isBusinessLogin) {
        if (user.role !== "business" && !user.isBusinessUser) {
          return res.status(403).json({ msg: "Ce compte n'est pas un compte entreprise." });
        }
      } else {
        // Connexion utilisateur (user/coach)
        if (user.role === "business" || user.isBusinessUser) {
          return res.status(403).json({ msg: "Ce compte est réservé à un espace entreprise." });
        }
      }
    }

    const payload = {
      user: {
        id: user.id,
        isBusinessUser: user.isBusinessUser,
        role: user.role,
      },
    };

    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5d" }, (err, token) => {
      if (err) throw err;

      console.log(`✅ [LOGIN] Connexion réussie : ${email} (role=${user.role})`);

      res.json({
        token,
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          isBusinessUser: user.isBusinessUser,
          role: user.role,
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