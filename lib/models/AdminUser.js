import mongoose, { Schema } from "mongoose";

const AdminUserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Avoid OverwriteModelError in Next.js development
export default mongoose.models.AdminUser || mongoose.model("AdminUser", AdminUserSchema);
