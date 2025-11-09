import React, { useContext } from "react";
import Register_Form from "./Register_Form";
import { AuthContext } from "../AuthProvider/AuthProvider";
import toast from "react-hot-toast";

import { updateProfile } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";
import useAxiosPublic from "../Hook/useAxiosPublic";

export default function Register() {
  const { createUser, navigate, googleWithLogin } = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();

  const handlerFormRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    const name = form.name.value;
    const photo = form.photo.value;

    // console.log({ name, photo, email, password });

    try {
      // Create user
      const result = await createUser(email, password);
      const user = result.user;

      // update profile by firebase
      updateProfile(user, {
        displayName: name,
        photoURL: photo,
      });

      // send to data on the mongodb
      const userInfo = {
        name: name,
        email: email,
      };

      // send user info on mongodb
      axiosPublic.post("/users", userInfo).then((res) => {
        console.log("server response", res.data);
      });

      toast.success("User registered successfully!");
      form.reset();
      navigate("/");
    } catch (error) {
      toast.error("Registration failed");
      console.error("Register Error:", error);
    }
  };

  // singUp with google
  // const handlerWithGoogle = () => {
  //   console.log("hi");
  // };

  return (
    <Register_Form
      // handlerWithGoogle={handlerWithGoogle}
      handlerFormRegister={handlerFormRegister}
    />
  );
}
