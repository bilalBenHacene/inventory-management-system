import { Router } from "express";
import AuthMiddleware from "../middleware/AuthMiddleware.js";
import {
  getStockStatus,
  getTotals,
} from "../controllers/SummaryControllers.js";
const router = Router();
router.get("/totals", AuthMiddleware, getTotals);
router.get("/stock", AuthMiddleware, getStockStatus);
// router.post("/add", AuthMiddleware, addSupplier);
// router.put("/:id", AuthMiddleware, editSupplier);
// router.delete("/:id", AuthMiddleware, deleteSupplier);
export default router;
