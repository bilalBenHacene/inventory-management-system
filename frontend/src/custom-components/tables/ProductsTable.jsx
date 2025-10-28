import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ProductsForm from "../forms/ProductsForm";
import { useAuth } from "@/context/AuthContext";

const ProductsTable = ({
  body,
  editFunc,
  deleteFunc,
  loading,
  categories,
  suppliers,
}) => {
  return (
    <Table className="bg-gray-100 w-full mt-5 mx-auto">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[12rem] ">Product name</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Supplier</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead className="text-right w-[12rem]">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {body.map((value, index) => (
          <TableRow className="cursor-pointer" key={index}>
            <TableCell className="font-semibold text-black">
              {value.name}
            </TableCell>
            <TableCell className="text-xs md:text-sm">
              {
                categories?.find(
                  (category) => category._id === value.categoryID
                )["categoryName"]
              }
            </TableCell>
            <TableCell className="text-xs md:text-sm">
              {
                suppliers?.find(
                  (supplier) => supplier._id === value.supplierID
                )["name"]
              }
            </TableCell>

            <TableCell className="text-xs md:text-sm">{value.price}</TableCell>
            <TableCell className={`text-xs md:text-sm text-center `}>
              <span
                className={`px-1 py-2 rounded-lg block ${
                  value.stock == 0
                    ? "font-bold text-red-700 bg-red-200"
                    : value.stock <= 10
                    ? "text-orange-700 bg-orange-200"
                    : "text-green-700 bg-green-200"
                }`}
              >
                {value.stock}
              </span>
            </TableCell>
            <TableCell className="text-right flex gap-x-2 items-center justify-end">
              <ProductsForm
                onSubmit={editFunc}
                loading={loading}
                product={value}
                suppliers={suppliers}
                categories={categories}
                FormType={2}
              />
              <ProductsForm
                onSubmit={deleteFunc}
                loading={loading}
                product={value}
                FormType={3}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ProductsTable;
