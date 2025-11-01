import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer')) {
    try {
      // Récupérer le token
      token = req.headers.authorization.split(' ')[1];

      // Vérifier le token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Récupérer l'utilisateur sans le password
      req.user = await User.findById(decoded.user.id).select('-password');
      return next(); // <- N'oublie pas le return
    } catch (error) {
      console.error('Erreur de vérification du token:', error);
      return res.status(401).json({ message: 'Non autorisé, token invalide' });
    }
  }

  // Token manquant
  return res.status(401).json({ message: 'Non autorisé, pas de token' });
};
