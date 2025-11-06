import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
          SlotSwapper
        </h1>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-lg">
          <Link to="/" className="hover:text-gray-200 transition">Home</Link>
          <Link to="/dashboard" className="hover:text-gray-200 transition">Dashboard</Link>
          <Link to="/swappable-slots" className="hover:text-gray-200 transition">Swappable Slots</Link>
          <Link to="/swap-requests" className="hover:text-gray-200 transition">Swap Requests</Link>
        </div>

        {/* Auth Section */}
        <div className="space-x-4 flex items-center">
          {user ? (
            <>
              <span className="font-semibold">
                Hi, {user.name.split(" ")[0]} 👋
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded-lg font-semibold hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-800 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
