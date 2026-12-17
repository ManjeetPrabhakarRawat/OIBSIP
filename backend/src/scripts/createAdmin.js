import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const {
  ADMIN_NAME = "CRUSTORA Admin",
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
} = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12) {
  console.error(
    "Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters) in backend/.env",
  );
  process.exit(1);
}
await connectDB();
const email = ADMIN_EMAIL.toLowerCase().trim();
const existing = await User.findOne({ email }).select("+password");
if (existing) {
  existing.name = ADMIN_NAME;
  existing.role = "admin";
  existing.password = await bcrypt.hash(ADMIN_PASSWORD, 12);
  existing.isActive = true;
  await existing.save();
  console.log(`Admin credentials updated for ${email}`);
} else {
  await User.create({
    name: ADMIN_NAME,
    email,
    password: await bcrypt.hash(ADMIN_PASSWORD, 12),
    role: "admin",
  });
  console.log(`Admin account created for ${email}`);
}
process.exit(0);
