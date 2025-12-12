import { Router } from "express";
import { adminLogin } from "../controllers/admin.controller.js";
import { adminAuth } from "../middleware/auth.middleware.js";

const router = Router();

// Admin login route
router.post("/login", adminLogin);

//Protected test route
router.get("/dashboard", adminAuth, (req, res) => {
  res.json({ message: "Welcome to the admin dashboard!" });
});

export default router;
