import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [isMobile, setIsMobile] = useState(false);

  // Removed Registration from here to turn it into an action button
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="w-full bg-white shadow-md border-b border-gray-200 sticky top-0 z-[1000] px-0.5 md:px-12 py-2 flex justify-between items-center transition-all duration-300">

      {/* 1. Brand Logo (Left Side) */}
      <div className="flex-1">
        <Link to="/" className="cursor-pointer decoration-none flex items-center">
          <img src="/Logo.png" alt="MY Milk Dairy" className="h-12 w-auto object-contain" style={{ transform: 'scale(3.5)', transformOrigin: 'left center' }} />
        </Link>
      </div>

      {/* 2. Desktop Links (Center Aligned) */}
      <div className="hidden md:flex flex-1 justify-center gap-4 lg:gap-6 items-center">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `text-sm font-medium px-1 transition-all duration-300 ${isActive
                ? 'text-red-600 bg-transparent border-b-[2px] border-red-600 pb-0.5'
                : 'text-gray-600 hover:text-blue-600 pb-0.5'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      {/* 3. Action Buttons (Right Side) */}
      <div className="hidden md:flex flex-1 justify-end gap-3 items-center">
        <Link
          to="/login"
          className="px-5 py-1.5 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 text-sm font-bold rounded-sm hover:rounded-full transition-all duration-300"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-sm hover:rounded-full shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Register
        </Link>
      </div>

      {/* Mobile Toggle Icon */}
      <div
        className="md:hidden text-2xl cursor-pointer text-gray-800 hover:text-blue-600 transition-colors duration-300"
        onClick={() => setIsMobile(!isMobile)}
      >
        {isMobile ? "✖" : "☰"}
      </div>

      {/* Mobile Links Sidebar / Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 w-full h-[calc(100vh-60px)] bg-white border-b border-gray-200 flex flex-col items-center gap-4 py-8 shadow-2xl transition-all duration-500 ease-in-out z-[2000] ${isMobile ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => setIsMobile(false)}
            className={({ isActive }) =>
              `text-lg font-bold w-11/12 text-center py-3 transition-all ${isActive
                ? 'text-red-600 bg-red-50 rounded-xl'
                : 'text-gray-700 hover:text-blue-600'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
        {/* Mobile Buttons */}
        <div className="flex w-10/12 gap-4 mt-4 flex-col">
          <Link
            to="/login"
            className="w-full px-5 py-3 border-2 border-blue-600 text-blue-600 text-center font-bold text-lg rounded-xl transition-all duration-300"
            onClick={() => setIsMobile(false)}
          >
            Login
          </Link>
          <Link
            to="/register"
            className="w-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-center font-bold text-lg rounded-xl shadow-md transition-all duration-300"
            onClick={() => setIsMobile(false)}
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
