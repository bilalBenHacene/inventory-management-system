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
import { Button } from "@/components/ui/button";
import CategoriesForm from "../forms/CategoriesForm";

const CategoriesTable = ({ body, editFunc, deleteFunc, loading }) => {
  return (
    <Table className="bg-gray-100 w-full mt-5 mx-auto">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[12rem] ">Category</TableHead>
          <TableHead>Description</TableHead>
          <TableHead className="text-right w-[12rem]">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {body.map((value, index) => (
          <TableRow className="cursor-pointer" key={index}>
            <TableCell className="font-semibold text-black">
              {value.categoryName}
            </TableCell>
            <TableCell className="text-xs md:text-sm">
              {value.description}
            </TableCell>
            <TableCell className="text-right flex gap-x-2 items-center justify-end">
              <CategoriesForm
                onSubmit={editFunc}
                loading={loading}
                category={value.categoryName}
                categoryDesc={value.description}
                categoryID={value._id}
                FormType={2}
              />
              <CategoriesForm
                onSubmit={deleteFunc}
                loading={loading}
                categoryID={value._id}
                FormType={3}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default CategoriesTable;
