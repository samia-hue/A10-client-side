import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import logo from "../assets/logo.jpeg"
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import {toast } from 'react-toastify';

const Navbar = () => {

  const [user, setUser] = useState(null);

  const links = (
    <>
      <NavLink to="/" ><li className="bg-[#15803d] text-white text-[16px]  "><a>Home</a></li> </NavLink>
      <NavLink to="plants" ><li className="bg-[#15803d] text-white text-[16px]"><a>Plants</a></li> </NavLink>
      <NavLink to="profile" ><li className="bg-[#15803d] text-white text-[16px] "><a>My Profile</a></li> </NavLink>
      <NavLink to="/add-services" ><li className="bg-[#15803d] text-white text-[16px] "><a>Add Services</a></li> </NavLink>
    </>
  );

  useEffect(()=>{
   const unSubscribe =   onAuthStateChanged(auth, (currentUser) =>{

            setUser(currentUser);
            
        })
        return ()=>{
            unSubscribe();
        }
    },[])

  const handleLogOut = () =>{
    // console.log("logout click");
    signOut(auth).then(() =>{
      toast.success("Logged out successfully!");
;
      setUser(null)
    }).catch(error =>{
      toast.success(error.message)
    })
    
  }

  return (
    <div className="navbar bg-[#15803d] shadow-sm p-5 ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="  lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content  z-1 mt-3 w-52 p-2 shadow "
          >
            {links}
          </ul>
        </div>
        
      <div className="flex justify-center items-center gap-2">
        <img className=" h-[35px] w-[35px] rounded-full " src={logo} alt="Logo" />
        <a className="text-white text-2xl font-bold ">GreenNest</a>
      </div>

      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>
      <div className="navbar-end">

        {user ? <button onClick={handleLogOut} className="btn btn-secondary px-10">LogOut</button> :<Link to="/login"><a className="btn btn-secondary">Login</a></Link> }


      </div>
      
    </div>
  );
};

export default Navbar;


