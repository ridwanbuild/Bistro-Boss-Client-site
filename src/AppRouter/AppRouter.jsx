import React from "react";
import { Route, Routes } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import OurMenu from "../Pages/OurMenu";
import OurShop from "../Pages/Order";
import Login from "../Authentication/Login";
import Register from "../Authentication/Register";
import DashboardLayout from "../Dahboard/DashboardLayout";

import My_Cart from "../Dahboard/User/User_Item/My_Cart";

import User_Home from "../Dahboard/User/User_Item/User_Home";
import Reservation from "../Dahboard/User/User_Item/Reservation";
import Payment_History from "../Dahboard/User/User_Item/Payment_History";
import My_Booking from "../Dahboard/User/User_Item/My_Booking";
import Add_Review from "../Dahboard/User/User_Item/Add_Review";

import Admin_Home from "../Dahboard/Admin/Admin_Item/Admin_Home";
import Add_Items from "../Dahboard/Admin/Admin_Item/Add_Items";
import ALL_Users from "../Dahboard/Admin/Admin_Item/ALL_Users";
import Manage_Booking from "../Dahboard/Admin/Admin_Item/Manage_Booking";
import Manage_Items from "../Dahboard/Admin/Admin_Item/Manage_Items";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";

function AppRouter() {
  return (
    <Routes>
      {/* Public Routes with Main Layout */}
      <Route element={<Layout></Layout>}>
        <Route index element={<Home></Home>}></Route>
        <Route path="/contact" element={<Contact></Contact>}></Route>

        <Route path="/our-menu" element={<OurMenu></OurMenu>}></Route>
        <Route path="/order" element={<OurShop></OurShop>}></Route>

        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/register" element={<Register></Register>}></Route>
      </Route>

      {/* Dashboard Routes with its own layout */}
      <Route
        path="/dashboard"
        element={
            <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>
        }
      >
        {/* user item */}
        <Route path="my-cart" element={<My_Cart></My_Cart>}></Route>
        <Route path="user-home" element={<User_Home></User_Home>}></Route>
        <Route path="reservation" element={<Reservation></Reservation>}></Route>

        <Route
          path="payment"
          element={<Payment_History></Payment_History>}
        ></Route>

        <Route path="my-booking" element={<My_Booking></My_Booking>}></Route>
        <Route path="add-review" element={<Add_Review></Add_Review>}></Route>

        {/* Admin item */}
        <Route path="admin-home" element={<AdminRoute><Admin_Home></Admin_Home></AdminRoute>}></Route>

        <Route path="add-items" element={<AdminRoute><Add_Items></Add_Items></AdminRoute>}></Route>

        <Route path="all-users" element={<AdminRoute><ALL_Users></ALL_Users></AdminRoute>}></Route>

        <Route
          path="manage-item"
          element={<AdminRoute><Manage_Items></Manage_Items></AdminRoute>}
        ></Route>

        <Route
          path="manage-booking"
          element={<AdminRoute><Manage_Booking></Manage_Booking></AdminRoute>}
        ></Route>

      </Route>
    </Routes>
  );
}

// testimonials

export default AppRouter;
