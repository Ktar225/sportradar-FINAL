import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    isBusinessUser: { type: Boolean, default: false },

    // ✅ Rôle : user / coach / business / admin
    role: {
      type: String,
      enum: ["user", "coach", "business", "admin"],
      default: "user",
    },

    // 🔹 Lien vers une entreprise (si employé)
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    goals: [String],

    badges: [
      {
        badge: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Badge",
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
  },
  { timestamps: true }
);

// ✅ Hash password before saving + auto role business si isBusinessUser
userSchema.pre("save", async function (next) {
  // ✅ Si compte entreprise => role=business (si pas déjà défini)
  if (this.isBusinessUser && this.role === "user") {
    this.role = "business";
  }

  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const User = mongoose.model("User", userSchema);
export default User;