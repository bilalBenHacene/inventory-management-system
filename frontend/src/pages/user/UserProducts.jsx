import AlertManager from "@/utils/AlertManager";
import Api from "@/utils/Api";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import UserProductsTable from "@/custom-components/tables/user/UserProductsTable";

const UserProducts = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchProduct, setSearchProduct] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");
  const handleOrder = async (order) => {
    setLoading(true);
    try {
      const response = await Api.post("/order/add", order, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;

      AlertManager(success, message);
      fetchProducts();
      return true;
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (searchProduct !== "" || searchCategory !== "") {
      fetchProducts();
    }
  }, [searchProduct, searchCategory]);

  const fetchProducts = async () => {
    try {
      const response = await Api.get(`/order/products`, {
        params: {
          search: searchProduct.trim(),
          categoryID: searchCategory === "all" ? "" : searchCategory,
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { success, message, data } = response?.data;

      setCategories(data?.categories);
      setProducts(data?.products);
      // setOrders(data?.orders);
      setLoadingMessage(message);
    } catch (error) {
      if (error.response?.data?.message?.includes("jwt expired")) {
        localStorage.removeItem("pos-token");
        navigate("/login");
      } else
        setLoadingMessage("Server connection is failed. Try again please ...");
      // if (error?.response?.status === 500) navigate("/login");
    }
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchProduct]);

  return (
    <div className="w-auto mx-auto flex flex-col gap-y-8 items-center justify-center px-4 md:px-10">
      <h1 className="text-lg md:text-xl lg:text-2xl font-bold">Products</h1>

      <hr className="w-full border-slate-900" />
      <section className="w-full lg:w-3/4 space-y-4">
        <section className="flex gap-5">
          <Field className={""}>
            <Select
              defaultValue={searchCategory}
              onValueChange={(e) => setSearchCategory(e)}
            >
              <SelectTrigger id="category" name="category">
                <SelectValue placeholder="Enter product category ..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((value, index) => (
                  <SelectItem value={value?._id} key={index}>
                    {value?.categoryName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Input
            type="search"
            placeholder="search here ..."
            defaultValue={searchProduct}
            onChange={(e) => setSearchProduct(e.target.value)}
          />
        </section>
        {loadingMessage ? (
          <p className="text-center">{loadingMessage}</p>
        ) : (
          <UserProductsTable
            products={products}
            loading={loading}
            categories={categories}
            handleOrder={handleOrder}
          />
        )}
      </section>
    </div>
  );
};

export default UserProducts;
