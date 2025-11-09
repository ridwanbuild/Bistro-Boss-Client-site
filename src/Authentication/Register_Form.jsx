import React from "react";
import {
  MdOutlineEmail,
  MdOutlinePerson,
  MdOutlinePhotoCamera,
} from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { Link } from "react-router";
import SocialLogin from "./SocialLogin";

export default function Register_Form({ handlerFormRegister,  }) {
  return (
    <div className="bg-gray-100 lg:py-28 py-10 flex items-center justify-center">
      <div className="mx-4 lg:w-[500px] bg-white shadow-lg rounded-md p-8 border flex-col m-auto">

        <form
          onSubmit={handlerFormRegister}
          className=" w-full text-center  "
        >
          <h1 className="text-teal-600 text-3xl mt-10 font-bold">Register</h1>
          <p className="text-gray-500 text-sm mt-2">
            Please sign in to continue
          </p>

          {/* Name Field */}
          <div className="flex mb-5 items-center w-full mt-10 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <MdOutlinePerson />
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-full"
              required
            />
          </div>

          {/* Photo Field */}
          <div className="flex mb-5 items-center w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <MdOutlinePhotoCamera />
            <input
              type="url"
              name="photo"
              placeholder="Photo URL"
              className="bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-full"
              required
            />
          </div>

          {/* Email Field */}
          <div className="flex mb-5 items-center w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <MdOutlineEmail />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-full"
              required
            />
          </div>

          {/* Password Field */}
          <div className="flex mb-5 items-center w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <RiLockPasswordLine />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-full"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-4 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
          >
            Register
          </button>
        </form>

        <SocialLogin ></SocialLogin>

        {/* Footer Text */}
        <p className="text-gray-500 text-center cursor-pointer text-sm mt-3">
          I have already an account{" "}
          <Link
            to="/login"
            className="text-indigo-500 cursor-pointer font-bold"
          >
            Login
          </Link>
        </p>


      </div>
    </div>

  );
}
