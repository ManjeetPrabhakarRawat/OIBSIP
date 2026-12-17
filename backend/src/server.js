import "dotenv/config";
import http from "node:http";
import jwt from "jsonwebtoken";
import { Server } from "socket.io";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
const port = process.env.PORT || 5000;
await connectDB();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: (process.env.CLIENT_URL || "http://localhost:5173")
      .split(",")
      .map((x) => x.trim()),
    credentials: true,
  },
});
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.sub).select("_id role isActive");
    if (!user || !user.isActive) return next(new Error("Unauthorized"));
    socket.user = user;
    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});
io.on("connection", (socket) => {
  socket.on("order:subscribe", async (orderId) => {
    const mongoose = await import("mongoose");
    const Order = (await import("./models/Order.js")).default;
    if (
      typeof orderId !== "string" ||
      !mongoose.default.isValidObjectId(orderId)
    )
      return;
    const order = await Order.findById(orderId).select("user");
    if (
      order &&
      (String(order.user) === String(socket.user._id) ||
        socket.user.role === "admin")
    )
      socket.join(`order:${orderId}`);
  });
});
app.set("io", io);
server.listen(port, () => console.log(`CRUSTORA API listening on ${port}`));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
