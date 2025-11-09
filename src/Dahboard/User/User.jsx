import React from "react";
import {
  FaClipboardList,
  FaHome,
  FaShoppingCart,
  FaRegCreditCard,
  FaStar,
  FaBook,
} from "react-icons/fa";
import { NavLink } from "react-router";
import useCart from "../../Hook/useCart";

export default function User() {

  const [cart] = useCart()

return (
    <div>
      {/* user Dashboard */}
      <ul className="space-y-4 text-sm font-semibold">
        <li>
          <NavLink
            to="/dashboard/user-home"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white hover:transition"
            }
          >
            <FaHome /> User Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/reservation"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaClipboardList /> Reservation
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/payment"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaRegCreditCard /> Payment History
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/my-cart"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaShoppingCart /> My Cart ({cart.length})
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/add-review"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaStar /> Add Review
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/my-booking"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-2 text-white font-semibold"
                : "flex items-center gap-2 hover:text-white"
            }
          >
            <FaBook /> My Booking
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
