import mongoose, { Schema } from "mongoose";

const EnquirySchema = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: false },
  course: { type: String, required: false },
  message: { type: String, required: false },
  source: { type: String, default: "contact-page", enum: ["contact-page", "course-page", "home"] },
  status: { type: String, default: "new", enum: ["new", "contacted", "enrolled", "closed"] },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);
