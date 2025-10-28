import React from "react";
import { toast } from "sonner";

const AlertManager = (success, message) => {
  if (success)
    return toast.success(message, {
      style: {
        background: "#f0fdf4",
        color: "#0d542b",
      },
    });
  else
    return toast.error(message, {
      style: {
        background: "#fef2f2",
        color: "#7f1d1d",
      },
    });
};

export default AlertManager;
