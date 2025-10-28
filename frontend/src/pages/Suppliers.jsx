import AlertManager from "@/utils/AlertManager";
import Api from "@/utils/Api";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import SuppliersForm from "@/custom-components/forms/SuppliersForm";
import SuppliersTable from "@/custom-components/tables/SuppliersTable";

const Suppliers = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [suppliers, setSuppliers] = useState([]);
  const [searchSupplier, setSearchSupplier] = useState("");
  const addSuppliers = async ({ name, email, phone, address }) => {
    setLoading(true);
    // console.log({ name, email, phone, address });
    // return;

    try {
      const response = await Api.post(
        "/supplier/add",
        {
          name: name,
          email: email,
          phone: phone,
          address: address,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { data, message, success } = response?.data;

      AlertManager(success, message);
      fetchSuppliers();
      return true;
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  const editSupplier = async ({ id, name, email, phone, address }) => {
    setLoading(true);

    try {
      const response = await Api.put(
        `/supplier/${id}`,
        {
          name: name,
          email: email,
          phone: phone,
          address: address,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      fetchSuppliers();
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  const deleteSupplier = async (id) => {
    setLoading(true);
    try {
      const response = await Api.delete(`/supplier/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      fetchSuppliers();
      return true;
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  const fetchSuppliers = async () => {
    try {
      const response = await Api.get(
        `/supplier${searchSupplier ? `?search=${searchSupplier}` : ""}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { success, message, data } = response?.data;
      setSuppliers(data);
      setLoadingMessage(message);
    } catch (error) {
      if (error.request)
        setLoadingMessage("Server connection is failed. Try again please ...");
      else setLoadingMessage(error?.message);
    }
  };
  // useEffect(() => {
  //   fetchSuppliers();
  // }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSuppliers();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchSupplier]);

  return (
    <div className="w-auto mx-auto flex flex-col gap-y-8 items-center justify-center px-4 md:px-10">
      <SuppliersForm
        onSubmit={addSuppliers}
        loading={loading}
        name={""}
        email={""}
        phone={""}
        address={""}
      />

      <hr className="w-full border-slate-900" />
      <section className="w-full lg:w-3/4 space-y-4">
        <Input
          type="search"
          placeholder="search here ..."
          defaultValue={searchSupplier}
          onChange={(e) => setSearchSupplier(e.target.value)}
        />
        {loadingMessage ? (
          <p className="text-center">{loadingMessage}</p>
        ) : (
          <SuppliersTable
            body={suppliers}
            editFunc={editSupplier}
            deleteFunc={deleteSupplier}
            loading={loading}
          />
        )}
      </section>
    </div>
  );
};

export default Suppliers;
