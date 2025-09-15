import React, { useState } from 'react';

const Categories = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = [
    { name: 'All', icon: '🏪' },
    { name: 'Authentic Thekua', icon: '🟤' },
    { name: 'Gift Packs', icon: '🎁' },
    { name: 'Festival Specials', icon: '🪔' },
    { name: 'Snacks', icon: '🍪' },
    { name: 'Sweets', icon: '🍯' }
  ];

  return (
    <>
      {/* Mobile Categories */}
      <section className="md:hidden px-4 py-4 bg-white">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Shop by category</h3>
        
        {/* Categories Grid */}
        <div className="grid grid-cols-3 gap-4">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`p-4 rounded-xl transition-all duration-200 ${
                activeCategory === category.name
                  ? 'bg-orange-100 border-2 border-orange-600'
                  : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">{category.icon}</div>
                <span className="text-xs font-medium text-gray-700 text-center leading-tight">
                  {category.name.length > 12 ? category.name.split(' ')[0] + '...' : category.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Desktop Categories */}
      <section className="hidden md:block bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Shop by category</h3>
          
          {/* Desktop Grid */}
          <div className="grid grid-cols-6 lg:grid-cols-8 gap-6">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`p-6 rounded-xl transition-all duration-200 ${
                  activeCategory === category.name
                    ? 'bg-orange-100 border-2 border-orange-600 shadow-md'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100 hover:shadow-sm'
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="text-3xl mb-3">{category.icon}</div>
                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">
                    {category.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Category Filters - Both Mobile and Desktop */}
      <section className="px-4 md:px-0 py-3 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto md:px-4">
          <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
            <button className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              All
            </button>
            <button className="bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap hover:bg-gray-200">
              Tinned & Packed Sweets
            </button>
            <button className="bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap hover:bg-gray-200">
              Sweet Gifts
            </button>
            <button className="bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap hover:bg-gray-200">
              Thekua
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Categories;