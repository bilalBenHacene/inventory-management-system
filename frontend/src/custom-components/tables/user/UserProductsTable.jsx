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
import { useAuth } from "@/context/AuthContext";
import OrderForm from "@/custom-components/forms/OrderForm";

const UserProductsTable = ({ products, loading, categories, handleOrder }) => {
  return (
    <Table className="bg-gray-100 w-full mt-5 mx-auto">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[12rem] ">Product name</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead className="text-right w-[12rem]">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product, index) => (
          <TableRow className="cursor-pointer" key={index}>
            <TableCell className="font-semibold text-black">
              {product.name}
            </TableCell>
            <TableCell className="text-xs md:text-sm">
              {/* {product?.categoryID._id} */}
              {
                categories?.find(
                  (category) => category?._id === product?.categoryID._id
                ).categoryName
              }
            </TableCell>

            <TableCell className="text-xs md:text-sm font-semibold">
              {`${product.price}$`}
            </TableCell>
            <TableCell className={`text-xs md:text-sm text-center `}>
              <span
                className={`px-1 py-2 rounded-lg block ${
                  product.stock == 0
                    ? "font-bold text-red-700 bg-red-200"
                    : product.stock <= 10
                    ? "text-orange-700 bg-orange-200"
                    : "text-green-700 bg-green-200"
                }`}
              >
                {product.stock}
              </span>
            </TableCell>
            <TableCell className="text-right flex gap-x-2 items-center justify-end">
              <OrderForm product={product} onSubmit={handleOrder} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default UserProductsTable;
