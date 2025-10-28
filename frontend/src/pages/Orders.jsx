import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Api from "@/utils/Api";
import { Input } from "@/components/ui/input";
import OrdersTable from "@/custom-components/tables/OrdersTable";
import { useAuth } from "@/context/AuthContext";

const Orders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loadingMessage, setLoadingMessage] = useState("");
  const [orders, setOrders] = useState([]);
  const [searchProduct, setSearchProduct] = useState("");
  const fetchOrders = async () => {
    try {
      const response = await Api.get(`/order`, {
        params: {
          search: searchProduct,
          userID: user.userID,
          userRole: user.role,
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { success, message, data } = response?.data;

      const cleanOrders = data?.orders.map((o) => ({
        _id: o._id,
        qty: o.qty,
        totalPrice: o.totalPrice,
        productName: o.productID?.name,
        user: o.userID?.name,
        categoryName: o.productID?.categoryID?.categoryName,
        orderDate: new Date(o.orderDate).toLocaleString("fr-DZ", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));
      setOrders(cleanOrders);
      setLoadingMessage(message);
    } catch (error) {
      if (error.response?.data?.message?.includes("jwt expired")) {
        localStorage.removeItem("pos-token");
        navigate("/login");
      } else
        setLoadingMessage("Server connection is failed. Try again please ...");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrders();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchProduct]);
  return (
    <div className="w-auto mx-auto flex flex-col gap-y-8 items-center justify-center px-4 md:p-10 ">
      <h1 className="text-lg md:text-xl lg:text-2xl font-bold">
        Orders Management
      </h1>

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
          <OrdersTable orders={orders} />
        )}
      </section>
    </div>
  );
};

export default Orders;
