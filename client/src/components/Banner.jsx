import React, { useEffect, useState } from 'react';

const Banner = () => {
  return (
    <section className="px-4 py-3 md:py-8">
      <div className="max-w-7xl mx-auto">
        {/* Mobile Banner */}
        <div className="md:hidden">
          <div className="relative bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl overflow-hidden shadow-lg">
            <div className="relative p-2">
              {/* Background pattern/decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="40" fill="currentColor" />
                  <circle cx="70" cy="30" r="20" fill="currentColor" />
                  <circle cx="30" cy="70" r="15" fill="currentColor" />
                </svg>
              </div>

              {/* Mobile: show only the carousel (no text) */}
              <div className="relative z-10">
                <MobileCarousel full />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Banner */}
        <div className="hidden md:block">
          <div className="relative bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl overflow-hidden shadow-lg">
            <div className="flex items-center justify-between p-8 lg:p-12">
              {/* Content */}
              <div className="flex-1 max-w-2xl">
                <h2 className="text-4xl lg:text-5xl font-bold text-brown-800 mb-4">
                  Authentic <span className="text-orange-600">Thekua</span>
                  <br />Made with Love
                </h2>
                <p className="text-lg text-brown-600 mb-6 max-w-md">
                  Traditional taste, authentic flavors. Handmade with the finest ingredients 
                  for that perfect sweet experience.
                </p>
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-orange-600 text-white text-lg font-bold px-4 py-2 rounded-lg">
                    UP TO 25% OFF
                  </span>
                  <span className="text-brown-600">Limited time offer</span>
                </div>
                <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105">
                  Order Now
                </button>
              </div>
              
              {/* Product Image */}
              <div className="flex-1 max-w-lg ml-8">
                <div className="relative">
                  <img
                    src="/home/home.jpeg"
                    alt="Authentic Thekua showcase"
                    className="w-full h-64 lg:h-80 object-cover rounded-2xl shadow-xl"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;

// Mobile carousel subcomponent
function MobileCarousel({ full = false }) {
  const imgs = ['/home/home.jpeg', '/home/home-main-2.jpeg', '/home/home-main-3.jpg'];
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((s) => (s + 1) % imgs.length), 2000);
    return () => clearInterval(t);
  }, [imgs.length]);

  const hClass = full ? 'h-[30vh]' : 'h-36 md:h-48';

  return (
    <div className={`ml-2 w-full ${full ? '' : 'w-40 md:w-56'}`}>
      <div className={`w-full ${hClass} rounded-lg shadow-md overflow-hidden`}>
        <img src={imgs[i]} alt={`slide-${i}`} className="w-full h-full object-cover" />
      </div>
      {!full && (
        <div className="flex items-center justify-center gap-2 mt-2">
          {imgs.map((_, idx) => (
            <span key={idx} className={`w-2 h-2 rounded-full ${idx === i ? 'bg-orange-600' : 'bg-orange-200'}`} />
          ))}
        </div>
      )}
    </div>
  );
}