import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CirclePlus, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

const SuppliersForm = ({
  onSubmit,
  loading,
  name,
  email,
  phone,
  address,
  supplierID,
  FormType = 1,
}) => {
  const [localName, setLocalName] = useState(name || "");
  const [localEmail, setLocalEmail] = useState(email || "");
  const [localPhone, setLocalPhone] = useState(phone || "");
  const [localAddress, setLocalAddress] = useState(address || "");
  // const [localUser, setLocalUser] = useState({
  //   name: name || "",
  //   email: email || "",
  //   phone: phone || "",
  //   address: address || "",
  // });
  const [open, setOpen] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    let response;

    if (FormType === 1) {
      response = await onSubmit({
        name: localName,
        email: localEmail,
        phone: localPhone,
        address: localAddress,
      });
    } else if (FormType === 2)
      onSubmit({
        id: supplierID,
        name: localName,
        email: localEmail,
        phone: localPhone,
        address: localAddress,
      });
    else onSubmit(supplierID);

    if (response) {
      setLocalName("");
      setLocalEmail("");
      setLocalPhone("");
      setLocalAddress("");
      // console.log(localCategory, localcategoryDesc);
      setOpen(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setLocalName(name || "");
      setLocalEmail(email || "");
      setLocalPhone(phone || "");
      setLocalAddress(address || "");
    }
  }, [open, name, email, address, phone]);

  return (
    <section
      className={
        FormType === 1 ? `px-10 flex items-center justify-between w-full` : ""
      }
    >
      {FormType === 1 && (
        <h1 className="text-lg md:text-xl lg:text-2xl font-bold">
          Suppliers Management
        </h1>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {FormType === 1 ? (
            <Button
              variant="outline"
              className="bg-blue-700 hover:bg-blue-600 hover:text-white text-white transition-colors"
            >
              <span>Add New</span>
              <CirclePlus className="w-8 h-8" />
            </Button>
          ) : FormType === 2 ? (
            <Button
              variant="outline"
              className="bg-green-700 hover:bg-green-600 hover:text-white text-white transition-colors"
            >
              <span>Edit</span>
              <Pencil className="w-8 h-8" />
            </Button>
          ) : (
            <Button
              variant="outline"
              className="bg-red-700 hover:bg-red-600 hover:text-white text-white transition-colors"
            >
              <span>Delete</span>
              <Trash2 className="w-8 h-8" />
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-gray-100">
          <DialogHeader>
            <DialogTitle>Suppliers</DialogTitle>
            <DialogDescription>
              {FormType === 3
                ? "Are you sure to delete this supplier ?"
                : `${
                    FormType === 1 ? "Enter" : "Edit"
                  } your supplier information below `}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            {FormType !== 3 && (
              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="name">Supplier name</Label>
                  <Input
                    className="bg-slate-50"
                    id="name"
                    placeholder="Enter supplier name ..."
                    defaultValue={localName}
                    onChange={(e) => setLocalName(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    className="bg-slate-50"
                    id="email"
                    placeholder="Enter supplier email ..."
                    defaultValue={localEmail}
                    onChange={(e) => setLocalEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    className="bg-slate-50"
                    id="phone"
                    placeholder="Enter supplier phone ..."
                    defaultValue={localPhone}
                    onChange={(e) => setLocalPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    className="mb-10 bg-slate-50"
                    id="address"
                    placeholder="Enter supplier address ..."
                    defaultValue={localAddress}
                    onChange={(e) => setLocalAddress(e.target.value)}
                  />
                </div>
              </div>
            )}

            <DialogFooter className={"flex items-center justify-around "}>
              <DialogClose asChild>
                <Button
                  variant="outline"
                  className="bg-slate-300 hover:bg-slate-400"
                >
                  Cancel
                </Button>
              </DialogClose>
              {loading ? (
                <Button disabled>
                  {/* <Loader2 className="h-6 w-6 animate-spin text-primary" /> */}
                  {"wait please ..."}
                </Button>
              ) : (
                <Button type="submit" className="w-32 flex-1">
                  {FormType === 1 ? "Add" : FormType === 2 ? "Edit" : "Delete"}
                </Button>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default SuppliersForm;
