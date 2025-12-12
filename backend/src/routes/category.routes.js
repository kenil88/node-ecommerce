import { Router } from "express";
import { adminAuth } from "../middleware/auth.middleware.js";
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

const router = Router();

// Create a new category (admin only)
router.post("/", adminAuth, createCategory);
// Get all categories
router.get("/", getCategories);
// Update a category (admin only)
router.put("/:id", adminAuth, updateCategory);
// Delete a category (admin only)
router.delete("/:id", adminAuth, deleteCategory);

export default router;
