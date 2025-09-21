import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

const Navbar = ({ user, logout }) => {
  const { darkMode, setDarkMode } = useTheme();
  const location = useLocation();
  const hideToggle = location.pathname === "/login";

  return (
    <nav
      className={`transition-colors duration-500 border-b backdrop-blur-sm
        ${darkMode
          ? "bg-slate-900 border-slate-700 text-white"
          : "bg-white border-slate-300 text-slate-900"}`}
    >
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className={`text-3xl font-extrabold tracking-tight transition-colors duration-500`}
        >
          <span className="text-emerald-400">&lt;</span>
          <span
            className={`bg-clip-text text-transparent 
              ${darkMode
                ? "bg-gradient-to-r from-slate-100 to-slate-400"
                : "bg-gradient-to-r from-black to-gray-700"}`}
          >
            pass
          </span>
          <span className="text-emerald-400">OP/&gt;</span>
        </Link>

        <div className="flex items-center gap-4">
          {/* Dark Mode Toggle */}
          {!hideToggle && (
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors duration-300
                ${darkMode ? "hover:bg-slate-700/50" : "hover:bg-slate-200/50"}`}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>
          )}

          {/* Login / Logout Button */}
          {user ? (
            <button
              onClick={logout}
              className={`cursor-pointer group flex items-center px-5 py-2.5 font-semibold rounded-xl shadow-lg transition-all duration-300
                ${darkMode
                  ? "bg-red-600 hover:bg-red-700 text-white shadow-red-500/25"
                  : "bg-red-500 hover:bg-red-600 text-white shadow-red-400/25"}`}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className={`cursor-pointer group flex items-center px-5 py-2.5 font-semibold rounded-xl shadow-lg transition-all duration-300
                ${darkMode
                  ? "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-emerald-500/25"
                  : "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-slate-900 shadow-emerald-400/25"}`}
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
