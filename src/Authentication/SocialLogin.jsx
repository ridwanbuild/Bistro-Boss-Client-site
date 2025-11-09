import React, { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";
import toast from "react-hot-toast";
import useAxiosPublic from "../Hook/useAxiosPublic";

export default function SocialLogin() {
  const { googleWithLogin, navigate } = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();

  const handlerWithGoogle = () => {
    googleWithLogin().then((result) => {
      console.log("this is google with login", result.user);
      toast.success("Successfully Register with by Google");
      navigate("/");

      const userInfo = {
        name: result.user?.displayName,
        email: result.user?.email,
      };

      axiosPublic.post("/users", userInfo).then((res) => {
        if (res.data.insertedId) {
          console.log("New user inserted:", res.data.insertedId);
        } else {
          console.log("User already exists");
        }
        
      });
    });
  };

  return (
    <div>
      <div>
        <button
          onClick={handlerWithGoogle}
          type="submit"
          className="mt-4 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
        >
          Signup With Google
        </button>
      </div>
    </div>
  );
}
