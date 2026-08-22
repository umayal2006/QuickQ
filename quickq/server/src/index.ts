import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import { connectDB } from "./config/db";
import authRoutes from "./routes/auth.routes";
import menuRoutes from "./routes/menu.routes";
import counterRoutes from "./routes/counter.routes";
import orderRoutes from "./routes/order.routes";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "http://localhost:5173" },
});

app.set("io", io);

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "quickq-server" }));

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/counters", counterRoutes);
app.use("/api/orders", orderRoutes);

io.on("connection", (socket) => {
  console.log(`[quickq] socket connected: ${socket.id}`);
  socket.on("disconnect", () => console.log(`[quickq] socket disconnected: ${socket.id}`));
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => console.log(`[quickq] server listening on port ${PORT}`));
});
