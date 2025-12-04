import express from "express";
import Order from "../models/Order.js";
import { authRequired, adminRequired } from "../middleware/auth.js";
const router = express.Router();
router.post("/add", authRequired, async (req, res) => {
  const { items, totalAmount, paymentMethod } = req.body;
  const order = new Order({
    user: req.user?._id,
    items,
    totalAmount,
    paymentMethod
  });
  await order.save();
  res.json({ success: true, order });
});
router.get("/my", authRequired, async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});
router.get("/", authRequired, adminRequired, async (req, res) => {
  const orders = await Order.find().populate("user", "email name");
  res.json(orders);
});
export default router;
