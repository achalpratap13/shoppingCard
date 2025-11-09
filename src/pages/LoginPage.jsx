import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/store-icon-logo.png"; 
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email && password) {
      const user = { email };
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("auth", "true");
      toast.success("Login Successful 🎉");
      setTimeout(() => navigate("/home"), 1000);
    } else {
      toast.error("Please enter email and password!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50 flex flex-col">
      {/* ===== Navbar (Top) ===== */}
      <nav className="w-full bg-green-700 text-white shadow-lg">
        <div className="max-w-[1100px] mx-auto flex justify-between items-center px-6 py-3">
          <div className="flex items-center gap-3">
            <img src={Logo} alt="Store Logo" width={50} />
            <h1 className="text-xl font-bold tracking-wide">ShopEasy</h1>
          </div>
          <p className="text-sm text-gray-200">
            Welcome to your favorite store 🛍️
          </p>
        </div>
      </nav>

      {/* ===== Main Login Form ===== */}
      <div className="flex-grow flex justify-center items-center px-4">
        <form
          onSubmit={handleLogin}
          className="bg-white w-full max-w-sm shadow-lg rounded-2xl p-8 flex flex-col gap-5 border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-center text-green-700 mb-2">
            Login to Continue
          </h2>
          <p className="text-sm text-gray-500 text-center mb-4">
            Access your account to shop with ease
          </p>

          <input
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 focus:border-green-500 p-2 rounded-md focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            className="border border-gray-300 focus:border-green-500 p-2 rounded-md focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition font-semibold"
          >
            Login
          </button>

          <p className="text-center text-gray-500 text-sm mt-3">
            Don’t have an account?{" "}
            <span className="text-green-700 font-medium cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
        </form>
      </div>

      {/* ===== Footer ===== */}
      <footer className="text-center text-gray-500 py-4 text-sm border-t">
        © {new Date().getFullYear()} ShopEasy. All rights reserved.
      </footer>

      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
};

export default LoginPage;
