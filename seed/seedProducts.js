import dotenv from "dotenv";
import fetch from "node-fetch";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
dotenv.config();
const API = "https://fakestoreapi.com/products";
const USD_TO_INR = 82;
const addExtras = (p) => {
  const sizes = p.category.includes("clothing") ? ["S","M","L","XL"] : [];
  const priceInr = Math.round(p.price * USD_TO_INR);
  return { ...p, sizes, priceInr };
};
const run = async () => {
  await connectDB();
  const res = await fetch(API);
  const arr = await res.json();
  await Product.deleteMany({});
  for (let p of arr) {
    const x = addExtras(p);
    await Product.create({
      externalId: x.id,
      title: x.title,
      description: x.description,
      image: x.image,
      category: x.category,
      priceUSD: x.price,
      priceInr: x.priceInr,
      sizes: x.sizes,
      reviews: []
    });
  }
  console.log("Seeded products");
  process.exit();
};

run();
