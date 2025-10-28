import { useAuth } from "@/context/AuthContext";
import React, { useEffect } from "react";
import { useNavigate } from "react-router";

const Logout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  logout();
  useEffect(() => {
    navigate("/");
  }, []);
};

export default Logout;
