import mongoose from "mongoose";

const SupplierSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  email: { type: String },
  phone: { type: String, required: true },
  address: { type: String },
});
const Supplier = mongoose.model("Supplier", SupplierSchema);
export default Supplier;
