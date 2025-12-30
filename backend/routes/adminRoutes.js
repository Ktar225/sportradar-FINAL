import express from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/isAdmin.js';

const router = express.Router();

// ✅ GET /api/admin/users
router.get('/users', protect, isAdmin, async (req, res) => {
  const users = await User.find().select('-password -__v');
  res.json(users);
});

export default router;
