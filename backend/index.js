// server.js

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./DB/connection.js";
import AuthRoutes from "./routes/Auth.js";
import CategoryRoutes from "./routes/CategoryRoutes.js";
import SupplierRoutes from "./routes/SupplierRoutes.js";
import ProductRoutes from "./routes/ProductRoutes.js";
import UserRoutes from "./routes/UserRoutes.js";
import OrderRoutes from "./routes/OrderRoutes.js";
import SummaryRoutes from "./routes/SummaryRoutes.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));
app.use("/api/auth", AuthRoutes);
app.use("/api/category", CategoryRoutes);
app.use("/api/supplier", SupplierRoutes);
app.use("/api/product", ProductRoutes);
app.use("/api/user", UserRoutes);
app.use("/api/order", OrderRoutes);
app.use("/api/summary", SummaryRoutes);

// Routes
// app.get("/", (req, res) => {
//   res.send("🚀 Express server is running!");
// });

// Start server
app.listen(PORT, () => {
  connectDB();
  console.log(`✅ Server started on http://localhost:${PORT}`);
});
