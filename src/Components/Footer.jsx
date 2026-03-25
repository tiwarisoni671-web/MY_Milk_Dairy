import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-blue-950 to-[#050b14] text-white pt-20 pb-8 px-6 md:px-12 border-t-[10px] border-yellow-400 relative overflow-hidden">
      {/* Soft background glow circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-12">

        {/* Brand Col */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left w-full">
          <Link to="/" className="flex items-center justify-center md:justify-start mb-6">
            <img src="/Logo.png.png" alt="MY Milk Dairy" className="h-40 w-50 object-contain" />
          </Link>
          <p className="text-gray-400 leading-relaxed text-sm mb-8 md:pr-4">
            Seedhe khet-kisaan aur hamari goshala se shuddh doodh aapke ghar ki table tak. Pehli prathmikta bas shuddhata. Milawat se azaadi.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 justify-center md:justify-start w-full">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#25D366] hover:border-[#25D366] hover:-translate-y-1 transition-all text-gray-300 hover:text-white shadow-lg">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#E1306C] hover:border-[#E1306C] hover:-translate-y-1 transition-all text-gray-300 hover:text-white shadow-lg">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0088cc] hover:border-[#0088cc] hover:-translate-y-1 transition-all text-gray-300 hover:text-white shadow-lg">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z" /></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FF0000] hover:border-[#FF0000] hover:-translate-y-1 transition-all text-gray-300 hover:text-white shadow-lg">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s-.002 3.254-.42 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.812.419-7.812.419s-6.252 0-7.812-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.254 2 12 2 12s.002-3.254.42-4.814a2.507 2.507 0 0 1 1.768-1.768C5.748 5 12 5 12 5s6.252 0 7.812.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" /></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-lg font-bold mb-8 text-white tracking-widest relative inline-block">
            Quick Links
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-12 h-1 bg-yellow-400 rounded-full"></span>
          </h3>
          <ul className="space-y-4 text-gray-400 text-sm font-medium">
            <li><Link to="/" className="hover:text-yellow-400 hover:translate-x-2 transition-transform inline-block">Home</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400 hover:translate-x-2 transition-transform inline-block">About Us</Link></li>
            <li><Link to="/gallery" className="hover:text-yellow-400 hover:translate-x-2 transition-transform inline-block">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 hover:translate-x-2 transition-transform inline-block">Contact</Link></li>
            <li><Link to="/register" className="hover:text-yellow-400 hover:translate-x-2 transition-transform inline-block">Register</Link></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-lg font-bold mb-8 text-white tracking-widest relative inline-block">
            Sampark (Contact)
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-12 h-1 bg-yellow-400 rounded-full"></span>
          </h3>
          <ul className="space-y-6 text-gray-400 text-sm">
            <li className="flex flex-col md:flex-row items-center md:items-start md:text-left gap-2 md:gap-4 group cursor-pointer">
              <div className="bg-white/10 p-3 rounded-full text-lg text-yellow-400 flex-shrink-0 shadow-inner group-hover:bg-yellow-400 group-hover:text-blue-900 group-hover:scale-110 transition-all duration-300">
                <FaPhoneAlt />
              </div>
              <div>
                <p className="font-bold text-gray-300 mb-1 group-hover:text-white transition-colors">Call Us:</p>
                <p className="text-gray-400 group-hover:text-yellow-400 transition-colors">+91 98765 43210</p>
              </div>
            </li>
            <li className="flex flex-col md:flex-row items-center md:items-start md:text-left gap-2 md:gap-4 group cursor-pointer">
              <div className="bg-white/10 p-3 rounded-full text-lg text-yellow-400 flex-shrink-0 shadow-inner group-hover:bg-yellow-400 group-hover:text-blue-900 group-hover:scale-110 transition-all duration-300">
                <FaEnvelope />
              </div>
              <div>
                <p className="font-bold text-gray-300 mb-1 group-hover:text-white transition-colors">Email:</p>
                <p className="text-gray-400 group-hover:text-yellow-400 transition-colors">hello@mymilkdairy.com</p>
              </div>
            </li>
            <li className="flex flex-col md:flex-row items-center md:items-start md:text-left gap-2 md:gap-4 group cursor-pointer">
              <div className="bg-white/10 p-3 rounded-full text-lg text-yellow-400 flex-shrink-0 shadow-inner group-hover:bg-yellow-400 group-hover:text-blue-900 group-hover:scale-110 transition-all duration-300">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="font-bold text-gray-300 mb-1 group-hover:text-white transition-colors">Farm Location:</p>
                <p className="text-gray-400 leading-relaxed group-hover:text-yellow-400 transition-colors">142 Sector-A, Dairy Farms, <br className="hidden md:block" />Green City, India 400010</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left w-full">
          <h3 className="text-lg font-bold mb-8 text-white tracking-widest relative inline-block">
            Updates Ke Liye
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-12 h-1 bg-yellow-400 rounded-full"></span>
          </h3>
          <p className="text-gray-400 text-sm mb-5 leading-relaxed">
            Naye offers aur fresh products ki jaankari ke liye apna email daalein.
          </p>
          <div className="flex w-full mb-6 shadow-md border border-white/10 rounded-lg overflow-hidden focus-within:border-yellow-400 transition-colors">
            <input type="email" placeholder="Aapka Email..." className="w-full bg-white/5 text-white px-4 py-3 outline-none text-sm placeholder-gray-500" />
            <button className="bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold px-5 py-3 transition-colors text-sm">JOIN</button>
          </div>
          <Link to="/register" className="w-full block text-center py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-[0_4px_15px_rgba(37,99,235,0.4)] transition-all duration-300 hover:-translate-y-1">
            Start Daily Delivery ➔
          </Link>
        </div>

      </div>

      {/* Bottom Banner */}
      <div className="max-w-7xl mx-auto mt-16 relative z-10 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-medium">
        <p>&copy; {new Date().getFullYear()} MY Milk Dairy. Khush Raho, Swasth Raho!</p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <span className="hover:text-yellow-400 cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-yellow-400 cursor-pointer transition-colors">Terms of Service</span>
          <span className="hover:text-yellow-400 cursor-pointer transition-colors">Refund Policy</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
