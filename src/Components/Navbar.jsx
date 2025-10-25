import React from "react";
import { NavLink } from "react-router";
import logo from "../assets/logo.jpeg"

const Navbar = () => {
  const links = (
    <>
      <NavLink to="/home" ><li className="bg-[#15803d] text-white text-[16px]  "><a>Home</a></li> </NavLink>
      <NavLink to="/plants" ><li className="bg-[#15803d] text-white text-[16px]"><a>Plants</a></li> </NavLink>
      <NavLink to="/profile" ><li className="bg-[#15803d] text-white text-[16px] "><a>My Profile</a></li> </NavLink>
    </>
  );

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
        <a className="btn btn-secondary">Login</a>
      </div>
    </div>
  );
};

export default Navbar;
