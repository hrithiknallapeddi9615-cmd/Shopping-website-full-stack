import mongoose from "mongoose";
const itemSchema = new mongoose.Schema({
  id: Number,
  title: String,
  image: String,
  size: String,
  qty: Number,
  priceInr: Number
}, { _id: false });
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [itemSchema],
  totalAmount: Number,
  paymentMethod: String,
  status: { type: String, default: "placed" }
}, { timestamps: true });
export default mongoose.model("Order", orderSchema);
