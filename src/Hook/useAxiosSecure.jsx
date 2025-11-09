import axios from "axios";
import React, { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";

const axiosSecure = axios.create({
  baseURL: "https://bistro-boss-two-user.vercel.app",
});

export default function useAxiosSecure() {
  const { logOut, navigate } = useContext(AuthContext);

  // Add a request interceptor
  axiosSecure.interceptors.request.use(
    function (config) {
      const token = localStorage.getItem("access-token");
      // console.log("request stopped by interceptors", token);
      config.headers.authorization = `Bearer ${token}`;

      return config;
    },
    function (error) {
      return Promise.reject(error);
    }
  );

  // Add a response interceptor
  axiosSecure.interceptors.response.use(
    function (response) {
      // console.log(response);

      return response;
    },
    (error) => {
      const status = error.response.status;
      console.log("status error in the interceptor ", status);

      // log out the user if the token is wrong 
      if (status === 401 || status === 403) {
        logOut(null);
        navigate("/login");
      }
      return Promise.reject(error);


    }
  );

  return axiosSecure;
}
