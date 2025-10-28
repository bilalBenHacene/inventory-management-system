import { Router } from "express";
import {
  addCategory,
  deleteCategory,
  editCategory,
  getCategories,
} from "../controllers/CategoryController.js";
import AuthMiddleware from "../middleware/AuthMiddleware.js";

const router = Router();
router.get("/", AuthMiddleware, getCategories);
router.post("/add", AuthMiddleware, addCategory);
router.put("/:id", AuthMiddleware, editCategory);
router.delete("/:id", AuthMiddleware, deleteCategory);
export default router;
