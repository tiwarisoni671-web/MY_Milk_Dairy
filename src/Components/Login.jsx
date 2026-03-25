import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaCheckCircle } from 'react-icons/fa';
import Footer from "./Footer";

function LoginForm() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!loginData.email || !loginData.password) {
      alert("Please enter email and password");
      return;
    }

    console.log("Login Data:", loginData);
    alert("Login Successful ✅");
  };

  const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300 placeholder-gray-400";

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">

      <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.7] contrast-[1.1] scale-[1.2]"
        >
          <source src="/Home.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        <div className="relative z-10 text-center text-white px-6">
          <span className="inline-block text-yellow-400 font-extrabold tracking-[0.3em] uppercase text-xs mb-3 px-4 py-1.5 border border-yellow-400/40 rounded-full bg-yellow-400/10 backdrop-blur-sm">
            🥛 Welcome Back
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
            Swaagat Hai <span className="text-yellow-400">Aapka Phir Se!</span>
          </h1>
          <p className="text-blue-100 text-sm md:text-lg max-w-xl mx-auto font-medium">
            Apna account login karein aur apni daily subscription ko aaram se manage karein.
          </p>
        </div>
      </div>

      {/* ===== FORM SECTION ===== */}
      <div className="flex-1 w-full bg-gray-50 flex items-center justify-center px-0 md:px-4 py-16 -mt-20 md:-mt-32 relative z-20">
        <div className="w-full max-w-5xl flex flex-col md:flex-row bg-white rounded-none md:rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] border-x-0 md:border border-gray-100 overflow-hidden">
          
          {/* Left Side: Benefits/Text */}
          <div className="w-full md:w-1/2 bg-blue-950 p-10 md:p-16 text-white flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
              Manage Karein Apni <span className="text-yellow-400">Daily Health</span>
            </h2>
            <p className="text-blue-200 mb-10 text-base md:text-lg leading-relaxed">
              Login karke aap asani se apna milk delivery schedule, payments aur balance check kar sakte hain.
            </p>
            
            <ul className="space-y-5">
              {[
                "Rozana delivery ka status dekhein",
                "Milk quantity kabhi bhi badlein",
                "Monthly bills aur payments manage karein",
                "Exclusive offers aur rewards payein"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-4 text-sm md:text-base font-medium">
                  <span className="text-yellow-400 text-xl"><FaCheckCircle /></span>
                  {text}
                </li>
              ))}
            </ul>
            
            <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-xs text-blue-300 italic">"Hamara maqsad hai har ghar tak shuddhata pahunchana, bina kisi rukawat ke."</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
            <div className="mb-10 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-black text-blue-950 mb-2">Welcome Back!</h3>
              <p className="text-gray-500 font-medium">Apne account details bharein</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Email */}
              <div className="relative group">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Email Address</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                    <FaEnvelope />
                  </span>
                  <input
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    value={loginData.email}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-12 pr-4 py-4 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="relative group">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Password</label>
                  <span className="text-[10px] text-blue-600 font-black cursor-pointer hover:underline uppercase tracking-tighter">Forgot?</span>
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                    <FaLock />
                  </span>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={loginData.password}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-12 pr-4 py-4 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <label htmlFor="remember" className="text-xs text-gray-500 font-bold cursor-pointer">Remember me for 30 days</label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-950 hover:bg-blue-800 text-white font-black py-4 rounded-xl text-base shadow-[0_10px_30px_rgba(30,58,138,0.25)] hover shadow-none hover:-translate-y-1 transition-all duration-300"
              >
                Login Karein ➔
              </button>

              <p className="text-center text-sm text-gray-500 mt-8">
                Account nahi hai?{" "}
                <Link to="/register" className="text-blue-600 font-extrabold hover:underline">Naya Account Banayein</Link>
              </p>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default LoginForm;