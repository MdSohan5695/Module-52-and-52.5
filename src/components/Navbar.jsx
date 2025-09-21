import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import userIcon from "../assets/user.png";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user,logOut } = useContext(AuthContext);
  const handleLogout = ()=> {
    // console.log("try to log out");
    logOut()
    .then(() => {
        alert("sign out succuss");
  // Sign-out successful.
}).catch((error) => {
  // An error happened.
  // console.log(error);
});


  }
  return (
    <div className="flex justify-between items-center py-5 ">
      <div className="">{user && user.email}</div>
      <div className="nav flex gap-5 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="user flex gap-5">
        <img className="w-12 rounded-full" src={`${user ? user.photoURL : userIcon}`} alt="" />

        {user ? (
          <Link onClick={handleLogout} className="btn btn-primary">Log Out</Link>
        ) : (
          <Link to="/auth/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
