import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function Loader() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Whenever the route (page path) changes, show the loader
    setLoading(true);

    // Keep it visible for a short premium delay (e.g. 500ms)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [location.pathname]); // This triggers on every page change

  // Don't render anything if not loading
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-white/70 backdrop-blur-md flex items-center justify-center transition-opacity duration-300">
      
      {/* Modern Rotating Spinner matched with dairy theme (Red/Blue) */}
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-gray-200 border-t-red-600 border-r-blue-600 rounded-full animate-spin shadow-lg"></div>
        <h2 className="mt-5 text-xl font-extrabold text-blue-900 tracking-widest uppercase animate-pulse">
          Loading...
        </h2>
      </div>

    </div>
  );
}

export default Loader;
