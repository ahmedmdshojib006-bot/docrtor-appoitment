import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.js";

export async function createDoctor(req, res) {
  try {
    const { name, email, specialty, temporaryPassword } = req.body;
    if (!name?.trim() || !email?.trim() || !specialty?.trim()) {
      return res.status(400).json({ message: "Name, email and specialty are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(409).json({ message: "This email is already registered." });
    }

    const tempPassword = temporaryPassword?.trim() || `Dr@${crypto.randomBytes(5).toString("hex")}A1`;
    if (tempPassword.length < 8) {
      return res.status(400).json({ message: "Temporary password must contain at least 8 characters." });
    }

    const doctor = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      specialty: specialty.trim(),
      password: await bcrypt.hash(tempPassword, 12),
      role: "doctor",
      mustChangePassword: true
    });

    // Return the temporary password exactly once so the admin can securely hand it to the doctor.
    return res.status(201).json({
      message: "Doctor account created. Share the temporary password securely.",
      doctor: {
        id: doctor._id, name: doctor.name, email: doctor.email,
        specialty: doctor.specialty, role: doctor.role,
        mustChangePassword: doctor.mustChangePassword
      },
      temporaryPassword: tempPassword
    });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "This email is already registered." });
    return res.status(500).json({ message: "Could not create doctor account." });
  }
}

export async function listDoctors(req, res) {
  const doctors = await User.find({ role: "doctor" })
    .select("name email specialty mustChangePassword createdAt")
    .sort({ createdAt: -1 });
  res.json({ doctors });
}
