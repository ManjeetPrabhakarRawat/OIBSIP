import mongoose from "mongoose";
const itemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: String,
    size: String,
    quantity: { type: Number, min: 1 },
    unitPrice: Number,
    image: String,
  },
  { _id: false },
);
const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: [itemSchema],
    address: { type: String, required: true },
    subtotal: Number,
    deliveryFee: Number,
    total: Number,
    paymentMethod: { type: String, enum: ["cod", "razorpay"], default: "cod" },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    paymentId: String,
    status: {
      type: String,
      enum: [
        "Order Placed",
        "Order Confirmed",
        "Preparing",
        "Baking",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "Order Placed",
    },
    statusHistory: [
      { status: String, at: { type: Date, default: Date.now }, by: String },
    ],
  },
  { timestamps: true },
);
export default mongoose.model("Order", orderSchema);
