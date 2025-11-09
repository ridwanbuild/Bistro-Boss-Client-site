import React from "react";
import { NavLink } from "react-router";
import {
  FaUserShield,
  FaUtensils,
  FaUsers,
  FaClipboardList,
  FaBoxes,
  FaCalendarAlt,
} from "react-icons/fa";
import useAllUser from "../../Hook/useAllUser";
import useMenu from "../../Hook/useMenu";

export default function Admin() {

  const [, users] = useAllUser()
  const [menu] = useMenu()


  return (
    <div className="">
      <ul className="space-y-4 text-sm font-semibold">
        <li>
          <NavLink
            to="/dashboard/admin-home"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaUserShield /> Admin Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/add-items"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaUtensils /> Add Items
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/manage-item"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaBoxes /> Manage Items ({menu.length})
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/manage-booking"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaCalendarAlt /> Manage Booking
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/all-users"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaUsers /> All Users ({users.length})
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
