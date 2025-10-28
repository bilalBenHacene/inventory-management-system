// THE ADMIN CAN USE THIS FILE TO CREATE CUSTOMERS ACCOUNT
import bcrypt from "bcrypt";
import User from "./models/User.js";
import connectDB from "./DB/connection.js";
const register = async () => {
  try {
    connectDB();
    // admin password : admin
    const hashPassword = await bcrypt.hash("admin", 10);
    const newUser = new User({
      name: "admin",
      email: "admin@gmail.com",
      password: hashPassword,
      address: "admin address",
      role: "admin",
    });
    await newUser.save();
    console.log("Admin user created successfully..");
  } catch (error) {
    console.log("REGISTERING ERROR: ", error.message);
  }
};
register();
