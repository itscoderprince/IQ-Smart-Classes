import mongoose, { Schema } from "mongoose";

const PlacementSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  company: { type: String, required: true },
  course: { type: String, required: true },
  imageUrl: { type: String, required: false },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Placement || mongoose.model("Placement", PlacementSchema);
