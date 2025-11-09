import { Sidebar } from "lucide-react";
import React from "react";
import { Outlet } from "react-router";
import SideBar from "./SideBar";

function DashboardLayout() {
  return (
    <div className="grid container m-auto grid-cols-12">


      <div className="col-span-2 ">
        <SideBar></SideBar>
      </div>

      <div className=" py-12 p-6 col-span-10 bg-slate-200">
        <Outlet></Outlet>
      </div>


    </div>
  );
}

export default DashboardLayout;
