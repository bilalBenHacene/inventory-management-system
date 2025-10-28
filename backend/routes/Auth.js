import { Router } from "express";
import { login } from "../controllers/AuthController.js";
const router = Router();
router.post("/login", login);
// router.post("/login", (req, res) => {
//   const { email, password } = req.body;
//   return res.json({ message: "Login success", user: { email, password } });
// });
export default router;
