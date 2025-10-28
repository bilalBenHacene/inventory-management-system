import Category from "../models/Category.js";
import { sendResponse } from "./ResponseHandler.js";

export const addCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;
    // user ID
    // const { id } = req.user;
    const categoryExisted = await Category.findOne({ categoryName });
    if (categoryExisted)
      return sendResponse(res, "Category already exists...", false, 400);
    const newCategory = new Category({ categoryName, description });
    await newCategory.save();
    return sendResponse(res, "Category added seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Adding Category: ${error.message}`,
      false,
      500
    );
  }
};

export const getCategories = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    let categories;
    if (search) {
      query.categoryName = { $regex: search, $options: "i" };
      categories = await Category.find(query);
    } else {
      categories = await Category.find();
    }

    return sendResponse(
      res,
      categories.length === 0 && "There is no categories to display ...",
      true,
      200,
      categories
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Fetching Categpries: ${error.message}`,
      false,
      500
    );
  }
};

export const editCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;
    const { id } = req.params;
    const categoryIDExisted = await Category.findById({ _id: id });
    if (!categoryIDExisted)
      return sendResponse(res, "Category not found...", false, 404);
    const categoryExisted = await Category.findOne({ categoryName });
    if (categoryExisted)
      return sendResponse(res, "Category already exists...", false, 400);

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { categoryName, description },
      { new: true }
    );
    return sendResponse(res, "Category updated seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Updated Category: ${error.message}`,
      false,
      500
    );
  }
};
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const categoryExisted = await Category.findById({ _id: id });
    if (!categoryExisted)
      return sendResponse(res, "Category not found...", false, 404);

    const deletedCategory = await Category.findByIdAndDelete({ _id: id });
    return sendResponse(res, "Category deleted seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Deleted Category: ${error.message}`,
      false,
      500
    );
  }
};
