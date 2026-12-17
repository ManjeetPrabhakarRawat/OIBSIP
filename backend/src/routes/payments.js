import { Router } from "express";
import crypto from "node:crypto";
import Razorpay from "razorpay";
import { protect } from "../middleware/auth.js";
import Order from "../models/Order.js";
const router = Router();
router.post("/create-order/:orderId", protect, async (req, res, next) => {
  try {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET)
      return res
        .status(503)
        .json({ message: "Online payments are not configured" });
    const order = await Order.findOne({
      _id: req.params.orderId,
      user: req.user._id,
      paymentMethod: "razorpay",
      paymentStatus: "pending",
    });
    if (!order)
      return res.status(404).json({ message: "Payable order not found" });
    const client = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    const rp = await client.orders.create({
      amount: Math.round(order.total * 100),
      currency: "INR",
      receipt: order.id,
    });
    res.json({
      keyId: process.env.RAZORPAY_KEY_ID,
      razorpayOrderId: rp.id,
      amount: rp.amount,
      currency: rp.currency,
    });
  } catch (e) {
    next(e);
  }
});
router.post("/verify", protect, async (req, res, next) => {
  try {
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;
    const order = await Order.findOne({
      _id: orderId,
      user: req.user._id,
      paymentStatus: "pending",
    });
    if (
      !order ||
      ![razorpay_order_id, razorpay_payment_id, razorpay_signature].every(
        (v) => typeof v === "string",
      )
    )
      return res
        .status(400)
        .json({ message: "Invalid payment verification request" });
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");
    const a = Buffer.from(expected),
      b = Buffer.from(razorpay_signature);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b))
      return res
        .status(400)
        .json({ message: "Payment signature verification failed" });
    order.paymentStatus = "paid";
    order.paymentId = razorpay_payment_id;
    await order.save();
    res.json({ message: "Payment verified", order });
  } catch (e) {
    next(e);
  }
});
export default router;
