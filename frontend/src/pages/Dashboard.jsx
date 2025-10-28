import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

import CustomSidebar from "@/custom-components/CustomSidebar";
import React from "react";
import { Outlet } from "react-router";

const Dashboard = () => {
  return (
    <SidebarProvider>
      <div className="dashbord-layout w-full ">
        <div className="flex min-h-screen ">
          <CustomSidebar />
          <div className="flex-1 bg-gray-50 min-h-screen">
            <SidebarTrigger className="mb-4" />
            <Outlet />
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
