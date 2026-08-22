import { Router } from "express";
import MenuItem from "../models/MenuItem";
import { requireAuth, requireRole } from "../middleware/auth";

const router = Router();

// Public: anyone with the QR link can view the live menu.
router.get("/", async (_req, res) => {
  const items = await MenuItem.find().sort({ category: 1, name: 1 });
  res.json(items);
});

// Admin-only management.
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: "Could not create item", error: (err as Error).message });
  }
});

router.put("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const item = await MenuItem.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json({ message: "Deleted" });
});

router.patch("/:id/availability", requireAuth, requireRole("admin"), async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(
    req.params.id,
    { isAvailable: req.body.isAvailable },
    { new: true }
  );
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

export default router;
