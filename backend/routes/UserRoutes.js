import { Router } from "express";
import AuthMiddleware from "../middleware/AuthMiddleware.js";
import {
  addUser,
  deleteUser,
  editUser,
  getUsers,
} from "../controllers/UserController.js";
const router = Router();
router.get("/", AuthMiddleware, getUsers);
router.post("/add", AuthMiddleware, addUser);
router.put("/:id", AuthMiddleware, editUser);
router.delete("/:id", AuthMiddleware, deleteUser);
export default router;
