import { useAuth } from "@/context/AuthContext";
import React, { useEffect } from "react";
import { useNavigate } from "react-router";

const Root = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      user.role === "admin"
        ? navigate("/admin-dashboard")
        : user.role === "user"
        ? navigate("/user-dashboard")
        : navigate("/login");
    } else navigate("/login");
  }, [user, navigate]);
  return null;
};

export default Root;
