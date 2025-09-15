import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      {/* Product Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-32 object-cover truncate"
          loading="lazy"
        />
        {product.discount && (
          <div className="absolute top-2 left-2 bg-green-600 text-white px-1 py-0.5 rounded text-xs font-semibold">
            {product.discount}% OFF
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3">
        <h3 className="font-medium text-gray-800 text-sm mb-1 truncate">
          {product.name}
        </h3>
        
        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.currentPrice}
          </span>
          {product.originalPrice && (
            <span className="text-gray-400 line-through text-sm">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Quick delivery badge */}
        <div className="flex items-center gap-1 mb-3">
          <span className="text-xs text-green-600 font-medium">Quick</span>
        </div>

        {/* Add Button */}
        <button className="w-full bg-white border border-green-600 text-green-600 font-semibold py-2 px-3 rounded-lg text-sm hover:bg-green-50 transition-colors flex items-center justify-center gap-1">
          Add
          <span className="text-lg">+</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;