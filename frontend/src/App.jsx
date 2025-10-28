import { Route, Routes } from "react-router";
import "./App.css";
import Root from "./utils/Root";
import Login from "./pages/Login";
import ProtectedRoutes from "./utils/ProtectedRoutes";
import Dashboard from "./pages/Dashboard";
import Categories from "./pages/Categories";
import Suppliers from "./pages/Suppliers";
import Products from "./pages/Products";
import Logout from "./pages/Logout";
import Users from "./pages/Users";
import Profile from "./pages/Profile";
import UserProducts from "./pages/user/UserProducts";
import UserOrders from "./pages/user/UserOrders";
import Summary from "./pages/Summary";
import Orders from "./pages/Orders";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Root />} />

        <Route element={<ProtectedRoutes requireRole={["admin"]} />}>
          <Route path="/admin-dashboard" element={<Dashboard />}>
            <Route index element={<Summary />} />
            <Route path="users" element={<Users />} />
            <Route path="products" element={<Products />} />
            <Route path="categories" element={<Categories />} />
            <Route path="orders" element={<Orders />} />
            <Route path="suppliers" element={<Suppliers />} />
            <Route path="profile" element={<Profile />} />
            <Route path="logout" element={<Logout />} />
          </Route>
        </Route>
        <Route path="/user-dashboard" element={<Dashboard />}>
          {/* <Route index element={<h1>Summary of user dashboard</h1>} /> */}
          <Route index element={<UserProducts />} />
          <Route path="orders" element={<UserOrders />} />
          <Route path="profile" element={<Profile />} />
          <Route path="logout" element={<Logout />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<h1>unauthorized</h1>} />
      </Routes>
    </>
  );
}

export default App;
