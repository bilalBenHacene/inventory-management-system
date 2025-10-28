import Category from "../models/Category.js";
import Product from "../models/Product.js";
import Supplier from "../models/Supplier.js";

import { sendResponse } from "./ResponseHandler.js";
export const getProducts = async (req, res) => {
  try {
    const { search } = req.query;
    const query = {};
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    const products = await Product.find(query);
    const categories = await Category.find();
    const suppliers = await Supplier.find();
    return sendResponse(
      res,
      suppliers.length === 0 && "There is no products to display ...",
      true,
      200,
      { suppliers, categories, products }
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

export const addProduct = async (req, res) => {
  try {
    const { name, categoryID, supplierID, price, stock } = req.body;
    const ProductExisted = await Product.findOne({ name });
    if (ProductExisted)
      return sendResponse(res, "Supplier already exists...", false, 400);

    const categoryIDExisted = await Category.findById({ _id: categoryID });
    if (!categoryIDExisted)
      return sendResponse(res, "Product category not found...", false, 404);

    const supplierIDExisted = await Supplier.findById({ _id: supplierID });
    if (!supplierIDExisted)
      return sendResponse(res, "Product supplier not found...", false, 404);

    const newProduct = new Product({
      name,
      price,
      stock,
      categoryID,
      supplierID,
    });
    await newProduct.save();
    return sendResponse(res, "Product added seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Adding Product: ${error.message}`,
      false,
      500
    );
  }
};

export const editProduct = async (req, res) => {
  try {
    const { name, categoryID, supplierID, price, stock } = req.body;
    const { id } = req.params;
    const ProductIDExisted = await Product.findById({ _id: id });
    if (!ProductIDExisted)
      return sendResponse(res, "Product not found...", false, 404);

    const categoryIDExisted = await Category.findById({ _id: categoryID });
    if (!categoryIDExisted)
      return sendResponse(res, "Product category not found...", false, 404);

    const supplierIDExisted = await Supplier.findById({ _id: supplierID });
    if (!supplierIDExisted)
      return sendResponse(res, "Product supplier not found...", false, 404);

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { name, categoryID, supplierID, price, stock },
      { new: true }
    );
    return sendResponse(res, "Product updated seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Updated Product: ${error.message}`,
      false,
      500
    );
  }
};
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const ProductExisted = await Product.findById({ _id: id });
    if (!ProductExisted)
      return sendResponse(res, "Product not found...", false, 404);

    const deletedProduct = await Product.findByIdAndDelete({ _id: id });
    return sendResponse(res, "Product deleted seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Deleted Supplier: ${error.message}`,
      false,
      500
    );
  }
};
