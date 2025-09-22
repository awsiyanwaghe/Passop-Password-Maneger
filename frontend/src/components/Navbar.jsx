import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ user, logout }) => {
  const location = useLocation();
  const hideToggle = location.pathname === "/login";

  return (
    <nav className="transition-colors duration-500 border-b backdrop-blur-sm bg-slate-900 border-slate-700 text-white">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-tight transition-colors duration-500"
        >
          <span className="text-emerald-400">&lt;</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400">
            pass
          </span>
          <span className="text-emerald-400">OP/&gt;</span>
        </Link>

        <div className="flex items-center gap-4">
          {/* Login / Logout Button */}
          {user ? (
            <button
              onClick={logout}
              className="cursor-pointer group flex items-center px-5 py-2.5 font-semibold rounded-xl shadow-lg transition-all duration-300
                         bg-red-600 hover:bg-red-700 text-white shadow-red-500/25"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="cursor-pointer group flex items-center px-5 py-2.5 font-semibold rounded-xl shadow-lg transition-all duration-300
                         bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-emerald-500/25"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
