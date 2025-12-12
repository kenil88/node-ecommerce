import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import adminRoutes from "./src/routes/admin.routes.js";
import categoryRoutes from "./src/routes/category.routes.js";
import cors from "cors";

dotenv.config();

const app = express(); // ✅ MUST come before app.use()

// CORS FIX (correct placement)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON body
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/admin", adminRoutes);
app.use("/category", categoryRoutes);

// Default test route
app.get("/", (req, res) => {
  res.send("Ecommerce API Running...");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
