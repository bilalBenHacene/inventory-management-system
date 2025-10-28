import { sendResponse } from "../controllers/ResponseHandler.js";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const AuthMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    if (!token) return sendResponse(res, "No token provided ...", false, 401);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) return sendResponse(res, "Invalid token ...", false, 401);

    const user = await User.findById({ _id: decoded.id });
    if (!user) return sendResponse(res, "User not found ...", false, 401);

    req.user = user;
    next();
  } catch (error) {
    return sendResponse(
      res,
      `Internal Server Middleware Error :${error.message}`,
      false,
      500
    );
  }
};

export default AuthMiddleware;
