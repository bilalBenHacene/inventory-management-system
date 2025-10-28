import Supplier from "../models/Supplier.js";
import { sendResponse } from "./ResponseHandler.js";

export const addSupplier = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const supplierExisted = await Supplier.findOne({ name });
    if (supplierExisted)
      return sendResponse(res, "Supplier already exists...", false, 400);
    const newSupplier = new Supplier({ name, email, phone, address });
    await newSupplier.save();
    return sendResponse(res, "Supplier added seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Adding Supplier: ${error.message}`,
      false,
      500
    );
  }
};

export const getSuppliers = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    let suppliers;
    if (search) {
      query.name = { $regex: search, $options: "i" };
      suppliers = await Supplier.find(query);
    } else {
      suppliers = await Supplier.find();
    }
    return sendResponse(
      res,
      suppliers.length === 0 && "There is no suppliers to display ...",
      true,
      200,
      suppliers
    );
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Fetching Suppliers: ${error.message}`,
      false,
      500
    );
  }
};

export const editSupplier = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const { id } = req.params;
    const supplierIDExisted = await Supplier.findById({ _id: id });
    if (!supplierIDExisted)
      return sendResponse(res, "Supplier not found...", false, 404);
    // const supplierExisted = await Supplier.findOne({ name });
    // if (supplierExisted)
    //   return sendResponse(res, "Supplier already exists...", false, 400);

    const updatedSupplier = await Supplier.findByIdAndUpdate(
      id,
      { name, email, phone, address },
      { new: true }
    );
    return sendResponse(res, "Supplier updated seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Updated Supplier: ${error.message}`,
      false,
      500
    );
  }
};
export const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const supplierExisted = await Supplier.findById({ _id: id });
    if (!supplierExisted)
      return sendResponse(res, "Supplier not found...", false, 404);

    const deletedSupplier = await Supplier.findByIdAndDelete({ _id: id });
    return sendResponse(res, "Supplier deleted seccessfully ...", true, 200);
  } catch (error) {
    return sendResponse(
      res,
      `Server Error In Deleted Supplier: ${error.message}`,
      false,
      500
    );
  }
};
