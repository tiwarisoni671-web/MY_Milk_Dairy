import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import Footer from './Footer';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Data:", formData);
    alert("Message Sent Successfully! We'll get back to you soon. ✅");
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      
      {/* ===== HERO SECTION ===== */}
      <div className="relative w-full h-[60vh] md:h-[100vh] overflow-hidden flex items-center justify-center">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.7]"
        >
          <source src="/Home.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        
        <div className="relative z-10 text-center text-white px-6">
          <span className="inline-block text-yellow-500 font-extrabold tracking-[0.3em] uppercase text-xs mb-4 px-4 py-1.5 border border-yellow-400/30 rounded-full bg-yellow-400/5 backdrop-blur-sm">
            📞 Get in Touch
          </span>
          <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
            Hamse <span className="text-yellow-400">Sampark</span> Karein
          </h1>
          <p className="text-base md:text-xl text-gray-200 max-w-2xl mx-auto font-medium">
            Koi sawaal hai ya humare farm visiting ka plan hai? Hum hamesha aapki madat ke liye taiyar hain.
          </p>
        </div>
      </div>

      {/* ===== CONTACT INFO CARDS ===== */}
      <div className="w-full max-w-7xl mx-auto px-6 -mt-20 md:-mt-32 relative z-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Call Card */}
        <a href="tel:+919876543210" className="bg-white p-8 rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <FaPhoneAlt />
          </div>
          <h3 className="text-xl font-black text-blue-950 mb-2">Call Karein</h3>
          <p className="text-gray-500 text-sm mb-4">Click karke direct call karein</p>
          <p className="text-blue-600 font-black text-lg">+91 98765 43210</p>
        </a>

        {/* WhatsApp Card */}
        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-white p-8 rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
          <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center text-3xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
            <FaWhatsapp />
          </div>
          <h3 className="text-xl font-black text-blue-950 mb-2">WhatsApp Karein</h3>
          <p className="text-gray-500 text-sm mb-4">Chat par humse baat karein</p>
          <p className="text-green-600 font-black text-lg">Chat Now ➔</p>
        </a>

        {/* Email Card */}
        <a href="mailto:hello@mymilkdairy.com" className="bg-white p-8 rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
          <div className="w-16 h-16 rounded-2xl bg-yellow-50 text-yellow-600 flex items-center justify-center text-2xl mb-6 group-hover:bg-yellow-400 group-hover:text-blue-950 transition-colors">
            <FaEnvelope />
          </div>
          <h3 className="text-xl font-black text-blue-950 mb-2">Email Likhein</h3>
          <p className="text-gray-500 text-sm mb-4">Sawaalon ke liye humein email karein</p>
          <p className="text-blue-600 font-black text-lg">Email Us ➔</p>
        </a>
      </div>

      {/* ===== CONTACT FORM SECTION ===== */}
      <div className="w-full max-w-5xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Text */}
        <div>
          <span className="text-blue-600 font-black uppercase tracking-widest text-xs mb-4 block">📩 Message Bhein</span>
          <h2 className="text-4xl md:text-5xl font-black text-blue-950 mb-6 leading-tight">
            Koi Sawaal? <br />Puchein!
          </h2>
          <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
            Hum apne grahakon se baat karna pasand karte hain. Chahe aapko subscription lene me dikat ho rahi ho ya feedback dena ho, bas form bharein!
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-gray-700 font-bold">
              <span className="text-blue-600 bg-blue-50 p-2 rounded-lg"><FaClock /></span>
              <span>Response Time: 2-4 Hours</span>
            </div>

            <div className="pt-8 border-t border-gray-100">
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 block">Follow Us</span>
              <div className="flex gap-4">
                {[
                  { icon: <FaFacebook />, color: 'text-blue-600', hover: 'hover:bg-blue-600' },
                  { icon: <FaInstagram />, color: 'text-pink-600', hover: 'hover:bg-pink-600' },
                  { icon: <FaTwitter />, color: 'text-blue-400', hover: 'hover:bg-blue-400' },
                  { icon: <FaYoutube />, color: 'text-red-600', hover: 'hover:bg-red-600' }
                ].map((social, i) => (
                  <a key={i} href="#" className={`w-12 h-12 rounded-xl bg-white border-2 border-gray-100 flex items-center justify-center text-xl ${social.color} transition-all duration-300 hover:text-white ${social.hover} hover:border-transparent hover:-translate-y-1 shadow-sm`}>
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block">Pura Naam</label>
              <input 
                type="text" 
                name="name" 
                required
                placeholder="Name" 
                value={formData.name} 
                onChange={handleChange} 
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" 
              />
            </div>
            <div>
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block">Email Address</label>
              <input 
                type="email" 
                name="email" 
                required
                placeholder="example@mail.com" 
                value={formData.email} 
                onChange={handleChange} 
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" 
              />
            </div>
            <div>
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block">Subject</label>
              <input 
                type="text" 
                name="subject" 
                placeholder="Kis baare me?" 
                value={formData.subject} 
                onChange={handleChange} 
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none" 
              />
            </div>
            <div>
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block">Aapka Message</label>
              <textarea 
                name="message" 
                rows={4} 
                required
                placeholder="Apni baat likhein..." 
                value={formData.message} 
                onChange={handleChange} 
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none resize-none" 
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-blue-950 hover:bg-blue-800 text-white font-black py-4 rounded-xl text-base shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
            >
              Message Bhein <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Contact;
