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
    <nav className="w-full bg-white shadow-md border-b border-gray-200 sticky top-0 z-[1000] px-6 md:px-12 py-2 flex justify-between items-center transition-all duration-300">
      
      {/* 1. Brand Logo (Left Side) */}
      <div className="flex-1">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-gray-800 cursor-pointer decoration-none">
          MY milk <span className="text-blue-600">Dairy</span>
        </Link>
      </div>
      
      {/* 2. Desktop Links (Center Aligned) */}
      <div className="hidden md:flex flex-1 justify-center gap-4 lg:gap-6 items-center">
        {navItems.map((item) => (
          <NavLink 
            key={item.name} 
            to={item.path} 
            className={({ isActive }) => 
              `text-sm font-medium px-1 transition-all duration-300 ${
                isActive 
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
        className={`md:hidden absolute top-full w-full bg-white border-b border-gray-200 flex flex-col items-center gap-4 py-6 shadow-2xl transition-all duration-500 ease-in-out ${isMobile ? 'left-0 opacity-100' : '-left-full opacity-0'}`}
        onClick={() => setIsMobile(false)}
      >
        {navItems.map((item) => (
          <NavLink 
            key={item.name} 
            to={item.path} 
            className={({ isActive }) => 
              `text-base font-medium w-11/12 text-center py-2 transition-all ${
                isActive 
                  ? 'text-red-600 bg-transparent font-semibold shadow-sm rounded-md' 
                  : 'text-gray-700 hover:text-blue-600'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
        {/* Mobile Buttons */}
        <div className="flex w-10/12 gap-3 mt-2 flex-col sm:flex-row">
          <Link 
            to="/login"
            className="flex-1 px-5 py-2.5 border-2 border-blue-600 text-blue-600 text-center font-bold text-lg rounded-sm hover:rounded-full transition-all duration-300"
            onClick={() => setIsMobile(false)}
          >
            Login
          </Link>
          <Link 
            to="/register"
            className="flex-1 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-center font-bold text-lg rounded-sm hover:rounded-full shadow-md transition-all duration-300"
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
