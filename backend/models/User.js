import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isBusinessUser: { type: Boolean, default: false },

  // ✅ Nouveau : rôle (user / business / admin)
  role: {
    type: String,
    enum: ['user', 'business', 'admin'],
    default: 'user',
  },

  // 🔹 Nouveau : lien vers l’entreprise (si c’est un employé)
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },

  goals: [String],

  badges: [
    {
      badge: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Badge',
      },
      unlocked: { type: Boolean, default: false },
      progress: { type: Number, default: 0 },
      unlockedAt: { type: Date },
    },
  ],

  stats: {
    completedActivities: { type: Number, default: 0 },
    totalHours: { type: Number, default: 0 },
    avgIntensity: { type: Number, default: 0 },
    activeStreak: { type: Number, default: 0 },
  },

  profilePicture: { type: String },
});

// ✅ Hash password before saving
userSchema.pre('save', async function (next) {
  // ✅ Auto-assign role for business accounts (sans casser l'existant)
  if (this.isBusinessUser && this.role === 'user') {
    this.role = 'business';
  }

  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const User = mongoose.model('User', userSchema);
export default User;
