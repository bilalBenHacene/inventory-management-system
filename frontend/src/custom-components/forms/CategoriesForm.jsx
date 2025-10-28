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
const CategoriesForm = ({
  onSubmit,
  loading,
  category,
  categoryDesc,
  categoryID = "",
  FormType = 1,
}) => {
  /*
  FormType == 1 : form for add 
  FormType == 2 : form for edit
  FormType == 3 : form for delete
  */
  const [localCategory, setLocalCategory] = useState(category || "");
  const [localcategoryDesc, setLocalCategoryDesc] = useState(
    categoryDesc || ""
  );
  const [open, setOpen] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    // let response;
    if (FormType === 1) {
      const response = await onSubmit({
        category: localCategory,
        categoryDesc: localcategoryDesc,
      });
      if (response) {
        setLocalCategory("");
        setLocalCategoryDesc("");
        // console.log(localCategory, localcategoryDesc);
        setOpen(false);
      }
    } else if (FormType === 2)
      onSubmit({
        id: categoryID,
        category: localCategory,
        categoryDesc: localcategoryDesc,
      });
    else onSubmit(categoryID);
  };
  useEffect(() => {
    if (!open) {
      setLocalCategory(category || "");
      setLocalCategoryDesc(categoryDesc || "");
    }
  }, [open, category, categoryDesc]);

  return (
    <section
      className={
        FormType === 1 ? `px-10 flex items-center justify-between w-full` : ""
      }
    >
      {FormType === 1 && (
        <h1 className="text-lg md:text-xl lg:text-2xl font-bold">
          Categories Management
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
            <DialogTitle>Categories</DialogTitle>
            <DialogDescription>
              {FormType === 3
                ? "Are you sure to delete this cayegory ?"
                : `${
                    FormType === 1 ? "Enter" : "Edit"
                  } your category name and description below `}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            {FormType !== 3 && (
              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="name">Category name</Label>
                  <Input
                    className="bg-slate-50"
                    id="name"
                    placeholder="e.g. Electronics"
                    defaultValue={localCategory}
                    onChange={(e) => setLocalCategory(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    className="mb-10 bg-slate-50"
                    id="description"
                    placeholder="Short description of the category"
                    defaultValue={localcategoryDesc}
                    onChange={(e) => setLocalCategoryDesc(e.target.value)}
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

export default CategoriesForm;
