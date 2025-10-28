import { Router } from "express";
import AuthMiddleware from "../middleware/AuthMiddleware.js";
import {
  addSupplier,
  deleteSupplier,
  editSupplier,
  getSuppliers,
} from "../controllers/SupplierController.js";
const router = Router();
router.get("/", AuthMiddleware, getSuppliers);
router.post("/add", AuthMiddleware, addSupplier);
router.put("/:id", AuthMiddleware, editSupplier);
router.delete("/:id", AuthMiddleware, deleteSupplier);
export default router;
