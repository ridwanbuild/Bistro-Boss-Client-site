import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import { auth } from "../Firebase/Firebase.config";
import { useNavigate } from "react-router";
import useAxiosPublic from "../Hook/useAxiosPublic";
const axiosPublic = useAxiosPublic()

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const googleProvider = new GoogleAuthProvider()

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Create new user
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Login user
  const loginUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Logout user
  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  // google with register or login
  const googleWithLogin = () =>{
    setLoading(true)
    return signInWithPopup(auth, googleProvider)
  }


  const AuthInfo = {
    user,
    setUser,
    loading,
    setLoading,
    createUser,
    loginUser,
    logOut,
    navigate,
    googleWithLogin
    
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(currentUser);
      
      if(currentUser) {
        
        const userInfo = {email: currentUser.email}
        axiosPublic.post('/jwt', userInfo)
        .then((res) => {
            if(res.data.token) {
              localStorage.setItem('access-token', res.data.token)
            }
        })

      } else{
          localStorage.removeItem("access-token")
      }
      

      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={AuthInfo}>
      {children}
    </AuthContext.Provider>
  );
}
