import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field, FieldLabel } from "@/components/ui/field";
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
import { Textarea } from "@/components/ui/textarea";
import { CirclePlus, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

const UserForm = ({ onSubmit, loading, user, FormType = 1 }) => {
  const [localUser, setLocalUser] = useState({
    id: user?._id || "",
    name: user?.name || "",
    email: user?.email || "",
    address: user?.address || "",
    role: user?.role || "",
  });
  const [open, setOpen] = useState(false);
  const handleChange = (name, value) => {
    setLocalUser((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    let response;

    if (FormType === 1 || FormType === 2) response = await onSubmit(localUser);
    else onSubmit(user?._id);

    if (response) {
      setLocalProduct({
        id: "",
        name: "",
        email: "",
        address: "",
        role: "",
      });
      setOpen(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setLocalUser({
        id: user?._id || "",
        name: user?.name || "",
        email: user?.email || "",
        address: user?.address || "",
        role: user?.role || "",
      });
    }
  }, [open]);

  return (
    <section
      className={
        FormType === 1 ? `px-10 flex items-center justify-between w-full` : ""
      }
    >
      {FormType === 1 && (
        <h1 className="text-lg md:text-xl lg:text-2xl font-bold">
          Users Management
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
        <DialogContent className="sm:max-w-[40rem] bg-gray-100">
          <DialogHeader>
            <DialogTitle>Users</DialogTitle>
            <DialogDescription>
              {FormType === 3
                ? "Are you sure to delete this user ?"
                : `${
                    FormType === 1 ? "Enter" : "Edit"
                  } your user information below `}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            {FormType !== 3 && (
              <div className="flex flex-col justify-center items-stretch space-y-3">
                <section className="flex flex-col md:flex-row items-center justify-center gap-4">
                  <Field className={"flex-1"}>
                    <FieldLabel htmlFor="name">User name</FieldLabel>
                    <Input
                      className="bg-slate-50"
                      id="name"
                      name="name"
                      placeholder="Enter user name ..."
                      defaultValue={localUser.name}
                      onChange={(e) =>
                        handleChange(e.target.name, e.target.value)
                      }
                      required
                    />
                  </Field>
                  <Field className={"flex-1"}>
                    <FieldLabel htmlFor="role">Role</FieldLabel>
                    <Select
                      defaultValue={localUser.role}
                      onValueChange={(e) => handleChange("role", e)}
                    >
                      <SelectTrigger id="role" name="role">
                        <SelectValue placeholder="Enter user role ..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Select user role</SelectLabel>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="user">User</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                </section>
                {FormType === 1 && (
                  <section className="flex flex-col md:flex-row  items-center justify-center gap-4">
                    <Field className={"flex-1"}>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        className="bg-slate-50"
                        id="email"
                        name="email"
                        placeholder="Enter user email ..."
                        defaultValue={localUser.email}
                        onChange={(e) =>
                          handleChange(e.target.name, e.target.value)
                        }
                        required
                      />
                    </Field>
                    <Field className={"flex-1"}>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Input
                        className="bg-slate-50"
                        id="password"
                        name="password"
                        placeholder="Enter user password ..."
                        defaultValue={localUser.password}
                        onChange={(e) =>
                          handleChange(e.target.name, e.target.value)
                        }
                        required
                      />
                    </Field>
                  </section>
                )}

                <Field className={"flex-1"}>
                  <FieldLabel htmlFor="address">Address</FieldLabel>
                  <Textarea
                    className="mb-10 bg-slate-50"
                    id="address"
                    name="address"
                    placeholder="Enter user address ..."
                    defaultValue={localUser.address}
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                  />
                </Field>
              </div>
            )}

            <DialogFooter
              className={"flex items-center justify-around flex-row"}
            >
              <DialogClose asChild>
                <Button
                  variant="outline"
                  className="bg-slate-300 hover:bg-slate-400 flex-1"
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

export default UserForm;
