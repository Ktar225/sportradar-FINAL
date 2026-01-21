import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // owner (coach/user)
    },

    // ✅ ancien champ (on le garde)
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // ✅ nouveau : description affichable côté coach + discover
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 2000,
    },

    type: {
      type: String,
      default: "other",
    },

    // ✅ créneaux (pour l’instant strings, on pourra passer en Date plus tard)
    date: { type: String, default: null },
    time: { type: String, default: null },

    duration: { type: String, default: null },

    // ✅ publié / visible dans Discover
    isPublic: { type: Boolean, default: true },

    // (optionnel plus tard)
    // location: { type: String, default: "" },
    // price: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Activity = mongoose.model("Activity", activitySchema);
export default Activity;
