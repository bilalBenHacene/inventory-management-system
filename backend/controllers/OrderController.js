import Category from "../models/Category.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { sendResponse } from "./ResponseHandler.js";
export const fetchOrderProducts = async (req, res) => {
  try {
    const { search, categoryID } = req.query;
    const query = {};
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    if (categoryID) {
      query.categoryID = categoryID;
    }
    const products = await Product.find(query)
      .populate("categoryID", "categoryName")
      .select("-__v");

    const categories = await Category.find();
    return sendResponse(
      res,
      products.length === 0 && "There is no products to display ...",
      true,
      200,
      { categories, products }
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Fetching Products: ${error.message}`,
      false,
      500
    );
  }
};
export const getOrders = async (req, res) => {
  try {
    const { search, userID, userRole } = req.query;
    const query = {};

    if (search) {
      const products = await Product.find({
        name: { $regex: search, $options: "i" },
      });
      const productIds = products.map((p) => p._id);
      query.productID = { $in: productIds };
    }
    if (userRole !== "admin") query.userID = userID;
    const orders = await Order.find(query)
      .populate({
        path: "productID",
        select: "name categoryID",
        populate: {
          path: "categoryID",
          select: "categoryName",
        },
      })
      .populate("userID", "name")
      .sort({ orderDate: -1 });

    return sendResponse(
      res,
      orders.length === 0 && "There is no orders to display ...",
      true,
      200,
      { orders }
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Fetching Products: ${error.message}`,
      false,
      500
    );
  }
};
export const addOrder = async (req, res) => {
  try {
    const { productID, userID, qty } = req.body;
    const productIDExisted = await Product.findById({ _id: productID });
    if (!productIDExisted)
      return sendResponse(res, "Order product not found...", false, 404);

    // const ProductExisted = await Product.findOne({ name });
    const currentStock = parseInt(productIDExisted.stock, 10);
    if (currentStock < qty) {
      return sendResponse(
        res,
        `Not enough stock available. Only ${currentStock} left.`,
        false,
        400
      );
    }
    // const supplierIDExisted = await Supplier.findById({ _id: supplierID });
    // if (!supplierIDExisted)
    //   return sendResponse(res, "Product supplier not found...", false, 404);
    const totalPrice = parseFloat(productIDExisted.price) * qty;

    // ✅ Create the order
    const newOrder = await Order.create({
      productID,
      userID,
      qty,
      totalPrice,
    });
    // ✅ Update product stock
    productIDExisted.stock = currentStock - qty;
    await productIDExisted.save();

    // ✅ Populate user & product for the response
    // const populatedOrder = await newOrder.populate([
    //   { path: "userID", select: "name" },
    //   { path: "productID", select: "name price stock" },
    // ]);
    // const populatedOrder = await newOrder.populate([
    //   { path: "userID", select: "name" },
    //   { path: "productID", select: "name price stock" },
    // ]);
    return sendResponse(res, "Order added seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Adding Order: ${error.message}`,
      false,
      500
    );
  }
};
