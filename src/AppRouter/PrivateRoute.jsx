import React, { useContext } from 'react'
import { AuthContext } from '../AuthProvider/AuthProvider'
import { Navigate, useLocation } from 'react-router';
import Loading from '../Component/Reuseable/Loading';

export default function PrivateRoute({children}) {

    const {user, loading, setLoading} = useContext(AuthContext)
    const location = useLocation()

    if(loading) {
        <Loading></Loading>
    }

    if (!user) {
    return (
      <Navigate to={`/login`} state={{ from: location }} replace></Navigate>
    );

    
  }

  return children
  
}
