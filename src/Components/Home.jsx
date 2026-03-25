import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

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

              {/* Main Video with Organic Shape (YouTube Cow Grazing) */}
              <div className="relative rounded-[2rem] rounded-tl-[4rem] rounded-br-[4rem] shadow-2xl z-10 w-full h-[450px] border-4 border-white transition-transform duration-500 group-hover:scale-[1.02] overflow-hidden bg-slate-200">
                <iframe
                  className="absolute top-1/2 left-1/2 w-[250%] h-[250%] sm:w-[200%] sm:h-[200%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  src="https://www.youtube.com/embed/wZDhmKurusQ?autoplay=1&mute=1&loop=1&playlist=wZDhmKurusQ&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
                  title="Cows Eating Grass"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>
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

            <h2 className="text-3xl md:text-4xl lg:text-4xl font-extrabold text-blue-950 mb-3 leading-tight">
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

      {/* 4. --- OUR PRODUCTS SECTION --- */}
      <section className="w-full bg-slate-50 py-12 px-6 md:px-12 relative overflow-hidden">
        {/* Soft Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="text-blue-600 font-extrabold tracking-widest uppercase text-sm mb-3 block">100% Natural</span>
          <h2 className="text-3xl font-extrabold text-blue-950 mb-4"> Hamare Premium Utpaad </h2>
          <p className="text-gray-500 text-base md:text-lg mb-16 max-w-2xl mx-auto font-medium">Rozana zaroorat ke liye shuddh, taaza organic products aapke parivaar keliye.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { id: 'cow', title: 'Gau Mata Doodh', sub: 'Cow Milk', img: 'https://images.pexels.com/photos/422202/pexels-photo-422202.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'A2 protein se bharpoor, bachon ke liye healthy aur easily digestible.', shadow: 'hover:shadow-blue-200' },
              { id: 'buffalo', title: 'Bhains Doodh', sub: 'Buffalo Milk', img: 'https://images.pexels.com/photos/8051987/pexels-photo-8051987.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Moti malaai aur extra rich taste, chai aur mithai banane ke liye best.', shadow: 'hover:shadow-slate-200' },
              { id: 'ghee', title: 'Shuddh Desi Ghee', sub: 'Bilona Ghee', img: 'https://images.pexels.com/photos/691166/pexels-photo-691166.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Paramparik bilona tarike se bana danedar aur khushbudar asli ghee.', shadow: 'hover:shadow-yellow-200' },
              { id: 'paneer', title: 'Taaza Paneer & Dahi', sub: 'Fresh Produce', img: 'https://images.pexels.com/photos/418770/pexels-photo-418770.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Roz subah taaze doodh se bani mulayam paneer aur gaadhi taaza dahi.', shadow: 'hover:shadow-teal-200' }
            ].map((prod, i) => (
              <div key={i} className={`bg-white rounded-[2rem] p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] ${prod.shadow} hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden flex flex-col items-center text-center cursor-pointer`}>
                
                {/* Decorative glow inside card expanding on hover */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gray-50 rounded-full group-hover:scale-[2.5] transition-transform duration-700 ease-out z-0"></div>
                
                {/* Real Image Container (Circular scaling on hover) */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gray-100 shadow-md mb-6 relative z-10 overflow-hidden transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 border-4 border-white">
                  <img src={prod.img} alt={prod.title} className="w-full h-full object-cover" />
                </div>

                <div className="relative z-10 flex-grow">
                  <h3 className="text-xl font-black text-blue-950 mb-1">{prod.title}</h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 border-b border-gray-100 pb-3">{prod.sub}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">{prod.desc}</p>
                </div>

                {/* Order Button appearing cleanly styled inside */}
                <div className="mt-auto relative z-10 w-full">
                  <Link to="/register" className="block w-full py-3 px-4 bg-gray-50 group-hover:bg-blue-600 text-blue-800 group-hover:text-white font-bold rounded-xl transition-colors duration-300 border border-gray-100 group-hover:border-blue-600 text-sm tracking-wide shadow-sm group-hover:shadow-md">
                    Order Now ➔
                  </Link>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. --- HOW IT WORKS (DELIVERY PROCESS) --- */}
      <section className="w-full bg-blue-900 py-24 px-6 md:px-12 text-white relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 opacity-20 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-extrabold text-yellow-400 mb-16 tracking-tight">Farm Se Ghar Tak Ka Safar <span className="text-2xl text-blue-200 ml-2 font-light">(How It Works)</span></h2>

          <div className="flex flex-col md:flex-row justify-center items-start gap-12 md:gap-4">
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-24 h-24 rounded-full bg-blue-800 flex items-center justify-center text-4xl font-extrabold shadow-2xl border-4 border-blue-400 mb-6 group-hover:bg-yellow-400 group-hover:text-blue-900 transition-colors duration-300">1</div>
              <h3 className="text-2xl font-bold mb-3 text-white">Milking</h3>
              <p className="text-blue-200 text-base max-w-[200px] text-center font-medium">Subah-subah hygiene protocols follow karke doodh nikala jata hai.</p>
            </div>

            <div className="hidden md:flex w-24 h-1 bg-blue-700 rounded-full mt-12 overflow-hidden">
              <div className="h-full bg-yellow-400 w-1/2 animate-pulse"></div>
            </div>

            <div className="flex-1 flex flex-col items-center group">
              <div className="w-24 h-24 rounded-full bg-blue-800 flex items-center justify-center text-4xl font-extrabold shadow-2xl border-4 border-blue-400 mb-6 group-hover:bg-yellow-400 group-hover:text-blue-900 transition-colors duration-300">2</div>
              <h3 className="text-2xl font-bold mb-3 text-white">Lab Testing</h3>
              <p className="text-blue-200 text-base max-w-[200px] text-center font-medium">Lab me turant purity testing aur checks hote hain.</p>
            </div>

            <div className="hidden md:flex w-24 h-1 bg-blue-700 rounded-full mt-12 overflow-hidden">
              <div className="h-full bg-yellow-400 w-1/2 animate-pulse"></div>
            </div>

            <div className="flex-1 flex flex-col items-center group">
              <div className="w-24 h-24 rounded-full bg-blue-800 flex items-center justify-center text-4xl font-extrabold shadow-2xl border-4 border-blue-400 mb-6 group-hover:bg-yellow-400 group-hover:text-blue-900 transition-colors duration-300">3</div>
              <h3 className="text-2xl font-bold mb-3 text-white">Bottling</h3>
              <p className="text-blue-200 text-base max-w-[200px] text-center font-medium">4°C par sterile glass bottles mein pack kiya jata hai.</p>
            </div>

            <div className="hidden md:flex w-24 h-1 bg-blue-700 rounded-full mt-12 overflow-hidden">
              <div className="h-full bg-yellow-400 w-1/2 animate-pulse"></div>
            </div>

            <div className="flex-1 flex flex-col items-center group">
              <div className="w-24 h-24 rounded-full bg-blue-800 flex items-center justify-center text-4xl font-extrabold shadow-2xl border-4 border-blue-400 mb-6 group-hover:bg-yellow-400 group-hover:text-blue-900 transition-colors duration-300">4</div>
              <h3 className="text-2xl font-bold mb-3 text-white">Delivery</h3>
              <p className="text-blue-200 text-base max-w-[200px] text-center font-medium">Early morning aapke door-step par order deliver ho jata hai.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. --- COMMENTS & REVIEWS SECTION --- */}
      <section className="w-full bg-white py-24 px-6 md:px-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-16">Grahakon Ke Vichaar <span className="text-2xl text-blue-700 ml-2">(Customer Comments)</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Rahul Sharma", comment: "Pechle 2 saal se sirf MY Milk Dairy ka doodh pee rahe. Bhot shuddh test." },
              { name: "Neha Verma", comment: "Bacho ko yeh doodh bahut pasand aata hai, aur inki malaai ekdum moti hoti hai." },
              { name: "Sunil K.", comment: "Service kamaal ki hai. Kabhi subah delivery miss nahi hui inki!" },
              { name: "Pooja D.", comment: "Packet wala doodh peena totally band kar diya, best genuine milk provider here." },
              { name: "Manoj Singh", comment: "Ek natural desi taste aata hai, chai bohot swadisht banti hai is doodh se." },
              { name: "Anil Chauhan", comment: "Quality ke liye 5 Star! Aisehi best products aur acha doodh hamesha late rehna." },
              { name: "Rekha Gupta", comment: "Paneer aur dahi banane ke liye hum inhi ka milk use karte hai, perfect textrue!" },
              { name: "Vikas Yadav", comment: "Hamesha fresh aur thanda milk glass bottle me deliver hota hai. Very eco-friendly kyaa baat!" }
            ].map((review, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-8 rounded-2xl text-left shadow-sm hover:shadow-lg transition-all hover:bg-blue-50 group">
                <span className="text-blue-600 text-5xl mb-4 block leading-none font-serif opacity-50 group-hover:opacity-100 transition-opacity">"</span>
                <p className="text-gray-700 italic mb-6 text-base font-medium leading-relaxed">{review.comment}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center font-bold text-blue-800 text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <h4 className="font-bold text-blue-950">{review.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. --- FAQ SECTION --- */}
      <section className="w-full bg-blue-50/50 py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-16">Poochhe Jaane Wale Sawal <span className="text-2xl text-blue-700 ml-2 font-light">(FAQs)</span></h2>
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 transition-colors">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start"><span className="text-blue-600 mr-3 text-2xl">Q:</span> Kya aapka doodh pasteurized (ubaala hua) hota hai ya kaccha (raw)?</h3>
              <p className="text-gray-600 font-medium pl-9 leading-relaxed">A: Hum dono options rakhte hain. Hamara sabse zada bikne wala 'Raw Farm Fresh Milk' hai jo completely kaccha hota hai. Saath hi aapko 72°C par pasteurize kiya hua milk bhi mil jayega agar aapko seedhe use karna hai.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 transition-colors">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start"><span className="text-blue-600 mr-3 text-2xl">Q:</span> Agar mujhe kisi din/chhutti (holiday) par doodh nahi chahiye toh order pause/cancel kaise karu?</h3>
              <p className="text-gray-600 font-medium pl-9 leading-relaxed">A: Aapko Website Dashboard par jaakar raat 10 baje se pehle "Pause Subscription" par click karna hoga. Us din ka paisa aapke account me surakshit rahega.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 transition-colors">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start"><span className="text-blue-600 mr-3 text-2xl">Q:</span> Kya doodh me gaon wali (desi) smell ya ajeeb taste aayega?</h3>
              <p className="text-gray-600 font-medium pl-9 leading-relaxed">A: Bilkul nahi. Hamari gayon aur farms ki properly automated safai aur maintenance hoti hai. Doodh me bas uski asli mitthi mehek aur malaai ka naturally thick aur creamy taste hoga.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 transition-colors">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start"><span className="text-blue-600 mr-3 text-2xl">Q:</span> Glass bottle delivery system kaam kaise karta hai?</h3>
              <p className="text-gray-600 font-medium pl-9 leading-relaxed">A: Roz subah hum bhari hui thandi glass bottle delivery bag me rakh kar aate hain aur same time par pichle din ki khali, paani se dhuli hui bottle wapas lanch lete hain. Ye completely nature-friendly process hai.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. --- CONTACT & FOOTER SECTION --- */}
      <section className="w-full bg-blue-950 text-white py-20 px-6 md:px-12 border-t-[10px] border-blue-600">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">

          <div className="w-full md:w-1/3 text-center md:text-left">
            <h2 className="text-4xl font-extrabold tracking-tight mb-6">MY milk <span className="text-yellow-400">Dairy</span></h2>
            <p className="text-blue-200 leading-relaxed font-medium text-lg pr-4 border-l-4 border-yellow-400 pl-4 py-2 bg-blue-900/40 rounded-r-lg">
              Seedhe khet-kisaan aur hamari goshala se shuddh doodh aapke ghar ki table tak. Pehli prathmikta bas shuddhata.
            </p>
          </div>

          <div className="w-full md:w-1/3 text-center md:text-left flex flex-col md:items-center">
            <div>
              <h3 className="text-xl font-bold mb-6 text-white uppercase tracking-widest border-b border-blue-800 pb-3">Sampark Karein (Contact)</h3>
              <ul className="text-blue-200 space-y-5 text-lg">
                <li className="flex items-center gap-4"><span className="bg-blue-800 p-2 rounded-lg text-xl">📞</span> +91 98765 43210</li>
                <li className="flex items-center gap-4"><span className="bg-blue-800 p-2 rounded-lg text-xl">📧</span> hello@mymilkdairy.com</li>
                <li className="flex items-center gap-4"><span className="bg-blue-800 p-2 rounded-lg text-xl">📍</span> 142 Sector-A, Dairy Farms, City</li>
              </ul>
            </div>
          </div>

          <div className="w-full md:w-1/3 flex flex-col items-center md:items-end justify-center pt-4 md:pt-0">
            <h3 className="text-xl font-bold mb-6 text-white uppercase tracking-widest border-b border-blue-800 pb-3">Follow Us</h3>
            <div className="flex gap-4 mb-8">
              <span className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center hover:bg-yellow-400 hover:text-blue-950 cursor-pointer transition-all duration-300 text-2xl shadow-lg border border-blue-800">📘</span>
              <span className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center hover:bg-yellow-400 hover:text-blue-950 cursor-pointer transition-all duration-300 text-2xl shadow-lg border border-blue-800">📸</span>
              <span className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center hover:bg-yellow-400 hover:text-blue-950 cursor-pointer transition-all duration-300 text-2xl shadow-lg border border-blue-800">🐦</span>
            </div>
            <Link to="/contact" className="px-10 py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-xl rounded-full shadow-[0_4px_20px_rgba(220,38,38,0.4)] transition-all duration-300 transform hover:-translate-y-1 block w-full text-center sm:w-auto">
              Connect Now
            </Link>
          </div>

        </div>

        <div className="mt-20 text-center text-blue-400/60 text-base border-t border-blue-900 pt-8 pb-4">
          &copy; {new Date().getFullYear()} MY Milk Dairy. Khush Raho, Swasth Raho! All rights reserved.
        </div>
      </section>

    </div>
  );
}

export default Home;
