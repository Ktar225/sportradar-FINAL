import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    // ✅ activité perso (dashboard user)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // ✅ annonce coach
    coach: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // ✅ type d’activité
    kind: {
      type: String,
      enum: ["user", "coach"],
      required: true,
    },

    // ✅ champs communs
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },

    // ✅ pour user planning (déjà chez toi)
    type: { type: String, default: "other" },
    date: { type: String },
    time: { type: String },
    duration: { type: Number, default: 60 },

    // ✅ pour coach (future réservation)
    location: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);