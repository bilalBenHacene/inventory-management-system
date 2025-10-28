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
import SuppliersForm from "../forms/SuppliersForm";

const SuppliersTable = ({ body, editFunc, deleteFunc, loading }) => {
  return (
    <Table className="bg-gray-100 w-full mt-5 mx-auto">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[12rem] ">Supplier name</TableHead>
          <TableHead>email</TableHead>
          <TableHead>phone</TableHead>
          <TableHead>address</TableHead>
          <TableHead className="text-right w-[12rem]">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {body.map((value, index) => (
          <TableRow className="cursor-pointer" key={index}>
            <TableCell className="font-semibold text-black">
              {value.name}
            </TableCell>
            <TableCell className="text-xs md:text-sm">{value.email}</TableCell>
            <TableCell className="text-xs md:text-sm">{value.phone}</TableCell>
            <TableCell className="text-xs md:text-sm">
              {value.address}
            </TableCell>
            <TableCell className="text-right flex gap-x-2 items-center justify-end">
              <SuppliersForm
                onSubmit={editFunc}
                loading={loading}
                name={value.name}
                email={value.email}
                phone={value.phone}
                address={value.address}
                supplierID={value._id}
                FormType={2}
              />
              <SuppliersForm
                onSubmit={deleteFunc}
                loading={loading}
                supplierID={value._id}
                FormType={3}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default SuppliersTable;
