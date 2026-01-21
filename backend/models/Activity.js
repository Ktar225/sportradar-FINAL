import mongoose from "mongoose";

const ActivitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },

    // 🔹 Créateur (user ou coach)
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🔹 Pour savoir si c’est une annonce coach
    createdByRole: {
      type: String,
      enum: ["user", "coach"],
      required: true,
    },

    // (pour plus tard)
    date: Date,
    time: String,
    location: String,
  },
  { timestamps: true }
);

export default mongoose.model("Activity", ActivitySchema);
