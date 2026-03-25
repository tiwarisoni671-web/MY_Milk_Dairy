import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaLock, FaCheckCircle, FaAward, FaTruck, FaLeaf } from 'react-icons/fa';
import Footer from "./Footer";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    age: "",
    gender: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      alert("Please fill all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    console.log("Form Data:", formData);
    alert("Registration Successful ✅");
  };

  const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300 placeholder-gray-400";

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">

      <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.7] contrast-[1.1]"
          style={{ transform: 'scale(1.1)' }}
        >
          <source src="/Home.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        <div className="relative z-10 text-center text-white px-6">
          <span className="inline-block text-yellow-400 font-extrabold tracking-[0.3em] uppercase text-xs mb-3 px-4 py-1.5 border border-yellow-400/40 rounded-full bg-yellow-400/10 backdrop-blur-sm">
            🌿 Pure & Fresh
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
            Shuddhata Ki <span className="text-yellow-400">Nayi Shuruat</span>
          </h1>
          <p className="text-blue-100 text-sm md:text-lg max-w-xl mx-auto font-medium">
            Aaj hi hamari family ka hissa banein aur payein tajgi bhara shuddh A2 doodh seedhe apne ghar tak.
          </p>
        </div>
      </div>

      {/* ===== FORM SECTION ===== */}
      <div className="flex-1 w-full bg-gray-50 flex items-center justify-center px-0 md:px-4 py-16 -mt-20 md:-mt-32 relative z-20">
        <div className="w-full max-w-5xl flex flex-col md:flex-row bg-white rounded-none md:rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] border-x-0 md:border border-gray-100 overflow-hidden">
          
          {/* Left Side: Brand Value/Benefits */}
          <div className="w-full md:w-2/5 bg-blue-950 p-10 md:p-14 text-white flex flex-col justify-center">
            <h2 className="text-3xl font-black mb-8 leading-tight">
              Hamari <span className="text-yellow-400">Purity</span>, <br />Aapki Healthy Life!
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="text-yellow-400 text-2xl mt-1"><FaAward /></div>
                <div>
                  <h4 className="font-bold text-base">Certified A2 Purity</h4>
                  <p className="text-blue-200 text-xs mt-1">Hamara milk laboratory me tested aur fully shuddh hai.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-yellow-400 text-2xl mt-1"><FaTruck /></div>
                <div>
                  <h4 className="font-bold text-base">Roz subah 7 baje</h4>
                  <p className="text-blue-200 text-xs mt-1">Bina kisi late, tajgi ke saath aapke ghar tak.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-yellow-400 text-2xl mt-1"><FaLeaf /></div>
                <div>
                  <h4 className="font-bold text-base">Eco-Friendly Glass Bottles</h4>
                  <p className="text-blue-200 text-xs mt-1">Plastics ko kahe bye, aur shuddh glass me doodh paayein.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-blue-950 font-black text-xs">5k+</div>
                <p className="text-xs text-blue-100 font-medium">Hazaro parivaron ne chunna hai hamari shuddhata.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="w-full md:w-3/5 p-8 md:p-14">
            <div className="mb-10">
              <h3 className="text-2xl font-black text-blue-950">Naya Account Banayein</h3>
              <p className="text-gray-500 text-sm font-medium">Bas kuch details aur shuddhata aapke dwar pe!</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Pura Naam</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-600 transition-colors"><FaUser /></span>
                    <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none md:placeholder:opacity-0 lg:placeholder:opacity-100" />
                  </div>
                </div>
                <div className="group">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Email Address</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-600 transition-colors"><FaEnvelope /></span>
                    <input type="email" name="email" placeholder="email@example.com" value={formData.email} onChange={handleChange} className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="group">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Delivery Address</label>
                <div className="relative">
                  <span className="absolute left-4 top-4 text-gray-300 group-focus-within:text-blue-600 transition-colors"><FaMapMarkerAlt /></span>
                  <textarea name="address" placeholder="Pura address likhein..." value={formData.address} onChange={handleChange} rows={2} className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none resize-none" />
                </div>
              </div>

              {/* Row 2: Age & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Aayu (Age)</label>
                  <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" />
                </div>
                <div className="group">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Mobile Number</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-600 transition-colors"><FaPhoneAlt /></span>
                    <input type="tel" name="phone" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={handleChange} className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" />
                  </div>
                </div>
              </div>

              {/* Gender */}
              <div className="py-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">Gender (Ling)</label>
                <div className="flex gap-3">
                  {["Male", "Female", "Other"].map(g => (
                    <label key={g} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border cursor-pointer text-xs font-bold transition-all ${formData.gender === g ? 'bg-blue-950 border-blue-950 text-white shadow-lg' : 'bg-gray-50 border-gray-300 text-gray-500 hover:border-blue-300'}`}>
                      <input type="radio" name="gender" value={g} onChange={handleChange} className="hidden" />
                      {g}
                    </label>
                  ))}
                </div>
              </div>

              {/* Row 3: Passwords */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Password</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-600 transition-colors"><FaLock /></span>
                    <input type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" />
                  </div>
                </div>
                <div className="group">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-600 transition-colors"><FaLock /></span>
                    <input type="password" name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-blue-950 hover:bg-blue-800 text-white font-black py-4 rounded-xl text-base shadow-[0_10px_30px_rgba(30,58,138,0.25)] hover shadow-none hover:-translate-y-1 transition-all duration-300">
                  Register Karein ➔
                </button>
                <p className="text-center text-sm text-gray-500 mt-6">
                  Pehle se account hai?{" "}
                  <Link to="/login" className="text-blue-600 font-extrabold hover:underline">Login Karein</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default RegistrationForm;