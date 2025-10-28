import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import { sendResponse } from "./ResponseHandler.js";
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return sendResponse(res, "Invalid email or password", false, 404);
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendResponse(res, "Invalid credentials", false, 401);
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );
    return sendResponse(res, "login successful", true, 200, {
      token: token,
      user: {
        userID: user._id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("LOGIN ERROR: ", error.message);
    return sendResponse(res, "Internal server error", false, 500);
  }
};
