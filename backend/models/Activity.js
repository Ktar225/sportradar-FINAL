import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    coach: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    // ⏭️ à venir plus tard
    date: Date,
    time: String,
    location: String,

  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);
