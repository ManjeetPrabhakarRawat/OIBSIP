import { Router } from "express";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.get("/", async (req, res, next) => {
  try {
    const filter = { available: true };
    if (req.query.category)
      filter.category = String(req.query.category).slice(0, 40);
    if (req.query.search)
      filter.$text = { $search: String(req.query.search).slice(0, 80) };
    res.json({
      products: await Product.find(filter)
        .sort({ featured: -1, createdAt: -1 })
        .limit(100),
    });
  } catch (e) {
    next(e);
  }
});
router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const {
      name,
      description,
      category,
      image,
      price,
      isVeg,
      stock,
      featured,
    } = req.body;
    if (!name || !Number.isFinite(Number(price)) || Number(price) < 1)
      return res.status(400).json({ message: "Valid name and price required" });
    const product = await Product.create({
      name,
      description,
      category,
      image,
      price: Number(price),
      isVeg: !!isVeg,
      stock: Math.max(0, Number(stock) || 0),
      featured: !!featured,
    });
    res.status(201).json({ product });
  } catch (e) {
    next(e);
  }
});
router.patch("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const allowed = [
      "name",
      "description",
      "category",
      "image",
      "price",
      "isVeg",
      "available",
      "stock",
      "featured",
      "sizes",
    ];
    const update = Object.fromEntries(
      Object.entries(req.body).filter(([k]) => allowed.includes(k)),
    );
    const product = await Product.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ product });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const p = await Product.findByIdAndUpdate(
      req.params.id,
      { available: false },
      { new: true },
    );
    if (!p) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product disabled" });
  } catch (e) {
    next(e);
  }
});
export default router;
