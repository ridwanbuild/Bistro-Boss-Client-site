import { useQuery } from "@tanstack/react-query";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";
import useAxiosPublic from "./useAxiosPublic";
import Loading from "../Component/Reuseable/Loading";

const useMenu = () => {

  // const {user} = useContext(AuthContext)
  const axiosPublic = useAxiosPublic()

   const {refetch, data: menu = [], isPending: loading } = useQuery({

    queryKey: ["menu"],
    queryFn: async () => {
      const res = await axiosPublic.get(`/menu`);
      return res.data;
    },
  });

  if(!menu) {
    return <Loading></Loading>
  }

  return [menu, refetch, loading];
};

export default useMenu;
