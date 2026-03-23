import mongoose, { Schema } from "mongoose";

const BatchSchema = new Schema(
  {
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    startDate: { type: Date, required: true },
    timing: { type: String, required: true },
    mode: { type: String, default: "Offline", enum: ["Offline", "Online", "Hybrid"] },
    seats: { type: Number, default: 20 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Batch || mongoose.model("Batch", BatchSchema);
