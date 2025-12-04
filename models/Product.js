import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  externalId: Number,
  title: String,
  description: String,
  image: String,
  category: String,
  priceUSD: Number,
  priceInr: Number,
  sizes: [String],
  reviews: [
    {
      name: String,
      rating: Number,
      text: String
    }
  ]
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
