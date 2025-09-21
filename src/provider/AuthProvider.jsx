import React, { createContext, useEffect, useState } from "react";
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged,signInWithEmailAndPassword,signOut, updateProfile } from "firebase/auth";
import app from "../firebase/firebase.config";

const auth = getAuth(app);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [loading,setLoading] = useState(true);

  // console.log(loading,user);

  const createUser = (email,password) =>{
    return createUserWithEmailAndPassword(auth,email,password);

  }

  const logOut = () => {
    return  signOut(auth);
  }

  const singIn = (email,password) => {
    return signInWithEmailAndPassword(auth,email,password);
  }

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser,updatedData);
  }

  // user আছে কিনা তা চেক করে 
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth,(currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return ()=>{
      unsubscribe();
    };
  },[]);

  const authData = {
    user,
    setUser,
    createUser,
    logOut,
    singIn,
    loading,
    setLoading,
    updateUser
  };

  return (
    <AuthContext.Provider value={authData}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
