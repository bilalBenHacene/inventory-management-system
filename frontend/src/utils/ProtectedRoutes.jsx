import { useAuth } from "@/context/AuthContext";
import React, { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router";

const ProtectedRoutes = ({ children, requireRole }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  // console.log(user);
  //   return;
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!requireRole.includes(user.role)) {
      navigate("/unauthorized");
      return;
    }
  }, [user, navigate, requireRole]);
  if (!user) return null;
  if (!requireRole.includes(user.role)) return null;

  return <Outlet />;
};

export default ProtectedRoutes;
