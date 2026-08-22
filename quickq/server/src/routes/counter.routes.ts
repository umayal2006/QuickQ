import { Router } from "express";
import { v4 as uuid } from "uuid";
import Counter from "../models/Counter";
import { requireAuth, requireRole } from "../middleware/auth";
import { buildCounterQrPayload, generateQrDataUrl } from "../utils/qr";

const router = Router();

// Admin: create a new counter/table and get back its printable QR.
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  const { label, location } = req.body;
  if (!label) return res.status(400).json({ message: "label is required" });

  const code = uuid().slice(0, 8);
  const counterDoc = await Counter.create({ label, location, code });
  const qrPayload = buildCounterQrPayload(code);
  const qrDataUrl = await generateQrDataUrl(qrPayload);
  res.status(201).json({ counter: counterDoc, qrPayload, qrDataUrl });
});

router.get("/", requireAuth, requireRole("admin"), async (_req, res) => {
  const counters = await Counter.find().sort({ createdAt: -1 });
  const withQr = await Promise.all(
    counters.map(async (c) => {
      const qrPayload = buildCounterQrPayload(c.code);
      const qrDataUrl = await generateQrDataUrl(qrPayload);
      return { counter: c, qrPayload, qrDataUrl };
    })
  );
  res.json(withQr);
});

// Public: resolve a scanned counter code to its display info.
router.get("/resolve/:code", async (req, res) => {
  const counter = await Counter.findOne({ code: req.params.code, isActive: true });
  if (!counter) return res.status(404).json({ message: "Invalid or inactive QR code" });
  res.json(counter);
});

export default router;
