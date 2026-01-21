import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // ✅ récupère role automatiquement
      req.user = await User.findById(decoded.user.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'Non autorisé, utilisateur introuvable' });
      }

      next();
    } catch (error) {
      console.error('Erreur de vérification du token:', error);
      return res.status(401).json({ message: 'Non autorisé, token invalide' });
    }
  } else {
    return res.status(401).json({ message: 'Non autorisé, pas de token' });
  }
};
export const requireCoach = (req, res, next) => {
  if (req.user.role !== "coach") {
    return res.status(403).json({ msg: "Accès réservé aux coachs" });
  }
  next();
};

