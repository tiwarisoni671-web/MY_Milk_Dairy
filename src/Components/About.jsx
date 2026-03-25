import React from 'react';
import { Link } from 'react-router-dom';
import { FaBullseye, FaEye, FaHistory, FaHeart, FaCheckCircle, FaAward, FaTruck, FaLeaf } from 'react-icons/fa';
import Footer from './Footer';

function About() {
  return (
    <div className="w-full min-h-screen bg-white flex flex-col">

      {/* ===== HERO SECTION ===== */}
      <div className="relative w-full h-[60vh] md:h-[100vh] overflow-hidden flex items-center justify-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover brightness-[0.7] contrast-[1.1]"
        >
          <source src="/Home.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90"></div>

        <div className="relative z-10 text-center text-white px-6">

          <h1 className="text-3xl md:text-5xl font-black mb-6 tracking-tight leading-tight uppercase italic">
            Shuddhata Ki <br /><span className="text-yellow-400">Pehchaan</span>
          </h1>
          <p className="text-base md:text-xl text-gray-200 max-w-2xl mx-auto font-medium leading-relaxed">
            Humara maqsad hai har ghar tak asli, bina milawat wala A2 doodh pahunchana, usi taazgi ke saath jo farm par milti hai.
          </p>
        </div>
      </div>

      {/* ===== MISSION & VISION SECTION ===== */}
      <div className="w-full max-w-7xl mx-auto px-6 -mt-20 md:-mt-32 relative z-20 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Our Mission */}
        <div className="bg-white p-10 md:p-14 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-500">
          <div className="w-20 h-20 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center text-4xl mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
            <FaBullseye />
          </div>
          <h3 className="text-2xl font-black text-blue-950 mb-4 italic uppercase">Hamara Mission</h3>
          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            Hamara mission hai ki hum India ke har parivaar ko chemicals, hormones aur pesticides se mukt, asli farm-fresh doodh provide karein. Hum environment aur jaanvaron ki sehat ka khayal rakhte hue sustainable dairy farming ko poori duniya me badhava dena chahte hain. Hamara har kadam prakriti aur pashu-dhan ki unnati ke liye samarpit hai, taaki aane wali peedhi ko ek swasth kal mil sake.
          </p>
        </div>

        {/* Our Vision */}
        <div className="bg-white p-10 md:p-14 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-500">
          <div className="w-20 h-20 rounded-3xl bg-yellow-50 text-yellow-600 flex items-center justify-center text-4xl mb-8 group-hover:bg-yellow-400 group-hover:text-blue-950 transition-all duration-500">
            <FaEye />
          </div>
          <h3 className="text-2xl font-black text-blue-950 mb-4 italic uppercase">Hamara Vision</h3>
          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            Hum duniya ki sabse trusted aur transparent dairy brand banna chahte hain. Hamara vision hai ek aisa swasth ecosystem banana jahan quality se kabhi samjhauta na ho aur har glass me 100% shuddhata ki guarantee ho. Hum chahte hain ki 'MY Milk' shuddhata ka synonymous ban jaye, jahan har customer ka bharosa hamari asli pehchaan ho aur hum rozana lakhon zindagi me taazgi bhar sakein.
          </p>
        </div>
      </div>

      {/* ===== OUR HISTORY (HAMARI KAHANI) SECTION ===== */}
      <div className="max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-400/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 bg-blue-950 p-12 rounded-[3rem] text-white">
            <div className="text-6xl text-yellow-400 mb-8"><FaHistory /></div>
            <h2 className="text-xl md:text-3xl font-black mb-8 leading-tight italic uppercase">Hamari Kahani <br />(Since 2012)</h2>
            <p className="text-blue-100 text-lg leading-relaxed mb-6">
              MY Milk Dairy ki shuruat ek chhote se farm aur sirf 5 gayon ke saath hui thi. Founders ne dekha ki market me milne wala doodh asliyat me pura shuddh nahi tha.
            </p>
            <p className="text-blue-200 text-base leading-relaxed">
              Pichle 12 saalon me, humne hazaro parivaaron ka bharosa jeeta hai. Aaj hamare paas modern infrastructure hai, par humara kaam karne ka tarika wahi purana aur asli hai — bina kisi milawat ke.
            </p>
          </div>
        </div>

        <div>
          <span className="text-blue-600 font-black uppercase tracking-widest text-xs mb-4 block">🏆 Legacy of Quality</span>
          <h2 className="text-xl md:text-3xl font-black text-blue-950 mb-8 leading-tight italic uppercase">Ek Chhoti Shuruat, <br />Ek Bada Lakshya</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-blue-600 text-xl flex-shrink-0"><FaCheckCircle /></div>
              <div>
                <h4 className="font-black text-blue-950 text-lg tracking-tight uppercase italic">No Synthetics Ever</h4>
                <p className="text-gray-600 mt-1">Hum milawat ke sakht khilaaf hain aur har batch ko personally test karte hain.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-blue-600 text-xl flex-shrink-0"><FaHeart /></div>
              <div>
                <h4 className="font-black text-blue-950 text-lg tracking-tight uppercase italic">Cow Happiness First</h4>
                <p className="text-gray-600 mt-1">Hamari gaaye khule pastures me charti hain aur bilkul healthy environment me rehti hain.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-blue-600 text-xl flex-shrink-0"><FaTruck /></div>
              <div>
                <h4 className="font-black text-blue-950 text-lg tracking-tight uppercase italic">Express Delivery</h4>
                <p className="text-gray-600 mt-1">Milking ke kuch hi ghanton ke andar doodh aapke table par hota hai.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== VALUES GRID ===== */}
      <div className="w-full bg-blue-950 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-black mb-16 italic uppercase tracking-tighter">Kyun Chunein <span className="text-yellow-400 italic">MY Milk Dairy?</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-4xl text-yellow-400 mb-6 flex justify-center"><FaAward /></div>
              <h4 className="text-xl font-black mb-3 italic uppercase">100% Pure A2</h4>
              <p className="text-blue-200 text-sm">Sirf Desi gayon ka shuddh A2 protein wala doodh.</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-4xl text-yellow-400 mb-6 flex justify-center"><FaLeaf /></div>
              <h4 className="text-xl font-black mb-3 italic uppercase">Chemical Free</h4>
              <p className="text-blue-200 text-sm">Koi steroids ya oxytocin nahi, bilkul natural.</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-4xl text-yellow-400 mb-6 flex justify-center"><FaTruck /></div>
              <h4 className="text-xl font-black mb-3 italic uppercase">Cold Chain</h4>
              <p className="text-blue-200 text-sm">Temperature controlled delivery tajgi banaye rakhne ke liye.</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-4xl text-yellow-400 mb-6 flex justify-center"><FaHeart /></div>
              <h4 className="text-xl font-black mb-3 italic uppercase">Community Support</h4>
              <p className="text-blue-200 text-sm">Hum local farmers ko badhava dete hain.</p>
            </div>
          </div>
        </div>
      </div>
      <section className="w-full bg-slate-50 py-12 md:py-16 border-t border-gray-200 shadow-inner">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 md:mb-8">Pramaanit Shuddhata (Our Quality Promise)</p>
          <div className="flex flex-row flex-wrap justify-center items-center gap-x-8 md:gap-x-16 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 cursor-default">
            <h3 className="text-xl md:text-3xl font-black font-serif text-slate-800 border-2 border-slate-800 px-4 py-1 rounded select-none">FSSAI</h3>
            <h3 className="text-lg md:text-2xl font-black text-green-700 border-dashed border-2 border-green-700 px-4 py-1 rounded-full select-none">100% ORGANIC</h3>
            <h3 className="text-base md:text-xl font-bold flex items-center gap-2 text-blue-600 select-none"><span className="text-2xl md:text-4xl">❄️</span> Cold Chain Delivery</h3>
            <h3 className="text-sm md:text-lg font-bold text-slate-800 border-[3px] border-slate-800 px-3 py-1 uppercase tracking-widest select-none">Cruelty Free</h3>
          </div>
        </div>
      </section>

      {/* ===== CALL TO ACTION ===== */}
      <div className="py-14 px-6 text-center bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-20"></div>
        <h2 className="text-2xl md:text-4xl font-black text-blue-950 mb-10 italic uppercase leading-tight tracking-tighter">
          Shuddhata Se Judne Ka <br /><span className="text-blue-600 italic underline decoration-yellow-400 underline-offset-8 decoration-4">Waqt Aa Gaya Hai</span>
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <Link to="/register" className="inline-flex items-center gap-4 px-8 py-3.5 bg-blue-950 hover:bg-blue-800 text-white text-base font-black rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.15)] transition-all duration-300 transform hover:-translate-y-2 uppercase tracking-tight italic">
            Naya Account Banayein <FaTruck />
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-4 px-8 py-3.5 bg-white border-2 border-blue-950 text-blue-950 hover:bg-gray-50 text-base font-black rounded-full transition-all duration-300 transform hover:-translate-y-2 uppercase tracking-tight italic">
            Humse Baat Karein
          </Link>
        </div>
        <p className="mt-8 text-gray-400 font-bold uppercase tracking-widest text-xs italic">Start your subscription today & get 10% off on first month.</p>
      </div>

      <Footer />
    </div>
  );
}

export default About;
