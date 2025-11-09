import React, { useContext, useEffect } from "react";
import Login_Form from "./Login_Form";
import { AuthContext } from "../AuthProvider/AuthProvider";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
export default function Login() {

  const {loginUser, setUser} = useContext(AuthContext)

  const location = useLocation()
  const navigate = useNavigate()
  const from = location.state?.from.pathname || "/"


  const handlerLoginForm = async(e) => {
    e.preventDefault();
    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;

    try {

      await loginUser(email, password)
      toast.success('Welcome Back')

      
      navigate(from, {replace: true})
      form.reset()




    } catch (error) {
      toast.error('Failed Login')
      console.log(error);
      
    }


  };



  return <Login_Form handlerLoginForm={handlerLoginForm}></Login_Form>;
}
