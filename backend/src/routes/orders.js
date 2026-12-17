import { Router } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
const statuses = [
  "Order Confirmed",
  "Preparing",
  "Baking",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];
router.post("/", protect, async (req, res, next) => {
  const session = await mongoose.startSession();
  try {
    const { items, address, paymentMethod = "cod" } = req.body;
    if (
      !Array.isArray(items) ||
      !items.length ||
      items.length > 20 ||
      typeof address !== "string" ||
      address.trim().length < 8
    )
      return res
        .status(400)
        .json({ message: "Valid items and delivery address required" });
    if (!["cod", "razorpay"].includes(paymentMethod))
      return res.status(400).json({ message: "Invalid payment method" });
    let created;
    await session.withTransaction(async () => {
      const normalized = [];
      let subtotal = 0;
      for (const line of items) {
        const qty = Number(line.quantity);
        if (
          !Number.isInteger(qty) ||
          qty < 1 ||
          qty > 10 ||
          !mongoose.isValidObjectId(line.productId)
        )
          throw Object.assign(new Error("Invalid cart item"), { status: 400 });
        const product = await Product.findOneAndUpdate(
          { _id: line.productId, available: true, stock: { $gte: qty } },
          { $inc: { stock: -qty } },
          { new: true, session },
        );
        if (!product)
          throw Object.assign(
            new Error("A product is unavailable or out of stock"),
            { status: 409 },
          );
        const price = Number(product.price);
        subtotal += price * qty;
        normalized.push({
          product: product._id,
          name: product.name,
          quantity: qty,
          unitPrice: price,
          image: product.image,
          size: String(line.size || "Regular").slice(0, 20),
        });
      }
      const deliveryFee = subtotal >= 499 ? 0 : 49;
      [created] = await Order.create(
        [
          {
            user: req.user._id,
            items: normalized,
            address: address.trim().slice(0, 500),
            subtotal,
            deliveryFee,
            total: subtotal + deliveryFee,
            paymentMethod,
            paymentStatus: paymentMethod === "cod" ? "pending" : "pending",
            statusHistory: [{ status: "Order Placed", by: "system" }],
          },
        ],
        { session },
      );
    });
    req.app.get("io")?.to(`order:${created.id}`).emit("order:update", {
      orderId: created.id,
      status: created.status,
    });
    res.status(201).json({ order: created });
  } catch (e) {
    next(e);
  } finally {
    await session.endSession();
  }
});
router.get("/mine", protect, async (req, res, next) => {
  try {
    res.json({
      orders: await Order.find({ user: req.user._id }).sort({ createdAt: -1 }),
    });
  } catch (e) {
    next(e);
  }
});
router.get("/:id", protect, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (
      String(order.user) !== String(req.user._id) &&
      req.user.role !== "admin"
    )
      return res.status(403).json({ message: "Access denied" });
    res.json({ order });
  } catch (e) {
    next(e);
  }
});
router.get("/admin/all", protect, adminOnly, async (req, res, next) => {
  try {
    res.json({
      orders: await Order.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .limit(200),
    });
  } catch (e) {
    next(e);
  }
});
router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!statuses.includes(status))
      return res.status(400).json({ message: "Invalid status" });
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        $set: { status },
        $push: { statusHistory: { status, by: req.user.id } },
      },
      { new: true, runValidators: true },
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    req.app.get("io")?.to(`order:${order.id}`).emit("order:update", {
      orderId: order.id,
      status,
      updatedAt: new Date(),
    });
    res.json({ order });
  } catch (e) {
    next(e);
  }
});
export default router;
