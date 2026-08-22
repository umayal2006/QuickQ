import { Router } from "express";
import { v4 as uuid } from "uuid";
import Order, { OrderStatus } from "../models/Order";
import MenuItem from "../models/MenuItem";
import Counter from "../models/Counter";
import { generateOrderId } from "../utils/generateOrderId";
import { requireAuth, requireRole } from "../middleware/auth";

const router = Router();

const STATUS_FLOW: OrderStatus[] = ["NEW", "ACCEPTED", "PREPARING", "READY", "COMPLETED"];

// Place an order. Security-critical: the client only sends menuItem IDs and
// quantities. Price and availability are always re-fetched from the DB here
// so a tampered client request can never change what gets billed.
router.post("/", async (req, res) => {
  try {
    const { counterCode, customerName, items } = req.body as {
      counterCode: string;
      customerName?: string;
      items: { menuItemId: string; quantity: number }[];
    };

    if (!counterCode || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "counterCode and at least one item are required" });
    }

    const counter = await Counter.findOne({ code: counterCode, isActive: true });
    if (!counter) return res.status(404).json({ message: "Invalid or inactive counter QR" });

    const menuItemIds = items.map((i) => i.menuItemId);
    const menuItems = await MenuItem.find({ _id: { $in: menuItemIds } });
    const menuItemMap = new Map(menuItems.map((m) => [m.id, m]));

    const orderItems = items.map((i) => {
      const menuItem = menuItemMap.get(i.menuItemId);
      if (!menuItem || !menuItem.isAvailable) {
        throw new Error(`Item unavailable: ${i.menuItemId}`);
      }
      if (i.quantity < 1) throw new Error("Quantity must be at least 1");
      return {
        menuItem: menuItem.id,
        name: menuItem.name,
        price: menuItem.price, // server-side authoritative price
        quantity: i.quantity,
      };
    });

    const totalAmount = orderItems.reduce((sum, it) => sum + it.price * it.quantity, 0);

    const order = await Order.create({
      orderId: generateOrderId(),
      orderToken: uuid(),
      counter: counter.id,
      customerName: customerName || "Guest",
      items: orderItems,
      totalAmount,
      status: "NEW",
      paymentStatus: "PENDING",
    });

    const io = req.app.get("io");
    io.emit("order:new", order);

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
});

// Simulated payment confirmation (swap for a real gateway webhook later).
router.post("/:orderId/pay", async (req, res) => {
  const order = await Order.findOneAndUpdate(
    { orderId: req.params.orderId },
    { paymentStatus: "PAID" },
    { new: true }
  );
  if (!order) return res.status(404).json({ message: "Order not found" });

  const io = req.app.get("io");
  io.emit("order:updated", order);
  res.json(order);
});

// Public: customer polls/looks up their own order by ID for status tracking.
router.get("/:orderId", async (req, res) => {
  const order = await Order.findOne({ orderId: req.params.orderId });
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
});

// Staff/Admin: full live queue.
router.get("/", requireAuth, requireRole("admin", "staff"), async (_req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }).limit(200);
  res.json(orders);
});

// Staff/Admin: advance order status through the fixed pipeline.
router.patch("/:orderId/status", requireAuth, requireRole("admin", "staff"), async (req, res) => {
  const { status } = req.body as { status: OrderStatus };
  if (!STATUS_FLOW.includes(status) && status !== "CANCELLED") {
    return res.status(400).json({ message: "Invalid status" });
  }
  const order = await Order.findOneAndUpdate(
    { orderId: req.params.orderId },
    { status },
    { new: true }
  );
  if (!order) return res.status(404).json({ message: "Order not found" });

  const io = req.app.get("io");
  io.emit("order:updated", order);
  res.json(order);
});

// Staff: one-time validation at collection. The same order token can never
// be validated twice, which is what blocks a reused screenshot or a stale
// bill from being honoured a second time at the counter.
router.post("/:orderId/validate", requireAuth, requireRole("admin", "staff"), async (req, res) => {
  const order = await Order.findOne({ orderId: req.params.orderId });
  if (!order) return res.status(404).json({ message: "Order not found" });

  if (order.isValidated) {
    return res.status(409).json({ message: "This order has already been collected and validated" });
  }
  if (order.paymentStatus !== "PAID") {
    return res.status(402).json({ message: "Order is not paid yet" });
  }

  order.isValidated = true;
  order.validatedAt = new Date();
  order.status = "COMPLETED";
  await order.save();

  const io = req.app.get("io");
  io.emit("order:updated", order);
  res.json(order);
});

export default router;
