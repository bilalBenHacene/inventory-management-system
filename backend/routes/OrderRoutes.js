import { Router } from "express";
import {
  addOrder,
  fetchOrderProducts,
  getOrders,
} from "../controllers/OrderController.js";
import AuthMiddleware from "../middleware/AuthMiddleware.js";

const router = Router();
router.get("/", AuthMiddleware, getOrders);
router.get("/products", AuthMiddleware, fetchOrderProducts);
router.post("/add", AuthMiddleware, addOrder);
// router.delete("/:id", AuthMiddleware, deleteProduct);
export default router;
