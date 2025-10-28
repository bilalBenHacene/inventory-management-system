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
import UsersForm from "../forms/UsersForm";

const UsersTable = ({ body, editFunc, deleteFunc, loading }) => {
  return (
    <Table className="bg-gray-100 w-full mt-5 mx-auto">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[12rem] ">User name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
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
            <TableCell className="text-xs md:text-sm">{value.role}</TableCell>

            <TableCell className="text-right flex gap-x-2 items-center justify-end">
              <UsersForm
                onSubmit={editFunc}
                loading={loading}
                user={value}
                FormType={2}
              />
              <UsersForm
                onSubmit={deleteFunc}
                loading={loading}
                user={value}
                FormType={3}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default UsersTable;
