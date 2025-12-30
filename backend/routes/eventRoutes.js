import express from "express";
import Event from "../models/Event.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

router.post("/", protect, async (req, res) => {
  const event = await Event.create({ ...req.body, userId: req.user.id });
  res.json(event);
});

router.delete("/:id", protect, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
