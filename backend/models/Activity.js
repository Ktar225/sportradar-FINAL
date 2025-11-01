import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: "Autre",
  },
  date: {
    type: String, // tu peux utiliser "Date" si tu veux un format ISO
  },
  time: {
    type: String,
  },
  duration: {
    type: String,
  },
});

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;
