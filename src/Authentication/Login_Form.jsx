import React, { useState } from "react";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { Link } from "react-router";
import SocialLogin from "./SocialLogin";

export default function Login_Form({ handlerLoginForm }) {


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid = email.trim() !== "" && password.trim() !== "";


  
  return (
    <div className="bg-gray-100 py-28 flex items-center justify-center">
      <div className="mx-4 lg:w-[500px] bg-white shadow-lg rounded-md p-8 border flex-col m-auto">

        <form
          onSubmit={handlerLoginForm}
          className=" w-full text-center"
        >
          <h1 className="text-teal-600 text-3xl mt-10 font-bold">Login</h1>
          <p className="text-gray-500 text-sm mt-2">
            Please sign in to continue
          </p>

          {/* Email Field */}
          <div className="flex items-center w-full mt-10 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <MdOutlineMarkEmailRead />

            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email id"
              className="bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-full"
              required
            />
          </div>

          {/* Password Field */}
          <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <RiLockPasswordLine />

            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-full"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="mt-5 text-left text-indigo-500">
            <a className="text-sm" href="#">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid} //
            className={`mt-4 w-full h-11 rounded-full  ${
              isFormValid
                ? "bg-indigo-500 text-white hover:opacity-90"
                : "bg-gray-300 text-gray-600 cursor-not-allowed"
            } transition-opacity`}
          >
            Login
          </button>
        </form>

        <SocialLogin></SocialLogin>

              {/* Footer Text */}
          <p className="text-gray-500 text-center cursor-pointer text-sm mt-3 mb-11">
            Don’t have an account?{" "}
            <Link
              to={`/register`}
              className="text-indigo-500 font-bold"
              href="#"
            >
              Sign up
            </Link>
          </p>



      </div>


    </div>
  );
}
