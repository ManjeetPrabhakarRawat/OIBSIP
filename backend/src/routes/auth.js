import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
const router = Router();
const schema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  email: z.string().email().max(254),
  password: z.string().min(8).max(72),
});
const tokenFor = (user) =>
  jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
router.post("/register", async (req, res, next) => {
  try {
    const data = schema
      .extend({ name: z.string().trim().min(2).max(80) })
      .parse(req.body);
    const email = data.email.toLowerCase();
    if (await User.exists({ email }))
      return res
        .status(409)
        .json({ message: "Unable to create account with those details" });
    const user = await User.create({
      name: data.name,
      email,
      password: await bcrypt.hash(data.password, 12),
    });
    res.status(201).json({
      token: tokenFor(user),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    next(e);
  }
});
router.post("/login", async (req, res, next) => {
  try {
    const data = schema.omit({ name: true }).parse(req.body);
    const user = await User.findOne({ email: data.email.toLowerCase() }).select(
      "+password",
    );
    if (
      !user ||
      !user.isActive ||
      user.role !== "customer" ||
      !(await bcrypt.compare(data.password, user.password))
    )
      return res.status(401).json({
        message:
          "Invalid customer credentials. Use the admin sign-in for administrators.",
      });
    res.json({
      token: tokenFor(user),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    next(e);
  }
});

router.post("/admin/login", async (req, res, next) => {
  try {
    const data = schema.omit({ name: true }).parse(req.body);
    const user = await User.findOne({ email: data.email.toLowerCase() }).select(
      "+password",
    );
    if (
      !user ||
      !user.isActive ||
      user.role !== "admin" ||
      !(await bcrypt.compare(data.password, user.password))
    )
      return res
        .status(401)
        .json({ message: "Invalid admin email or password" });
    res.json({
      token: tokenFor(user),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    next(e);
  }
});
router.get("/me", protect, (req, res) =>
  res.json({
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  }),
);
export default router;
