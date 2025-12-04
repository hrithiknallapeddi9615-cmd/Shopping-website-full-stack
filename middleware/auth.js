import jwt from "jsonwebtoken";
import User from "../models/User.js";
export const authRequired = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "No token" });
  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-passwordHash");
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};
export const adminRequired = (req, res, next) => {
  if (!req.user?.isAdmin) return res.status(403).json({ error: "Admin only" });
  next();
};
