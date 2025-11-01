import mongoose from "mongoose";

const badgeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  icon: { type: String, default: "🏅" },
  points: { type: Number, default: 0 },
});

const Badge = mongoose.model("Badge", badgeSchema);
export default Badge;
