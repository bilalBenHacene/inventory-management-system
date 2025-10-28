import AlertManager from "@/utils/AlertManager";
import Api from "@/utils/Api";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import CategoriesForm from "@/custom-components/forms/CategoriesForm";
import CategoriesTable from "@/custom-components/tables/CategoriesTable";

const Categories = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [categories, setCategories] = useState([]);
  const [searchCategory, setSearchCategory] = useState("");

  const addCategories = async ({ category, categoryDesc }) => {
    setLoading(true);
    // console.log(category);
    // return;

    try {
      const response = await Api.post(
        "/category/add",
        {
          categoryName: category,
          description: categoryDesc,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { data, message, success } = response?.data;

      AlertManager(success, message);
      return true;
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  const editCatigory = async ({ id, category, categoryDesc }) => {
    setLoading(true);

    try {
      const response = await Api.put(
        `/category/${id}`,
        {
          categoryName: category,
          description: categoryDesc,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      fetchCategories();
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  const deleteCatigory = async (id) => {
    setLoading(true);
    try {
      const response = await Api.delete(`/category/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      fetchCategories();
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  const fetchCategories = async () => {
    try {
      const response = await Api.get(
        `/category${searchCategory ? `?search=${searchCategory}` : ""}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { success, message, data } = response?.data;
      setCategories(data);
      setLoadingMessage(message);
    } catch (error) {
      if (error.request)
        setLoadingMessage("Server connection is failed. Try again please ...");
      else setLoadingMessage(error?.message);
    }
  };
  // useEffect(() => {
  //   fetchCategories();
  // }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCategories();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchCategory]);

  return (
    <div className="w-auto mx-auto flex flex-col gap-y-8 items-center justify-center px-4 md:px-10">
      <CategoriesForm
        onSubmit={addCategories}
        loading={loading}
        category={""}
        categoryDesc={""}
      />
      <hr className="w-full border-slate-900" />
      <section className="w-full lg:w-3/4 space-y-4">
        <Input
          type="search"
          placeholder="search here ..."
          defaultValue={searchCategory}
          onChange={(e) => setSearchCategory(e.target.value)}
        />
        {loadingMessage ? (
          <p className="text-center">{loadingMessage}</p>
        ) : (
          <CategoriesTable
            body={categories}
            editFunc={editCatigory}
            deleteFunc={deleteCatigory}
            loading={loading}
          />
        )}
      </section>
    </div>
  );
};

export default Categories;
