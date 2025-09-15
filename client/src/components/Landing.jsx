import { Link } from 'react-router-dom';

const Landing = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 relative overflow-hidden">

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left Content - Product Showcase */}
          <div className="relative mt-8 lg:mt-0">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl transform rotate-6 opacity-50"></div>
            
            {/* Main product image area with background image (slideshow) */}
            <div 
              className="relative rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden"
              style={{
                backgroundImage: `url(${`/main/image1.jpeg`})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              {/* Floating elements */}
              <div className="absolute -top-2 md:-top-4 -right-2 md:-right-4 w-8 h-8 md:w-12 md:h-12 bg-orange-400 rounded-full opacity-60"></div>
              <div className="absolute -top-1 md:-top-2 right-6 md:right-8 w-4 h-4 md:w-6 md:h-6 bg-yellow-400 rounded-full opacity-80"></div>
              <div className="absolute top-2 md:top-4 -left-1 md:-left-2 w-6 h-6 md:w-8 md:h-8 bg-orange-300 rounded-full opacity-70"></div>
              
              {/* Product showcase */}
              <div className="relative z-0">
                <div className="h-[30vh] md:h-[60vh] text-center mb-6 md:mb-8">
                  {/* keep empty - background image covers this area */}
                </div>
                
                {/* Splash effect */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Scattered decorative elements */}
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i}
                      className={`absolute w-1 h-1 md:w-2 md:h-2 rounded-full ${
                        i % 3 === 0 ? 'bg-orange-300' : i % 3 === 1 ? 'bg-yellow-300' : 'bg-orange-400'
                      } opacity-60 animate-pulse`}
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.2}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6 md:space-y-8">
            <div className="flex items-center space-x-3">
              <img src="/logo.jpg" alt="logo" className="w-10 h-10 rounded-full object-cover border border-transparent" />
              <span className="inline-block text-brown-600 font-medium text-base md:text-lg mb-4">Rasoi Ghar</span>
            </div>
            
            <div className="space-y-4 md:space-y-6">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-brown-800 leading-tight">
                Grab your favorite
                <br />
                <span className="text-orange-600">Sweet Treats</span>
              </h1>
              
              <p className="text-brown-600 text-base md:text-lg leading-relaxed max-w-md">
                Huge Collection of Traditional Sweets,
                <br />
                Authentic Thekua and premium treats
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <Link 
                to="/home"
                className="bg-gradient-to-r from-orange-600 to-orange-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center text-sm md:text-base"
              >
                Order Now
                <svg className="w-4 h-4 md:w-5 md:h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>

            {/* Category Icons */}
            <div className="grid grid-cols-4 gap-4 md:gap-6 pt-6 md:pt-8">
              <div className="items-center group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-2 md:mb-3 group-hover:shadow-xl transition-shadow border border-orange-100 overflow-hidden">
                  <img src="/main/image1.jpeg" alt="Thekua" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs md:text-sm font-medium text-brown-700">Thekua</span>
              </div>
              
              <div className="items-center group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-2 md:mb-3 group-hover:shadow-xl transition-shadow border border-orange-100 overflow-hidden">
                  <img src="/main/image2.jpeg" alt="Sweets" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs md:text-sm font-medium text-brown-700">Sweets</span>
              </div>
              
              <div className="items-center group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-2 md:mb-3 group-hover:shadow-xl transition-shadow border border-orange-100 overflow-hidden">
                  <img src="/main/image3.jpeg" alt="Cakes" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs md:text-sm font-medium text-brown-700">Cakes</span>
              </div>
              
              <div className="items-center group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-2 md:mb-3 group-hover:shadow-xl transition-shadow border border-orange-100 overflow-hidden">
                  <img src="/main/image4.jpeg" alt="Special" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs md:text-sm font-medium text-brown-700">Special</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                fill="rgba(234, 88, 12, 0.1)"></path>
        </svg>
      </div>
    </div>
  );
};

export default Landing;