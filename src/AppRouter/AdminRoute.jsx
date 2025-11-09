import React, { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";
import Loading from "../Component/Reuseable/Loading";
import { Navigate, useLocation } from "react-router";
import useAdmin from "../Hook/useAdmin";

export default function AdminRoute({ children }) {
  const { user, loading, setLoading } = useContext(AuthContext);
  const location = useLocation();
  
  const [isAdmin, isAdminLoading] = useAdmin();

  if (loading || isAdminLoading) {
    <Loading></Loading>;
  }

  if (user && isAdmin) {
    return children;
  }


  return <Navigate to={`/`} state={{ from: location }} replace></Navigate>;
}
