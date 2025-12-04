import express from "express";
import Product from "../models/Product.js";
import { authRequired, adminRequired } from "../middleware/auth.js";
const router = express.Router();
router.get("/", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});
router.get("/:id", async (req, res) => {
  const p = await Product.findById(req.params.id);
  res.json(p);
});
router.post("/", authRequired, adminRequired, async (req, res) => {
  const p = new Product(req.body);
  await p.save();
  res.json(p);
});
export default router;
