import AlertManager from "@/utils/AlertManager";
import Api from "@/utils/Api";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import UsersForm from "@/custom-components/forms/UsersForm";
import UsersTable from "@/custom-components/tables/UsersTable";
import { Navigate, useNavigate } from "react-router";
const Users = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [users, setUsers] = useState([]);
  const [searchUser, setSearchUser] = useState("");
  const navigate = useNavigate();
  const addUser = async (user) => {
    // console.log(user);
    // return;
    setLoading(true);
    try {
      const response = await Api.post("/user/add", user, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;

      AlertManager(success, message);
      fetchUsers();
      return true;
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  const editUser = async (user) => {
    setLoading(true);

    try {
      const response = await Api.put(`/user/${user.id}`, user, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      fetchUsers();
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  const deleteUser = async (id) => {
    setLoading(true);
    try {
      const response = await Api.delete(`/user/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      fetchUsers();
      return true;
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  const fetchUsers = async () => {
    try {
      const response = await Api.get(
        `/user${searchUser ? `?search=${searchUser}` : ""}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );
      const { success, message, data } = response?.data;

      setUsers(data ? data : []);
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
      fetchUsers();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchUser]);

  return (
    <div className="w-auto mx-auto flex flex-col gap-y-8 items-center justify-center px-4 md:px-10">
      <UsersForm onSubmit={addUser} loading={loading} />

      <hr className="w-full border-slate-900" />
      <section className="w-full lg:w-3/4 space-y-4">
        <Input
          type="search"
          placeholder="search here ..."
          defaultValue={searchUser}
          onChange={(e) => setSearchUser(e.target.value)}
        />
        {loadingMessage ? (
          <p className="text-center">{loadingMessage}</p>
        ) : (
          <UsersTable
            body={users}
            editFunc={editUser}
            deleteFunc={deleteUser}
            loading={loading}
          />
        )}
      </section>
    </div>
  );
};

export default Users;
