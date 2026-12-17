import mongoose from "mongoose";
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: { type: String, default: "Classic" },
    image: { type: String, default: "" },
    price: { type: Number, required: true, min: 1 },
    sizes: [{ name: String, price: { type: Number, min: 1 } }],
    isVeg: { type: Boolean, default: true },
    available: { type: Boolean, default: true },
    stock: { type: Number, default: 100, min: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);
productSchema.index({ name: "text", description: "text" });
export default mongoose.model("Product", productSchema);
