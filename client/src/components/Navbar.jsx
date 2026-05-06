import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-3 cursor-pointer transform hover:scale-105 transition duration-300"
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ✓
              </span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-2xl font-black text-white tracking-tight">TaskManager</h1>
              <p className="text-xs text-blue-100 font-semibold">Team Collaboration Tool</p>
            </div>
          </div>

          {/* Center - Navigation Links (can add more routes) */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate("/dashboard")}
              className={`text-sm font-bold transition-all duration-300 ${
                isActive("/dashboard")
                  ? "text-white"
                  : "text-blue-100 hover:text-white"
              }`}
            >
              Dashboard
            </button>
          </div>

          {/* Right - Logout Button */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm font-bold"
            >
              <span>👤</span>
              <span className="hidden sm:inline">Menu</span>
              <span className="text-lg">▼</span>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl py-2 z-50 animate-fadeIn">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 font-bold transition-all duration-200 flex items-center gap-2"
                >
                  <span>🚪</span> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
