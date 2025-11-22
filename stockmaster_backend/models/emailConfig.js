import mongoose from "mongoose";

const emailConfigSchema = new mongoose.Schema({
  smtpHost: { type: String, default: "" },
  smtpPort: { type: Number, default: 587 },
  smtpUser: { type: String, default: "" },
  smtpPass: { type: String, default: "" },
  fromEmail: { type: String, default: "" },
}, { timestamps: true });

// We'll store one document for email config; callers should use findOne()
export default mongoose.model("EmailConfig", emailConfigSchema);
