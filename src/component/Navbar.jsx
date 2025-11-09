import React, { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { BsFillCartFill } from "react-icons/bs";
import { HiMenu, HiX } from "react-icons/hi";
import { useSelector } from "react-redux";
import Logo from "../assets/store-icon-logo.png";

const Navbar = () => {
  const cart = useSelector((state) => state.cart);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Hide navbar on login page
  if (location.pathname === "/") return null;

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <nav className="w-full bg-green-700 text-white shadow-md">
      <div className="max-w-[1100px] mx-auto flex justify-between items-center px-4 sm:px-6 py-3">
        <NavLink to="/home">
          <img src={Logo} width={70} alt="Store Logo" className="cursor-pointer" />
        </NavLink>

        <button
          className="sm:hidden text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>

        <div className="hidden sm:flex items-center gap-8 text-lg font-semibold">
          <NavLink to="/home" className="hover:text-gray-200">
            Home
          </NavLink>
          <NavLink to="/cart" className="relative hover:text-gray-200">
            <BsFillCartFill className="text-2xl" />
            <p className="absolute -top-2 -right-3 text-[12px] bg-red-600 w-5 h-5 flex items-center justify-center rounded-full border-2 border-green-700">
              {cart.length}
            </p>
          </NavLink>

          {user && <span className="text-sm text-gray-200">{user.email}</span>}

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium transition"
          >
            Logout
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="sm:hidden flex flex-col items-center gap-6 py-4 bg-green-800 text-lg font-semibold">
          <NavLink to="/home" onClick={() => setIsOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/cart" onClick={() => setIsOpen(false)}>
            <div className="flex items-center justify-center gap-2">
              <BsFillCartFill className="text-2xl" />
              <span>Cart</span>
              <span className="text-[12px] bg-red-600 w-5 h-5 flex items-center justify-center rounded-full border-2 border-green-700">
                {cart.length}
              </span>
            </div>
          </NavLink>
          <button
            onClick={() => {
              setIsOpen(false);
              handleLogout();
            }}
            className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-md text-sm transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
