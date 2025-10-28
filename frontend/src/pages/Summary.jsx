import StockAlerts from "@/custom-components/StockAlerts";
import TotalCards from "@/custom-components/TotalCards";
import Api from "@/utils/Api";

import React, { useEffect, useState } from "react";

const Summary = () => {
  const [loadingMessage, setLoadingMessage] = useState("");
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalStock, setTotalStock] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [outOfStock, setOutOfStock] = useState([]);
  const [lowOfStock, setLowOfStock] = useState([]);
  const [topSelling, setTopSelling] = useState([]);
  const fetchTotals = async () => {
    try {
      const response = await Api.get(`/summary/totals`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { success, message, data } = response?.data;
      setTotalProducts(data?.totalProducts);
      setTotalStock(data?.totalStock);
      setTotalOrders(data?.totalOrders);
      setTotalRevenue(data?.totalRevenue);
      setLoadingMessage(message);
    } catch (error) {
      if (error.request)
        setLoadingMessage("Server connection is failed. Try again please ...");
      else setLoadingMessage(error?.message);
      if (error?.response?.status === 500) navigate("/login");
    }
  };
  const stockStatus = async () => {
    try {
      const response = await Api.get(`/summary/stock`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { success, message, data } = response?.data;
      setOutOfStock(data?.outOfStock);
      setLowOfStock(data?.lowOfStock);
      setTopSelling(data?.topSelling);
      console.log(data);

      setLoadingMessage(message);
    } catch (error) {
      if (error.request)
        setLoadingMessage("Server connection is failed. Try again please ...");
      else setLoadingMessage(error?.message);
      if (error?.response?.status === 500) navigate("/login");
    }
  };
  useEffect(() => {
    fetchTotals();
  }, []);
  useEffect(() => {
    stockStatus();
    // auto-refresh every 2 minutes
    const interval = setInterval(stockStatus, 2 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-auto mx-auto flex flex-col  gap-y-8 items-center justify-center px-4 md:p-8">
      <h1 className="text-lg md:text-xl lg:text-2xl font-bold">Summary</h1>
      <hr className="w-full border-slate-900" />
      <section className="flex items-center justify-center gap-4 flex-wrap">
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <TotalCards
            title={"total products"}
            content={totalProducts}
            bg={"bg-blue-500"}
            option={"text-2xl md:text-5xl"}
          />
          <TotalCards
            title={"total stock"}
            content={totalStock}
            bg={"bg-green-500"}
            option={"text-2xl md:text-5xl"}
          />
        </div>
        <div className="flex items-center justify-center gap-4 flex-wrap ">
          <TotalCards
            title={"order today"}
            content={totalOrders}
            bg={"bg-red-500"}
            option={"text-2xl md:text-5xl"}
          />
          <TotalCards
            title={"revenue"}
            content={
              totalRevenue > 0
                ? `${totalRevenue.toFixed(2)}$`
                : totalRevenue.toFixed(2)
            }
            bg={"bg-violet-500 self-stretch"}
            option={
              totalRevenue === 0
                ? `text-2xl md:text-5xl`
                : "text-lg md:text-2xl"
            }
          />
        </div>
      </section>
      <section className="flex items-center justify-center gap-4 flex-wrap">
        {/* <StockAlerts /> */}

        <StockAlerts
          title={"highest sale products"}
          desc={topSelling}
          alertType={3}
        />
        <StockAlerts
          title={"out of stock products"}
          desc={outOfStock}
          alertType={1}
        />
        <StockAlerts
          title={"low of stock products"}
          desc={lowOfStock}
          alertType={2}
        />
      </section>
    </div>
  );
};

export default Summary;
