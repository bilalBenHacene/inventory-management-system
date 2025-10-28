import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import {
  ChartColumnStacked,
  CircleUserRound,
  LogOut,
  Package,
  ShoppingCart,
  Store,
  Truck,
  User,
  UserPen,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Link, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";

const CustomSidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarLinks, setSidebarLinks] = useState();
  const adminLinks = [
    {
      label: "Dashboard",
      url: "/admin-dashboard",
      icon: Store,
    },
    {
      label: "Products",
      url: "/admin-dashboard/products",
      icon: Package,
    },
    {
      label: "Categories",
      url: "/admin-dashboard/categories",
      icon: ChartColumnStacked,
    },
    {
      label: "Orders",
      url: "/admin-dashboard/orders",
      icon: ShoppingCart,
    },
    {
      label: "Suppliers",
      url: "/admin-dashboard/suppliers",
      icon: Truck,
    },
    {
      label: "Users",
      url: "/admin-dashboard/users",
      icon: User,
    },
  ];
  const userLinks = [
    {
      label: "Products",
      url: "/user-dashboard",
      icon: Package,
    },
    {
      label: "Orders",
      url: "/user-dashboard/orders",
      icon: ShoppingCart,
    },
  ];
  useEffect(() => {
    if (user)
      user.role == "admin"
        ? setSidebarLinks(adminLinks)
        : setSidebarLinks(userLinks);
    else navigate("/");
  }, []);

  return (
    <Sidebar
      className="w-64 !text-white transition-all duration-300 ease-in-out"
      collapsible="icon"
    >
      <SidebarContent className="bg-gray-800">
        <SidebarGroup className="overflow-hidden">
          <SidebarGroupLabel className="text-white text-lg font-bold mb-5 uppercase">
            Inventory
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="text-white">
              {sidebarLinks?.map((link, index) => {
                const isActive = location.pathname === link.url;
                return (
                  <SidebarMenuItem key={index}>
                    <SidebarMenuButton
                      asChild
                      className={isActive && "text-gray-800 bg-gray-300"}
                    >
                      <Link to={link.url} className="flex items-center gap-2">
                        <link.icon className="h-4 w-4" />
                        <span>{link.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="bg-gray-900 text-white p-0">
        <SidebarGroup className="">
          <SidebarGroupLabel className="text-gray-300">
            <div className="flex items-center gap-2">
              <CircleUserRound className="h-4 w-4" />
              <span>{user?.email}</span>
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  className={`${
                    user &&
                    location.pathname === `/${user.role}-dashboard/profile` &&
                    "text-gray-800 bg-gray-300"
                  }`}
                >
                  <Link
                    to={`/${user?.role}-dashboard/profile`}
                    className="flex items-center gap-2"
                  >
                    <UserPen className="h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  className={
                    location.pathname === `/${user?.role}-dashboard/logout` &&
                    "text-gray-800 bg-gray-300"
                  }
                >
                  <Link
                    to={`/${user?.role}-dashboard/logout`}
                    className="flex items-center gap-2 "
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  );
};

export default CustomSidebar;
