import AlertManager from "@/utils/AlertManager";
import Api from "@/utils/Api";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import ProductsTable from "@/custom-components/tables/ProductsTable";
import ProductsForm from "@/custom-components/forms/ProductsForm";
import { useNavigate } from "react-router";

const Products = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [searchProduct, setSearchProduct] = useState("");
  const navigate = useNavigate();
  const addProduct = async (product) => {
    // console.log(product);
    // return;

    setLoading(true);
    // console.log({ name, email, phone, address });
    // return;

    try {
      const response = await Api.post("/product/add", product, {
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
  const editProduct = async (product) => {
    setLoading(true);

    try {
      const response = await Api.put(`/product/${product.id}`, product, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      fetchProducts();
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  const deleteProduct = async (id) => {
    setLoading(true);
    try {
      const response = await Api.delete(`/product/${id}`, {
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
  const fetchProducts = async () => {
    try {
      const response = await Api.get(
        `/product${searchProduct ? `?search=${searchProduct}` : ""}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { success, message, data } = response?.data;
      // console.log(data);

      setCategories(data?.categories ? [...data?.categories] : []);
      setSuppliers(data?.suppliers ? [...data?.suppliers] : []);
      setProducts(data?.products ? [...data?.products] : []);
      // console.log(data);

      setLoadingMessage(message);
    } catch (error) {
      if (error.request)
        setLoadingMessage("Server connection is failed. Try again please ...");
      else setLoadingMessage(error?.message);
      if (error?.response?.status === 500) navigate("/login");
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
      <ProductsForm
        onSubmit={addProduct}
        loading={loading}
        suppliers={suppliers}
        categories={categories}
      />

      <hr className="w-full border-slate-900" />
      <section className="w-full lg:w-3/4 space-y-4">
        <Input
          type="search"
          placeholder="search here ..."
          defaultValue={searchProduct}
          onChange={(e) => setSearchProduct(e.target.value)}
        />
        {loadingMessage ? (
          <p className="text-center">{loadingMessage}</p>
        ) : (
          <ProductsTable
            body={products}
            editFunc={editProduct}
            deleteFunc={deleteProduct}
            loading={loading}
            suppliers={suppliers}
            categories={categories}
          />
        )}
      </section>
    </div>
  );
};

export default Products;
