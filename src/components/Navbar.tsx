import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="text-xl font-black tracking-tight text-indigo-600"
        >
          EVENTGATE
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-indigo-600 ${
                isActive ? "text-indigo-600" : "text-gray-600"
              }`
            }
          >
            Events
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `hover:text-indigo-600 ${
                isActive ? "text-indigo-600" : "text-gray-600"
              }`
            }
          >
            Dashboard
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-gray-600 hover:text-indigo-600"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="text-sm font-medium text-white bg-indigo-600 px-4 py-2 rounded-full hover:bg-indigo-700 transition-colors"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;