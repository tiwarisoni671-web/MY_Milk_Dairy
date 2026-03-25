import React from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const FloatingContact = () => {
  return (
    <div className="fixed bottom-4 left-4 flex flex-col gap-4 z-50">
      {/* Call Button */}
      <a 
        href="tel:+919876543210" 
        className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.4)] flex items-center justify-center text-2xl hover:bg-blue-700 hover:scale-110 transition-all duration-300 animate-pulse"
      >
        <FaPhoneAlt />
      </a>
      
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-16 h-16 bg-green-500 text-white rounded-full shadow-[0_10px_30px_rgba(34,197,94,0.4)] flex items-center justify-center text-3xl hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-pulse"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default FloatingContact;
