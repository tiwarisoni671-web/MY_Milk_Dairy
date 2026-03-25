import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Header Banner */}
      <div className="w-full bg-blue-950 py-16 px-6 md:px-12 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Hamara Parichay <span className="text-yellow-400">(About Us)</span></h1>
        <p className="text-lg md:text-xl text-blue-200 max-w-3xl mx-auto">
          Janiye hamare MY Milk Dairy ke safar ke baare mein. Kaise hum shuddhata ko aapke darwaze tak late hain.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Shuddhata Ki Shuruat (Our Genesis)</h2>
          <p className="text-gray-700 leading-relaxed mb-4 text-lg">
            MY Milk Dairy ki sthapana iss ek lakshya ke sath ki gayi thi ki har parivar ko 100% shuddh, bina milawat wala, asli doodh peene ko mile. Aaj kal market mein milne wale packet ke doodh mein kai tarah ke chemicals hote hain. Hum iss samasya ka samadhan lekar aaye hain.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            Hamare paas khud ki dairy farm hai jahan hum apni gayon aur bhaison ki poori dekh-bhaal karte hain. Unhe hari ghaas khilate hain aur unka niyamit roop se medical checkup karwate hain taaki best aur healthy doodh nikale.
          </p>
          <ul className="space-y-3 font-semibold text-blue-800">
            <li>✅ No Synthetics (Zero Milawat)</li>
            <li>✅ Direct Farm to Home</li>
            <li>✅ Hygienic Glass Bottle Packaging</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="text-8xl mb-6">🥛</div>
          <h3 className="text-2xl font-extrabold text-gray-800 mb-3">10+ Years of Trust</h3>
          <p className="text-gray-500">Hazaro parivaron ka bharosa aur pyaar. Har din taazgi se shuruwat karen.</p>
        </div>
      </div>

      {/* Additional Stats/Data Section */}
      <div className="w-full bg-blue-50 py-16 px-6 md:px-12 mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h4 className="text-blue-600 text-5xl font-extrabold mb-2">500+</h4>
            <p className="text-gray-700 font-bold">Happy Families</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h4 className="text-blue-600 text-5xl font-extrabold mb-2">100%</h4>
            <p className="text-gray-700 font-bold">Organic Quality</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h4 className="text-blue-600 text-5xl font-extrabold mb-2">30+</h4>
            <p className="text-gray-700 font-bold">Delivery Partners</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h4 className="text-blue-600 text-5xl font-extrabold mb-2">7 Days</h4>
            <p className="text-gray-700 font-bold">A Week Active</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Humari Grahak Family Ka Hissa Banein</h2>
        <Link to="/register" className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold rounded-full shadow-lg transition-transform transform hover:-translate-y-1">
          Subscription Aaj Hi Shuru Karein
        </Link>
      </div>

    </div>
  );
}

export default About;
