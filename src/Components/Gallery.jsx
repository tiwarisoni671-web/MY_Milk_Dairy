import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

const galleryItems = [
  { img: '/images/healthy_indian_cow.png', title: 'Desi Gaayein', desc: 'Hamari takatwar desi gaayein jo shuddh A2 doodh deti hain, khuli hawa mein chalti-phirti hain.', big: true },
  { img: '/images/milk_pouring.png', title: 'Taaza Doodh Dhara', desc: 'Seedha farm se nikla hua shuddh doodh — bilkul taaza, bilkul asli.', big: false },
  { img: '/images/dairy_farmer.png', title: 'Hamara Kisan', desc: 'Hamare dedicated farmers jo roz subah uthkar doodh ki safai aur quality ensure karte hain.', big: false },
  { img: '/images/cow_eating_fodder.png', title: 'Hara Organic Chaara', desc: 'Gayon ko sirf hara organic chaara khilaya jata hai — koi chemical ya artificial feed nahi.', big: false },
  { img: '/images/fresh_milk_bottle.png', title: 'Sterile Glass Bottle', desc: 'Doodh ko eco-friendly sterile glass bottles mein pack kiya jata hai.', big: false },
  { img: '/images/family_drinking_milk.png', title: 'Khush Parivaar', desc: 'Ek swasth parivaar jo roz hamare farm-fresh doodh se khushhal aur mazboot rehta hai.', big: true },
  { img: '/images/premium_cow_milk.png', title: 'A2 Gau Mata Doodh', desc: 'A2 beta-casein protein se bharpoor desi cow milk — pet ke liye halka aur sehat ke liye vardan.', big: false },
  { img: '/images/premium_buffalo_milk.png', title: 'Bhains Doodh', desc: 'Moti malai aur rich taste wala buffalo milk — chai aur Indian mithai ke liye best choice.', big: false },
  { img: '/images/premium_shuddh_ghee.png', title: 'Bilona Desi Ghee', desc: 'Paramparik bilona tarike se bana shuddh desi ghee — golden hue aur danedar texture ke sath.', big: false },
  { img: '/images/premium_paneer_dahi.png', title: 'Taaza Paneer & Dahi', desc: 'Roz subah taaze doodh se bani mulayam paneer aur gaadhi set hui taaza dahi.', big: false },
  { img: '/images/gal_cow_drinking_water.png', title: 'Saaf Paani Peeti Gau', desc: 'Humari gayen shuddh paani peeti hain, isliye unka doodh itna healthy aur pure hota hai.', big: true },
  { img: '/images/gal_milking_hands.png', title: 'Doodh Duhna', desc: 'Experienced haath se traditional milking — hygiene aur care ke saath.', big: false },
  { img: '/images/gal_fresh_cream.png', title: 'Taazi Malai (Cream)', desc: 'Bilkul taaze doodh se utha hua thick malai — natural fat aur nutrients se bharpoor.', big: false },
  { img: '/images/gal_calf_with_mother.png', title: 'Bachda Aur Maa', desc: 'Ek pyaara rishta — bacha apni maa ke paas aaram se khelta hai humari goshala mein.', big: false },
  { img: '/images/gallery_hero_dairy.png', title: 'Hamara Farm', desc: 'Lush green fields aur saaf hawa mein bikhri humari goshala — yahi hai asli doodh ka ghar.', big: false },
];

function GalleryCard({ item, onClick }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${item.big ? 'md:col-span-2' : 'col-span-1'}`}
      onClick={() => onClick(item)}
    >
      {/* Aspect ratio wrapper keeps image from ever cutting */}
      <div className={`relative w-full overflow-hidden ${item.big ? 'aspect-video' : 'aspect-square'}`}>
        <img
          src={item.img}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4 md:p-5">
          <div>
            <p className="text-yellow-400 text-[10px] font-black uppercase tracking-widest mb-0.5">Click to view</p>
            <h3 className="text-white font-black text-sm md:text-base leading-tight">{item.title}</h3>
            <p className="text-blue-200 text-xs mt-1 leading-relaxed line-clamp-2 hidden md:block">{item.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Gallery() {
  const [modal, setModal] = useState(null);

  return (
    <div className="w-full flex flex-col overflow-x-hidden bg-white">

      {/* ===== HERO SECTION ===== */}
      <div className="relative w-full h-[55vh] md:h-[70vh] overflow-hidden flex items-center justify-center">
        <img src="/images/gallery_hero_dairy.png" alt="Farm Gallery" className="absolute inset-0 w-full h-full object-cover" style={{ transform: 'scale(1.05)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/70 via-blue-900/50 to-black/80"></div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">

          <h1 className="text-3xl sm:text-3xl md:text-5xl font-black mb-4 leading-tight tracking-tight">
            Farm Ki <span className="text-yellow-400">Jhalkiyan</span>
          </h1>
          <p className="text-sm md:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed font-medium mb-6 hidden sm:block">
            Hamari goshala, desi gaayein, taaza doodh — sab kuch yahan dikha hai.
          </p>
          <Link to="/register" className="inline-block bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-black px-3 py-2 md:px-6 md:py-2 rounded-full shadow-[0_4px_25px_rgba(250,204,21,0.4)] hover:-translate-y-1 transition-all duration-300 text-sm md:text-base">
            Subscription Lein ➔
          </Link>
        </div>
      </div>

      {/* ===== SECTION HEADING ===== */}
      <div className="w-full py-10 px-6 text-center">
        <span className="text-yellow-500 font-extrabold tracking-[0.25em] uppercase text-xs mb-3 block">🌿 Pure. Natural. Desi.</span>
        <h2 className="text-lg md:text-4xl font-black text-blue-950 mb-3 tracking-tight leading-tight">
          Yeh Hai Hamara <span className="text-yellow-500">Asli Farm</span> — Koi Filter Nahi, Koi Dhokha Nahi
        </h2>
        <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium">
          Seedhe hamari goshala se — desi gaayein, hara chaara, shuddh doodh aur woh log jinke haath aapke ghar tak pahunchate hain asli sehat.
        </p>
      </div>

      {/* ===== FULLY RESPONSIVE GALLERY GRID ===== */}
      {/* Mobile: 2 cols, Tablet: 3 cols, Desktop: 4 cols, big items span 2 */}
      <div className="w-full px-2 pb-10 grid grid-cols-2 md:grid-cols-4 gap-2">
        {galleryItems.map((item, i) => (
          <GalleryCard key={i} item={item} onClick={setModal} />
        ))}
      </div>

      {/* ===== MODAL ===== */}
      {modal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 md:p-10"
          style={{ background: 'rgba(0,0,0,0.80)', backdropFilter: 'blur(8px)' }}
          onClick={() => setModal(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row bg-white"
            onClick={e => e.stopPropagation()}
          >
            {/* Image */}
            <div className="w-full md:w-3/5">
              <img src={modal.img} alt={modal.title} className="w-full h-56 sm:h-72 md:h-[500px] object-cover" />
            </div>
            {/* Info */}
            <div className="w-full md:w-2/5 p-6 md:p-10 flex flex-col justify-center">
              <span className="text-yellow-500 font-black uppercase tracking-widest text-xs mb-3 block">MY Milk Dairy</span>
              <h2 className="text-xl md:text-3xl font-black text-blue-950 mb-4 leading-tight">{modal.title}</h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium mb-6">{modal.desc}</p>
              <Link
                to="/register"
                className="inline-block bg-blue-950 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl transition-colors duration-300 text-sm text-center"
                onClick={() => setModal(null)}
              >
                Subscription Lein ➔
              </Link>
            </div>
            {/* Close */}
            <button
              onClick={() => setModal(null)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 hover:bg-red-600 text-white flex items-center justify-center text-base font-bold transition-colors duration-300 z-10"
            >✕</button>
          </div>
        </div>
      )}

      <Footer />

    </div>
  );
}

export default Gallery;
