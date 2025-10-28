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
import { Label } from "@/components/ui/label";
import { CirclePlus, Pencil, ShoppingCart, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

const ProductsForm = ({
  onSubmit,
  loading,
  product,
  FormType = 1,
  categories,
  suppliers,
}) => {
  const [localProduct, setLocalProduct] = useState({
    id: product?._id || "",
    name: product?.name || "",
    categoryID: product?.categoryID || "",
    supplierID: product?.supplierID || "",
    price: product?.price || "",
    stock: product?.stock || "",
  });
  const [open, setOpen] = useState(false);

  const handleChange = (name, value) => {
    setLocalProduct((prev) => ({ ...prev, [name]: value }));
  };
  // useEffect(() => {
  //   handleChange(e);
  // }, [localProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let response;

    if (FormType === 1 || FormType === 2)
      response = await onSubmit(localProduct);
    // } else if (FormType === 2) onSubmit(localProduct);
    else onSubmit(product?._id);

    if (response) {
      setLocalProduct({
        id: "",
        name: "",
        categoryID: "",
        supplierID: "",
        price: "",
        stock: "",
      });
      // console.log(localCategory, localcategoryDesc);
      setOpen(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setLocalProduct({
        id: product?._id || "",
        name: product?.name || "",
        categoryID: product?.categoryID || "",
        supplierID: product?.supplierID || "",
        price: product?.price || "",
        stock: product?.stock || "",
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
          Products Management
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
          ) : FormType === 3 ? (
            <Button
              variant="outline"
              className="bg-red-700 hover:bg-red-600 hover:text-white text-white transition-colors"
            >
              <span>Delete</span>
              <Trash2 className="w-8 h-8" />
            </Button>
          ) : (
            <Button
              variant="outline"
              className="bg-green-700 hover:bg-green-600 hover:text-white text-white transition-colors"
            >
              <span>Order</span>
              <ShoppingCart className="w-8 h-8" />
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-gray-100">
          <DialogHeader>
            <DialogTitle>Products</DialogTitle>
            <DialogDescription>
              {FormType === 3
                ? "Are you sure to delete this product ?"
                : `${
                    FormType === 1 ? "Enter" : "Edit"
                  } your product information below `}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            {FormType !== 3 && (
              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="name">Product name</Label>
                  <Input
                    className="bg-slate-50"
                    id="name"
                    name="name"
                    placeholder="Enter product name ..."
                    defaultValue={localProduct.name}
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Field>
                    <FieldLabel htmlFor="category">Category</FieldLabel>
                    <Select
                      defaultValue={localProduct.categoryID}
                      onValueChange={(e) => handleChange("categoryID", e)}
                    >
                      <SelectTrigger id="category" name="category">
                        <SelectValue placeholder="Enter product category ..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Select product category</SelectLabel>
                          {categories.map((value, index) => (
                            <SelectItem value={value._id} key={index}>
                              {value.categoryName}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  {/* <Label htmlFor="category">Category</Label>
                  <Input
                    className="bg-slate-50"
                    id="category"
                    placeholder="Enter product category ..."
                    defaultValue={localProduct.category}
                    onChange={handleChange}
                    required
                  /> */}
                </div>
                <div className="grid gap-3">
                  <Field>
                    <FieldLabel htmlFor="supplier">Supplier</FieldLabel>
                    <Select
                      defaultValue={localProduct.supplierID}
                      onValueChange={(e) => handleChange("supplierID", e)}
                    >
                      <SelectTrigger id="supplier" name="supplier">
                        <SelectValue placeholder="Enter product supplier ..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Select product supplier</SelectLabel>
                          {suppliers.map((value, index) => (
                            <SelectItem value={value._id} key={index}>
                              {value.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  {/* <Label htmlFor="supplier">Supplier</Label>
                  <Input
                    className="bg-slate-50"
                    id="supplier"
                    placeholder="Enter product supplier ..."
                    defaultValue={localProduct.supplier}
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                    required
                  /> */}
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="price">Price</Label>
                  <Input
                    className="bg-slate-50"
                    id="price"
                    name="price"
                    placeholder="Enter product price ..."
                    defaultValue={localProduct.price}
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                    required
                  />
                </div>
                <div className="grid gap-3 mb-4">
                  <Label htmlFor="stock">Stock</Label>
                  <Input
                    className="bg-slate-50"
                    id="stock"
                    name="stock"
                    placeholder="Enter product stock ..."
                    defaultValue={localProduct.stock}
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                    required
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

export default ProductsForm;
