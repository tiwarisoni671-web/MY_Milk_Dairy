import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function Loader() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (!loading) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #020c1f 0%, #0a1e3c 60%, #1a3a6e 100%)' }}
    >
      {/* Ripple rings behind */}
      <div className="absolute w-80 h-80 rounded-full border border-yellow-400/10 animate-ping" style={{ animationDuration: '2.2s' }}></div>
      <div className="absolute w-60 h-60 rounded-full border border-blue-400/15 animate-ping" style={{ animationDuration: '1.6s', animationDelay: '0.4s' }}></div>
      <div className="absolute w-44 h-44 rounded-full border border-yellow-300/20 animate-ping" style={{ animationDuration: '1.1s', animationDelay: '0.7s' }}></div>

      {/* Center card */}
      <div className="relative flex flex-col items-center gap-5 z-10">

        {/* Logo container — NO overflow-hidden so logo shows fully */}
        <div className="relative flex items-center justify-center" style={{ width: 190, height: 190 }}>
          {/* Yellow glow behind logo */}
          <div
            className="absolute inset-0 rounded-full animate-pulse"
            style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.25) 0%, transparent 70%)' }}
          ></div>

          {/* Spinning ring around logo */}
          <div
            className="absolute animate-spin rounded-full"
            style={{
              inset: -6,
              border: '4px solid transparent',
              borderTopColor: '#facc15',
              borderRightColor: '#3b82f6',
              borderRadius: '50%',
            }}
          ></div>

          {/* The logo image — fully visible, no cropping */}
          <img
            src="/Logo.png.png"
            alt="MY Milk Dairy Logo"
            style={{
              width: 160,
              height: 160,
              objectFit: 'contain',
              animation: 'scalePulse 1.6s ease-in-out infinite',
              filter: 'drop-shadow(0 0 16px rgba(250,204,21,0.5))',
              position: 'relative',
              zIndex: 10,
            }}
          />
        </div>

        {/* Brand text */}
        <div className="text-center mt-2">
          <h2 className="text-2xl font-black text-white tracking-widest uppercase leading-tight">
            MY milk <span className="text-yellow-400 font-serif italic">Dairy</span>
          </h2>
          <p className="text-blue-300 text-[11px] tracking-[0.35em] uppercase mt-1 font-semibold animate-pulse">
            Shuddh &bull; Taaza &bull; Fresh
          </p>
        </div>

        {/* Bouncing dots progress */}
        <div className="flex items-center gap-2 mt-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#facc15',
                animation: 'dotBounce 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.15}s`,
              }}
            ></span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scalePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.07); }
        }
        @keyframes dotBounce {
          0%, 100% { transform: translateY(0px); background: #facc15; }
          50% { transform: translateY(-8px); background: #60a5fa; }
        }
      `}</style>
    </div>
  );
}

export default Loader;
