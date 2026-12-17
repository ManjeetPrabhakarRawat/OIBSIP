import "dotenv/config";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";
await connectDB();
const products = [
  [
    "Margherita Classic",
    "Fresh mozzarella, basil and tomato",
    "Classic",
    299,
    true,
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
  ],
  [
    "Farmhouse Feast",
    "Onion, capsicum, mushroom and olives",
    "Veg",
    399,
    true,
    "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900",
  ],
  [
    "Spicy Paneer",
    "Tandoori paneer, onion and spicy sauce",
    "Veg",
    429,
    true,
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
  ],
  [
    "Pepperoni Supreme",
    "Pepperoni, mozzarella and rich tomato sauce",
    "Non-Veg",
    499,
    false,
    "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900",
  ],
].map(([name, description, category, price, isVeg, image]) => ({
  name,
  description,
  category,
  price,
  isVeg,
  image,
  featured: true,
  stock: 100,
}));
await Product.deleteMany({ name: { $in: products.map((p) => p.name) } });
await Product.insertMany(products);
console.log("Seeded CRUSTORA menu");
process.exit(0);
