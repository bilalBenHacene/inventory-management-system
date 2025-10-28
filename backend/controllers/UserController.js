import User from "../models/User.js";
import { sendResponse } from "./ResponseHandler.js";
import bcrypt from "bcrypt";
export const addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const UserEmailExisted = await User.findOne({ email });
    if (UserEmailExisted)
      return sendResponse(res, "User email already used...", false, 400);

    const UserNameExisted = await User.findOne({ name });
    if (UserNameExisted)
      return sendResponse(res, "User name already exists...", false, 400);
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashPassword,
      address,
      role,
    });
    await newUser.save();
    return sendResponse(res, "User added seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Adding User: ${error.message}`,
      false,
      500
    );
  }
};

export const getUsers = async (req, res) => {
  try {
    const { search } = req.query;
    const query = { role: { $ne: "admin" } }; // exclude admins from the start

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    const users = await User.find(query).select("-password");

    return sendResponse(
      res,
      users.length === 0 && "There is no users to display ...",
      true,
      200,
      users
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Fetching Users: ${error.message}`,
      false,
      500
    );
  }
};

export const editUser = async (req, res) => {
  try {
    const { name, email, address, role } = req.body;
    const { id } = req.params;
    const UserIDExisted = await User.findById({ _id: id });
    if (!UserIDExisted)
      return sendResponse(res, "User not found...", false, 404);

    const userExisted = await User.findOne({ email, _id: { $ne: id } });
    // $ne = not equal → excludes the user being updated
    if (userExisted)
      return sendResponse(res, "User email already exists...", false, 400);

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, address, role },
      { new: true }
    ).select("-password -__v");
    const updatedUserInfo = {
      userID: updatedUser._id,
      name,
      email,
      address,
      role,
    };
    return sendResponse(
      res,
      "User updated seccessfully ...",
      true,
      200,
      updatedUserInfo
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Updated User: ${error.message}`,
      false,
      500
    );
  }
};
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userExisted = await User.findById({ _id: id });
    if (!userExisted) return sendResponse(res, "User not found...", false, 404);

    const deletedUser = await User.findByIdAndDelete({ _id: id });
    return sendResponse(res, "User deleted seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Deleted User: ${error.message}`,
      false,
      500
    );
  }
};
