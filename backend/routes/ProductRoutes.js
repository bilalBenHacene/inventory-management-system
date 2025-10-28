import { Router } from "express";
import {
  addProduct,
  deleteProduct,
  editProduct,
  getProducts,
} from "../controllers/ProductController.js";
import AuthMiddleware from "../middleware/AuthMiddleware.js";

const router = Router();
router.get("/", AuthMiddleware, getProducts);
router.post("/add", AuthMiddleware, addProduct);
router.put("/:id", AuthMiddleware, editProduct);
router.delete("/:id", AuthMiddleware, deleteProduct);
export default router;
