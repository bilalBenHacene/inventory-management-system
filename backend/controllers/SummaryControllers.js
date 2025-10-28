import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Supplier from "../models/Supplier.js";
import { sendResponse } from "./ResponseHandler.js";
export const getTotals = async (req, res) => {
  try {
    // --- Total products & stock ---
    const productStats = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalProducts: { $sum: 1 },
          totalStock: { $sum: { $toInt: "$stock" } },
        },
      },
    ]);

    // --- Total orders & revenue ---

    // Get start and end of current day
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // Find orders from today
    const todayOrders = await Order.find({
      orderDate: { $gte: startOfDay, $lte: endOfDay },
    });

    // Calculate total revenue and order count
    const totalOrders = todayOrders.length;
    const totalRevenue = todayOrders.reduce(
      (sum, order) => sum + order.totalPrice,
      0
    );

    const totals = {
      totalProducts: productStats[0]?.totalProducts || 0,
      totalStock: productStats[0]?.totalStock || 0,
      totalOrders: totalOrders || 0,
      totalRevenue: totalRevenue || 0,
    };

    return sendResponse(
      res,
      "Summary statistics fetched successfully ...",
      true,
      200,
      totals
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Fetching Summary Totals: ${error.message}`,
      false,
      500
    );
  }
};
export const getStockStatus = async (req, res) => {
  try {
    // Find all products with stock <= 0
    const outOfStockProducts = await Product.find({ stock: { $lte: 0 } })
      .populate("categoryID", "categoryName")
      .populate("supplierID", "name");

    // Find all products with stock >0 and stock <= 10
    const lowOfStockProducts = await Product.find({
      stock: { $gt: 0, $lt: 10 },
    })
      .populate("categoryID", "categoryName")
      .populate("supplierID", "name");
    // Find top 5 products highest selling
    const topProducts = await Order.aggregate([
      {
        $group: {
          _id: "$productID",
          totalQtySold: { $sum: "$Qty" },
          totalRevenue: { $sum: "$totalPrice" },
        },
      },
      { $sort: { totalQtySold: -1 } }, // sort by highest sales
      { $limit: 5 }, // top 5
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $project: {
          _id: 0,
          productID: "$product._id",
          name: "$product.name",
          price: "$product.price",
          totalQtySold: 1,
          totalRevenue: 1,
        },
      },
    ]);

    // if (!outOfStockProducts.length)
    //   return sendResponse(res, "No out-of-stock products found.", true, 200);
    // if (!lowOfStockProducts.length)
    //   return sendResponse(res, "No low-of-stock products found.", true, 200);
    return sendResponse(
      res,
      "products stock status fetched successfully.",
      true,
      200,
      {
        outOfStock: outOfStockProducts,
        lowOfStock: lowOfStockProducts,
        topSelling: topProducts,
      }
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Fetching Products Stock Status :${error.message}`,
      false,
      500
    );
  }
};
