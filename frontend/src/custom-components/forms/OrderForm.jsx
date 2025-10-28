import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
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
import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

const OrderForm = ({ onSubmit, loading, product }) => {
  const { user } = useAuth();
  const [localOrder, setLocalOrder] = useState({
    productID: product?._id,
    userID: user?.userID,
    qty: 1,
  });
  const [open, setOpen] = useState(false);
  const handleChange = (e) => {
    setLocalOrder((prev) => ({ ...prev, qty: parseInt(e.target.value, 10) }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await onSubmit(localOrder);
    if (response) {
      setLocalOrder({
        productID: product?._id,
        userID: user?.userID,
        qty: 1,
      });
      setOpen(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setLocalOrder({
        productID: product?._id,
        userID: user?.userID,
        qty: 1,
      });
    }
  }, [open]);
  return (
    <section>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className={`
               hover:text-white text-white transition-colors min-w-28 bg-green-700 hover:bg-green-600"`}
          >
            <span>Order</span>
            <ShoppingCart className="w-8 h-8" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-gray-100">
          <DialogHeader>
            <DialogTitle>Product:</DialogTitle>
            <DialogDescription>{product?.name}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <Field className={"mb-5"}>
              <FieldLabel htmlFor="Qty">Product Qty</FieldLabel>
              <FieldDescription className={"flex items-center justify-between"}>
                <span>{`Total:${product.price * localOrder.qty}$`}</span>
                <span>{`Unit: ${product.price}$`}</span>
              </FieldDescription>
              <Input
                className="bg-slate-50"
                id="Qty"
                name="Qty"
                type="number"
                min={1}
                max={product.stock}
                placeholder="Enter product Qty ..."
                defaultValue={localOrder.qty}
                onChange={handleChange}
                required
              />
            </Field>

            <DialogFooter
              className={"flex items-center flex-row gap-4 justify-around "}
            >
              <DialogClose asChild>
                <Button
                  variant="outline"
                  className="bg-slate-300 hover:bg-slate-400"
                >
                  Cancel
                </Button>
              </DialogClose>
              {loading ? (
                <Button disabled>wait please ...</Button>
              ) : (
                <Button type="submit" className="w-32 flex-1">
                  Order
                </Button>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default OrderForm;
