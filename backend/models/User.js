import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["patient", "admin", "doctor"], required: true, default: "patient" },
  specialty: { type: String, trim: true, default: "" },
  mustChangePassword: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
