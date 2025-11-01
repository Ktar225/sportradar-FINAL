import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  deleteUserAccount,
  getUserStats,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import User from '../models/User.js';

const router = express.Router();

/* ============================================
   📄 PROFIL UTILISATEUR
============================================ */
router
  .route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

/* ============================================
   🗑️ SUPPRESSION DE COMPTE
============================================ */
router.delete('/:id', protect, deleteUserAccount);

/* ============================================
   📊 STATISTIQUES UTILISATEUR
============================================ */
router.get('/stats', protect, getUserStats);

/* ============================================
   🏅 BADGES UTILISATEUR
   Récupère tous les badges de l'utilisateur connecté
============================================ */
router.get('/badges', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('badges.badge');

    if (!user) {
      return res.status(404).json({ msg: 'Utilisateur non trouvé' });
    }

    res.json(user.badges || []);
  } catch (err) {
    console.error('Erreur récupération badges :', err.message);
    res.status(500).send('Erreur serveur');
  }
});

export default router;
