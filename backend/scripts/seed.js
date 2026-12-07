import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

async function upsertAccount({ name, email, password, role, specialty = "", mustChangePassword = false }) {
  const hashed = await bcrypt.hash(password, 12);
  await User.findOneAndUpdate(
    { email },
    { name, email, password: hashed, role, specialty, mustChangePassword },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );
}

async function seed() {
  try {
    await connectDB();
    await upsertAccount({
      name: "Clinic Administrator", email: "admin@clinic.test",
      password: "Demo@12345", role: "admin"
    });
    await upsertAccount({
      name: "Demo Patient One", email: "patient1@clinic.test",
      password: "Demo@12345", role: "patient"
    });
    await upsertAccount({
      name: "Demo Patient Two", email: "patient2@clinic.test",
      password: "Demo@12345", role: "patient"
    });
    await upsertAccount({
      name: "Dr. Demo", email: "doctor1@clinic.test",
      password: "Demo@12345", role: "doctor",
      specialty: "General Medicine", mustChangePassword: true
    });
    console.log("Seed complete. Demo accounts use password Demo@12345.");
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
seed();
