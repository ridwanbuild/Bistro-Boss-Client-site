import React, { useContext } from "react";
import { NavLink, Link } from "react-router";
import {
  FaHome,
  FaShoppingCart,
  FaUserShield,
  FaUtensils,
  FaUsers,
  FaClipboardList,
  FaTools,
  FaBars,
  FaStore,
  FaEnvelope,
} from "react-icons/fa";
import User from "./User/User";
import Admin from "./Admin/Admin";
import { AuthContext } from "../AuthProvider/AuthProvider";
import useAdmin from "../Hook/useAdmin";

export default function SideBar() {
  
  const [isAdmin] = useAdmin()



  return (
    <div className="min-h-screen flex flex-col bg-[#e9b465] text-black py-12 p-6">
      {/* Logo / Header */}
      <Link to={`/`}>
        <div className="mb-8">
          <h1 className="text-xl font-extrabold">BISTRO BOSS</h1>
          <p className="text-sm font-semibold tracking-widest">RESTAURANT</p>
        </div>
      </Link>

      <div className="flex-grow">
        {isAdmin ? (
          <>
            <Admin></Admin>
          </>
        ) : (
          <>
            <User></User>
          </>
        )}
        



        <hr className="my-6 border-gray-800" />
      </div>

      {/* Public Navigation */}
      <div>
        <ul className="space-y-4 text-sm font-semibold">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-2 text-white"
                  : "flex items-center gap-2 hover:text-white"
              }
            >
              <FaHome /> Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/our-menu"
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-2 text-white"
                  : "flex items-center gap-2 hover:text-white"
              }
            >
              <FaBars /> Menu
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/order"
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-2 text-white"
                  : "flex items-center gap-2 hover:text-white"
              }
            >
              <FaStore /> Shop
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-2 text-white"
                  : "flex items-center gap-2 hover:text-white"
              }
            >
              <FaEnvelope /> Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
