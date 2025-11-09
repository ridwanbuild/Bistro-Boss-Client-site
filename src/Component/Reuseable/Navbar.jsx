import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import Hamburger from "hamburger-react";
import { AnimatePresence, easeInOut, motion } from "framer-motion";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import { PiShoppingCartSimple } from "react-icons/pi";
import useCart from "../../Hook/useCart";



export default function Navbar() {
  const [isOpen, setOpen] = useState(false);

  const { user, logOut, navigate } = useContext(AuthContext);
  const [cart] = useCart();

  const handlerLogOut = () => {
    logOut(null);
    navigate("/login");
  };

  return (
    <header className="border-0 fixed w-full bg-white z-30 border-b border-gray-300">
      <nav className="container relative m-auto text-gray-900 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="lg:text-2xl text-teal-600 ps-3 text-xl font-bold font-script ">
          <NavLink to="/">
            <h2 className="">Bistro Boss </h2>
          </NavLink>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center justify-between">
          <ul className="hidden me-6 md:flex space-x-6 text-sm font-medium">
            <li>
              <NavLink to="/" className="">
                HOME
              </NavLink>
            </li>

            <li>
              <NavLink to="/our-menu" className="">
                OUR MENU
              </NavLink>
            </li>

            <li>
              <NavLink to="/dashboard" className="">
                DASHBOARD
              </NavLink>
            </li>

            <li>
              <NavLink to="/order" className="">
                ORDER
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" className="">
                CONTACT
              </NavLink>
            </li>
          </ul>

          {user ? (
            <>
              <div className=" flex items-center space-x-3 text-sm font-semibold">

              <Link to={`/dashboard/my-cart`}>
                <div className="relative cursor-pointer inline-block">

                  <div className="text-2xl rounded flex items-center justify-center">
                    <PiShoppingCartSimple />
                  </div>

                  <span className="absolute -top-3 -right-3 bg-purple-600 text-white text-xs font-bold p-1 flex items-center justify-center rounded-full">
                    +{cart.length}
                  </span>
                  
                </div>
              </Link>


                <Link
                  onClick={handlerLogOut}
                  className="bg-green-100 px-4 py-1 rounded-sm"
                  to={`/login`}
                >
                  Logout
                </Link>
                
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-3 text-sm font-semibold">
                <Link
                  className="bg-green-100 px-4 py-1 rounded-sm"
                  to={`/login`}
                >
                  LOGIN
                </Link>

                <Link
                  className="bg-green-100 px-4 py-1 rounded-sm"
                  to={`/register`}
                >
                  REGISTER
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Mobile Navigation */}

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: isOpen ? "0%" : "-100%" }}
              key="mobileMenu"
              transition={{ duration: 0.5, ease: "easeOut" }}
              exit={{ x: "-100%", opacity: 0 }}
              className={` h-screen left-0 px-3 w-68 top-20 z-20 bg-gray-100  absolute`}
            >
              <div className="z-20">
                <ul className="flex pt-10 space-y-3 flex-col space-x-6 text-sm font-medium">
                  <li>
                    <NavLink to="/" onClick={() => setOpen(false)} className="">
                      HOME
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/our-menu"
                      onClick={() => setOpen(false)}
                      className=""
                    >
                      OUR MENU
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/dashboard/my-cart"
                      onClick={() => setOpen(false)}
                      className=""
                    >
                      DASHBOARD
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/order" className="">
                      ORDER
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/contact"
                      onClick={() => setOpen(false)}
                      className=""
                    >
                      CONTACT
                    </NavLink>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* hamburger */}
        <div className="lg:hidden">
          <Hamburger toggled={isOpen} toggle={setOpen}></Hamburger>
        </div>
      </nav>
    </header>
  );
}
