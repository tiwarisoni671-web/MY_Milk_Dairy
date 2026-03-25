import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaStar, FaQuoteLeft } from 'react-icons/fa';
import Footer from './Footer';

function Home() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    // Hide the blue cover after 2.5 seconds to ensure the YouTube player has started playing
    const timer = setTimeout(() => {
      setVideoLoaded(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full flex flex-col overflow-x-hidden">

      {/* 1. --- HERO SECTION --- */}
      <div className="w-full min-h-[calc(100vh-80px)] flex items-center relative overflow-hidden bg-blue-950 shrink-0">

        <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
          <iframe
            className="w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            src="https://www.youtube.com/embed/JRsydtWJH_o?autoplay=1&mute=1&loop=1&playlist=JRsydtWJH_o&controls=0&showinfo=0&rel=0&modestbranding=1"
            title="Milk Pouring Video Background"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        </div>

        <div className={`absolute inset-0 bg-blue-950 z-[5] transition-opacity duration-1000 ${videoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}></div>

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-900/60 to-black/30 z-[10]"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="max-w-xl text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide mb-5 leading-snug drop-shadow-2xl text-white">
              Shuddh. <span className="text-yellow-400">Taaza.</span> <br />
              <span className="italic text-white/90 font-serif font-semibold">Har Din.</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl mb-8 leading-relaxed font-medium text-gray-100 drop-shadow-lg max-w-lg">
              Chakhiye seedhe farm se aaya 100% shuddh aur taaza doodh ka asli swaad. Hamari local dairy se aapke parivar ke table tak, roz subah taazgi ki guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link
                to="/register"
                className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-lg rounded-sm hover:rounded-full shadow-[0_4px_15px_rgba(220,38,38,0.5)] transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                Abhi Order Karein
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-lg rounded-sm hover:rounded-full transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                Hamara Process
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. --- ABOUT US SNIPPET --- */}
      <section className="w-full bg-slate-50 relative py-20 px-6 md:px-12 overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute top-40 -right-20 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16 relative z-10">

          {/* Left Side: Premium Image with Badges */}
          <div className="w-full md:w-1/2 relative mt-10 md:mt-0">
            <div className="relative group mx-auto max-w-[480px]">
              {/* Image Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-teal-400 rounded-[3rem] blur-lg opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>

              {/* Main Video with Organic Shape (Local Home.mp4) */}
              <div className="relative rounded-[2rem] rounded-tl-[4rem] rounded-br-[4rem] shadow-2xl z-10 w-full h-[435px] border-4 border-white transition-transform duration-500 group-hover:scale-[1.02] overflow-hidden bg-slate-200">
                <video
                  className="absolute top-1/2 left-1/2 w-full h-full object-cover pointer-events-none"
                  src="/Home.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{ transform: 'translate(-50%, -50%) scale(1.2)' }}
                />
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 py-3 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-blue-50 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-xl shadow-inner">🥛</div>
                <div>
                  <h4 className="text-xl font-black text-blue-900 leading-none">100%</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Pure & Fresh</p>
                </div>
              </div>

              {/* Floating Quality Badge */}
              <div className="absolute -top-6 -right-6 bg-yellow-400 p-3 rounded-full shadow-lg z-20 w-20 h-20 flex flex-col items-center justify-center text-center border-4 border-white transform rotate-12 hover:rotate-0 hover:scale-110 transition-all duration-300">
                <span className="text-white font-black text-lg leading-none">Farm</span>
                <span className="text-blue-950 font-bold text-xs">Direct</span>
              </div>
            </div>
          </div>

          {/* Right Side: Enhanced Typography Content */}
          <div className="w-full md:w-1/2">
            <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 font-bold rounded-full mb-1 border border-blue-200 text-xs tracking-widest uppercase shadow-sm">
              ✨ Hamari Kahaani (Our Story)
            </div>

            <h2 className="text-2xl md:text-4xl font-extrabold text-blue-950 mb-3 leading-tight">
              Maa Ke Haath Jaisa <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 mt-1 block">Shuddh Doodh</span>
            </h2>
            <p className="text-lg text-gray-400 font-serif italic mb-2 border-b border-gray-200 pb-2 inline-block pr-12">Pure Like Mother's Love...</p>

            <p className="text-gray-700 text-base leading-relaxed mb-6 font-medium">
              MY Milk Dairy ki shuruwat ek chhoti si gaushala se hui thi jahan humne dekha ki gaon ka asali <span className="text-blue-800 font-bold bg-blue-50 px-2 py-1 rounded">100% pure doodh</span> shehron tak nahi pahunch paata. Har subah packing wale doodh me artificial processing dekh kar humne thani ki ab seedha kisanon ke farms se doodh aapke ghar layenge.
            </p>

            {/* Checked Features List */}
            <ul className="space-y-3 mb-8 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
              <li className="flex items-start">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span className="text-gray-700 text-base font-medium">Gayon ko sirf <strong className="text-blue-900">Hari Ghaas</strong> aur Organic chara milta hai.</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span className="text-gray-700 text-base font-medium">Koi bhi <strong className="text-blue-900">Artificial Injections</strong> ya hormones nahi.</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span className="text-gray-700 text-base font-medium">Wahi asali desi <strong className="text-blue-900">Gaon Wala Swaad</strong>!</span>
              </li>
            </ul>

            <Link to="/about" className="group relative inline-flex items-center justify-center px-6 py-3 font-bold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-700 hover:shadow-[0_8px_25px_rgba(37,99,235,0.4)] hover:-translate-y-1 text-sm">
              Humari Poori Kahaani Padhein
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. --- WHY CHOOSE US (EXPANDED DATA SECTION) --- */}
      <section className="w-full bg-blue-50 py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-blue-950 mb-4">Hamari Khasiyat <span className="text-xl text-blue-700 ml-2">(Why Choose Us)</span></h2>
          <p className="text-gray-600 text-base mb-16 max-w-2xl mx-auto">Hum sirf doodh nahi, sehat, vishwas aur shuddhata bechte hain. Yahi hai hamari asli pehchan.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-blue-500 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl mb-4 hover:scale-110 transition-transform">🐄</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Farm Fresh Quality</h3>
              <p className="text-sm text-gray-600">Doodh sidha hamari desi gayon aur bhaison se aata hai. 100% Asli aur poori tarah milawat mukt!</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-green-500 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl mb-4 hover:scale-110 transition-transform">🌿</div>
              <h3 className="text-xl font-bold text-green-700 mb-2">Chemical Free</h3>
              <p className="text-sm text-gray-600">Cows par kisi artificial hormone ka paryog nahi hota, na hi paani milaya jata hai. Natural aur saaf!</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-orange-500 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl mb-4 hover:scale-110 transition-transform">🚚</div>
              <h3 className="text-xl font-bold text-orange-600 mb-2">Daily Doorstep Delivery</h3>
              <p className="text-sm text-gray-600">Aapke uthne se pehle subah-subah taazgi se bhara thanda doodh aapke darwaze par hazir.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-purple-500 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl mb-4 hover:scale-110 transition-transform">🍾</div>
              <h3 className="text-xl font-bold text-purple-700 mb-2">Glass Bottle Packing</h3>
              <p className="text-sm text-gray-600">Hamara doodh plastic packets me nahi, balki eco-friendly sterile glass bottles me diya jata hai taaki taste intact rahe.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-red-500 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl mb-4 hover:scale-110 transition-transform">🙅‍♂️</div>
              <h3 className="text-xl font-bold text-red-700 mb-2">No Middlemen</h3>
              <p className="text-sm text-gray-600">Kisaan/Farm se lekar customer tak poora process humara hai. Koi bicholiya (middleman agent) nahi hai isme.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-yellow-500 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl mb-4 hover:scale-110 transition-transform">🧪</div>
              <h3 className="text-xl font-bold text-yellow-600 mb-2">Strict Lab Testing</h3>
              <p className="text-sm text-gray-600">Har roz packing se pehle doodh ko quality scale par FSSAI approved parameters ke hisaab se test kiya jata hai.</p>
            </div>
          </div>
        </div>
      </section>
      {/* 9. --- SUBSCRIPTION CTA (BACHAT PLAN) --- */}
      <section className="w-full relative py-16 md:py-24 overflow-hidden bg-blue-900 border-t-8 border-yellow-400">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 to-blue-800 z-0"></div>

        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-20 pointer-events-none z-0">
          <div className="w-[800px] h-[800px] border-[100px] border-white rounded-full absolute -top-[400px] -right-[200px]"></div>
          <div className="w-[600px] h-[600px] border-[60px] border-yellow-400 rounded-full absolute -bottom-[300px] -right-[100px]"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="w-full md:w-3/5 text-left md:text-left text-center">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-4 leading-tight">
              Hamara <span className="text-yellow-400">Monthly Plan</span> Lijiye Aur Bachat Kariye
            </h2>
            <p className="text-blue-100 text-base md:text-lg mb-8 max-w-lg leading-relaxed mx-auto md:mx-0">
              Rozana delivery ka aadesh ek hi baar dijiye. Pause, resume, ya cancel kabhi bhi apne mobile se karein. Monthly subscription par paiye khass chhoot (Discount).
            </p>
            <div className="flex flex-col md:flex-row flex-wrap items-center gap-4 justify-center md:justify-start">
              <Link to="/register" className="bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold px-8 py-4 rounded-full shadow-[0_4px_25px_rgba(250,204,21,0.4)] hover:-translate-y-1 transition-all duration-300 w-full md:w-auto text-center">
                Subscribe Now
              </Link>
              <div className="flex items-center justify-center gap-2 text-white font-medium whitespace-nowrap bg-white/10 px-6 py-4 rounded-full border border-white/20 w-full md:w-auto">
                <span className="text-green-400 font-bold text-xl leading-none">✓</span>
                No Delivery Charge
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/5 flex justify-center md:justify-end mt-8 md:mt-0">
            <div className="w-56 h-56 md:w-80 md:h-80 bg-gradient-to-tr from-white to-blue-50 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-8 border-white/20 p-2 relative overflow-hidden group">
              <img src="/images/fresh_milk_bottle.png" alt="Fresh Milk Delivery" className="w-full h-full object-cover rounded-full transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-[10%] right-[10%] bg-yellow-400 text-blue-950 font-black text-xs md:text-sm px-2 py-1 md:px-3 md:py-1 rounded-full shadow-lg transform rotate-12">
                Save 15%
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. --- OUR PRODUCTS SECTION --- */}
      <section className="w-full bg-slate-50 py-16 px-6 md:px-12 relative overflow-hidden">
        {/* Soft Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10 mb-12">
          <span className="text-blue-600 font-extrabold tracking-widest uppercase text-sm mb-3 block">100% Natural</span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-blue-950 mb-4 tracking-tight">Hamare Premium Utpaad</h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto font-medium">Rozana zaroorat ke liye shuddh, taaza organic products aapke parivaar keliye.</p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative z-10">
          {[
            { id: 'cow', title: 'Gau Mata Doodh', sub: 'A2 Cow Milk', img: '/images/premium_cow_milk.png', desc: 'A2 protein se bharpoor, bachon ke liye healthy aur easily digestible.', badge: 'Best Seller' },
            { id: 'buffalo', title: 'Bhains Doodh', sub: 'Rich Buffalo Milk', img: '/images/premium_buffalo_milk.png', desc: 'Moti malaai aur extra rich taste, chai aur mithai banane ke liye best.', badge: 'High Fat' },
            { id: 'ghee', title: 'Shuddh Desi Ghee', sub: 'Traditional Bilona', img: '/images/premium_shuddh_ghee.png', desc: 'Paramparik bilona tarike se bana danedar aur khushbudar asli ghee.', badge: '100% Pure' },
            { id: 'paneer', title: 'Taaza Paneer & Dahi', sub: 'Farm Fresh Produce', img: '/images/premium_paneer_dahi.png', desc: 'Roz subah taaze doodh se bani mulayam paneer aur gaadhi taaza dahi.', badge: 'Daily Made' }
          ].map((prod, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-500 group flex flex-col cursor-pointer border border-gray-100">

              {/* Massive Image Header */}
              <div className="w-full h-48 md:h-52 relative overflow-hidden">
                <img src={prod.img} alt={prod.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-blue-950 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                  {prod.badge}
                </div>
                {/* Gradient overlay to smoothly blend with wording */}
                <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent opacity-90"></div>
              </div>

              {/* Text Body */}
              <div className="flex-1 p-5 flex flex-col relative z-10">
                <h3 className="text-lg md:text-xl font-black text-blue-950 mb-1 pt-2">{prod.title}</h3>
                <p className="text-yellow-600 text-xs font-black uppercase tracking-widest mb-4">{prod.sub}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1 font-medium">{prod.desc}</p>

                {/* Elegant Button */}
                <Link to="/register" className="w-full py-4 bg-slate-50 border border-gray-200 text-blue-800 font-bold rounded-2xl flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300 shadow-sm text-sm tracking-wide">
                  <span>Add to Subscription</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>


      {/* 5. --- HOW IT WORKS (DELIVERY PROCESS) --- */}
      <section className="w-full bg-gradient-to-b from-[#0a1128] to-[#1e3a8a] py-20 px-6 md:px-12 text-white relative overflow-hidden">

        {/* Soft Background Accents */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="text-yellow-400 font-extrabold tracking-widest uppercase text-xs md:text-sm mb-3 block opacity-80">Simple & Transparent</span>
          <h2 className="text-2xl md:text-4xl font-black text-white mb-16 tracking-tight leading-tight">
            Farm Se Ghar Tak Ka Safar <br className="hidden md:block" />
            <span className="text-lg md:text-xl text-blue-300 font-light mt-2 block">(How It Works)</span>
          </h2>

          <div className="relative max-w-5xl mx-auto">
            {/* The Connecting Line (Vertical on Mobile, Horizontal on Desktop) */}
            <div className="absolute left-[38px] top-10 bottom-10 md:left-[10%] md:right-[10%] md:top-[46px] md:bottom-auto w-1 md:w-auto md:h-1 bg-blue-800/60 rounded-full z-0">
              <div className="w-full md:w-1/2 h-1/2 md:h-full bg-gradient-to-b md:bg-gradient-to-r from-yellow-400 to-teal-400 animate-pulse rounded-full"></div>
            </div>

            <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4 relative z-10">
              {[
                { id: 1, title: 'Milking (Farm)', icon: '🐄', desc: 'Hygiene protocols ke sath healthy gayon se fresh doodh nikala jata hai.' },
                { id: 2, title: 'Strict Lab Testing', icon: '🧪', desc: 'Har batch ki purity aur natural quality manually aur machines se check hoti hai.' },
                { id: 3, title: 'Sterile Bottling', icon: '🍾', desc: 'Doodh ko bina kisi chemical ke 4°C par sterile glass bottles me pack kiya jata hai.' },
                { id: 4, title: 'Doorstep Delivery', icon: '🚚', desc: 'Aapke uthne se pehle subah-subah doodh aapke darwaze par pahuncha diya jata hai.' }
              ].map((step, index) => (
                <div key={index} className="flex flex-row md:flex-col items-center md:items-center text-left md:text-center group w-full md:w-1/4">

                  {/* Circle Number/Icon Indicator */}
                  <div className="relative flex-shrink-0 w-20 h-20 md:w-24 md:h-24 md:mb-6 rounded-full bg-[#0a1128] border-[4px] border-blue-800 flex items-center justify-center shadow-2xl group-hover:border-yellow-400 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300 z-10 overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 bg-blue-600/20 group-hover:bg-yellow-400/20 transition-colors"></div>
                    <span className="opacity-100 group-hover:opacity-0 transition-opacity duration-300 absolute inset-0 flex items-center justify-center font-black text-3xl md:text-4xl text-blue-200">{step.id}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-0 flex items-center justify-center text-4xl md:text-5xl">{step.icon}</span>
                  </div>

                  {/* Text Content */}
                  <div className="ml-6 md:ml-0 flex-1">
                    <div className="inline-block px-2 py-0.5 md:py-1 bg-white/5 border border-white/10 rounded-full text-yellow-400 text-[9px] md:text-[10px] font-bold tracking-widest mb-2 uppercase shadow-sm">STEP 0{step.id}</div>
                    <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2 text-white group-hover:text-yellow-400 transition-colors">{step.title}</h3>
                    <p className="text-blue-200 text-sm md:text-base leading-relaxed md:max-w-[220px] mx-auto font-medium">{step.desc}</p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 7. --- HEALTH BENEFITS SECTION --- */}
      <section className="w-full bg-white py-20 px-6 md:px-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl pointer-events-none -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-50 rounded-full blur-3xl pointer-events-none -z-10 -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-yellow-300 rounded-[2rem] md:rounded-[3rem] blur-lg opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white h-[400px] md:h-[500px]">
              <img src="/images/family_drinking_milk.png" alt="Healthy Milk Drinking" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="absolute -bottom-6 -right-6 md:bottom-10 md:-right-10 bg-white p-4 py-3 rounded-2xl shadow-xl z-20 flex flex-col items-center border border-blue-50 transform rotate-[10deg] hover:rotate-0 transition-transform duration-300">
              <span className="text-yellow-500 text-3xl mb-1">💪</span>
              <span className="text-blue-950 font-black text-lg leading-tight mt-1">Immunity</span>
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest leading-none mt-1">Booster</span>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative z-10">
            <span className="text-yellow-500 font-extrabold tracking-widest uppercase text-xs md:text-sm mb-3 block">Sehat Ka Khazana</span>
            <h2 className="text-2xl md:text-3xl font-black text-blue-950 mb-6 tracking-tight leading-tight">
              A2 Milk Ke Anokhe <br className="hidden md:block" />
              <span className="text-blue-600 font-medium mt-1 block">Fayde (Health Benefits)</span>
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 font-medium">
              Hamara desi cow milk (A2) sirf swadisht hi nahi, balki sehat ke liye ek vardan hai. Isme majood natural vitamins aapke aur aapke bachon ke liye zaroori hain.
            </p>

            <ul className="space-y-4 md:space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0 md:mt-[4px]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <div>
                  <h4 className="text-base font-bold text-blue-950 mb-1">Energy & Immunity</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Rozaana sevan se bimariyon se ladne ki taqat milti hai aur din bhar energy bani rehti hai.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0 md:mt-[4px]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                </div>
                <div>
                  <h4 className="text-base font-bold text-blue-950 mb-1">Easy to Digest</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">A2 milk me natural protein hota hai jo pet ke liye bohot halka aur aasan (lightweight) hota hai.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0 md:mt-[4px]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>
                <div>
                  <h4 className="text-base font-bold text-blue-950 mb-1">Strong Bones & Teeth</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Calcium aur Vitamin D ka natural source jo haddiyon aur daaton ko kafi mazbooti deta hai.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>



      {/* 8. --- FARM GALLERY SECTION --- */}
      <section className="w-full bg-slate-100 py-14 px-6 md:px-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center mb-10">
          <span className="text-blue-600 font-extrabold tracking-widest uppercase text-xs md:text-sm mb-3 block">Hamara Parivaar</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4 tracking-tight">Farm Ki Jhalkiyan</h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium">Bina chupe, pure transparency ke sath dekhiye hamara farm environment.</p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden shadow-md group relative h-[250px] md:h-[420px]">
            <img src="/images/healthy_indian_cow.png" alt="Healthy Cows" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-bold text-lg md:text-xl">Khuli hawa me ghumti desi gaayein</span>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md group relative h-[120px] md:h-[200px]">
            <img src="/images/milk_pouring.png" alt="Pure Milk Pouring" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md group relative h-[120px] md:h-[200px]">
            <img src="/images/cow_eating_fodder.png" alt="Fresh Green Fodder" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md group relative h-[120px] md:h-[200px]">
            <img src="/images/dairy_farmer.png" alt="Indian Dairy Farmer" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md group relative h-[120px] md:h-[200px]">
            <img src="/images/fresh_milk_bottle.png" alt="Milk Glass Bottle" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
          </div>
        </div>
      </section>



      {/* 6. --- COMMENTS & REVIEWS SECTION --- */}


      {/* 10. --- CERTIFICATIONS (TRUST BAR) --- */}

      <section className="w-full bg-slate-50 pt-8 pb-4 overflow-hidden relative border-t border-gray-100">
        <style>
          {`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 40s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}
        </style>

        <div className="max-w-7xl mx-auto mb-6 text-center relative z-10 px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-3 tracking-tight">
            Grahakon Ke Vichaar
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium">Asli parivaar, asli swaad, aur unka bharosa.</p>
        </div>

        {/* AUTO SLIDER CONTAINER */}
        <div className="w-full relative py-4 overflow-hidden flex">
          {/* Fading Edges for smooth scroll appearance */}
          <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>

          <div className="flex w-max animate-marquee gap-4 px-4">
            {Array(2).fill([
              { name: "Rahul Sharma", role: "Daily Subscriber", img: "https://randomuser.me/api/portraits/men/32.jpg", comment: "Pechle 2 saal se sirf MY Milk Dairy ka doodh pee rahe. Bohot shuddh test hota hai, market jaisa nahi." },
              { name: "Neha Verma", role: "Premium Member", img: "https://randomuser.me/api/portraits/women/44.jpg", comment: "Bacho ko yeh doodh bahut pasand aata hai, aur inki malaai ekdum moti hoti hai. Highly recommended!" },
              { name: "Sunil K.", role: "Daily Subscriber", img: "https://randomuser.me/api/portraits/men/45.jpg", comment: "Service kamaal ki hai. Doorstep delivery kabhi miss nahi hoti, har subah fixed time par milk milta hai." },
              { name: "Pooja D.", role: "Regular Customer", img: "https://randomuser.me/api/portraits/women/68.jpg", comment: "Packet wala doodh peena puri tarah band kar diya hai, best genuine original milk provider in city." },
              { name: "Manoj Singh", role: "Daily Subscriber", img: "https://randomuser.me/api/portraits/men/67.jpg", comment: "Ek natural desi taste aata hai, meri chai bohot swadisht banti hai aur dahi bahot gaadhi jamti hai." },
              { name: "Anil Chauhan", role: "Premium Member", img: "https://randomuser.me/api/portraits/men/22.jpg", comment: "Quality ke liye purely 5 Stars! Aise hi best quality aur unadulterated products hamesha late rehna." },
              { name: "Rekha Gupta", role: "Regular Customer", img: "https://randomuser.me/api/portraits/women/24.jpg", comment: "Ghar me mithai, paneer aur dahi banane ke liye hum inhi ka fresh desi cow milk hi use karte hai!" },
              { name: "Vikas Yadav", role: "Daily Subscriber", img: "https://randomuser.me/api/portraits/men/11.jpg", comment: "Hamesha fresh aur bilkul thanda milk proper hygienic glass bottle me deliver hota hai, love the packaging." }
            ]).flat().map((review, i) => (
              <div key={i} className="w-[300px] md:w-[260px] lg:w-[270px] bg-white border border-gray-100 p-5 rounded-2xl flex-shrink-0 text-left hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 cursor-pointer group relative">

                <FaQuoteLeft className="text-gray-100 text-4xl absolute top-5 right-5 group-hover:text-yellow-100 transition-colors duration-500 z-0" />

                {/* Star Rating */}
                <div className="flex gap-1 text-yellow-400 text-xs mb-3 relative z-10">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>

                {/* Review Text */}
                <p className="text-gray-700 font-medium text-sm leading-relaxed mb-6 min-h-[90px] relative z-10 pr-2">
                  "{review.comment}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 mt-auto relative z-10">
                  <div className="relative flex-shrink-0">
                    <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover shadow-sm ring-2 ring-blue-50 group-hover:ring-blue-200 transition-all duration-300" />
                    <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                      <span className="text-white text-[8px] font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-blue-950 text-base leading-tight group-hover:text-blue-600 transition-colors">{review.name}</h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

    </div>
  );
}

export default Home;
