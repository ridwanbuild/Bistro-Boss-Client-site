import { useQuery } from "@tanstack/react-query";
import React, { useContext } from "react";
import useAxiosSecure from "./useAxiosSecure";
import { AuthContext } from "../AuthProvider/AuthProvider";
import Loading from "../Component/Reuseable/Loading";

export default function useCart() {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);

  const {refetch, data: cart = [] } = useQuery({

    queryKey: ["cart", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/carts?email=${user?.email}`);
      return res.data;
    },
  });

  if(!cart) {
    return <Loading></Loading>
  }

  return [cart, refetch];
}
