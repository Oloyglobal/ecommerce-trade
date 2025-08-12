import Image from "next/image";
import React, { useState } from "react";

const ProductCard = ({ product, categories, setSelectedProduct }) => {
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [wishlist, setWishlist] = useState([]);

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
  };
  return (
    <div
      key={product.id}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
      onMouseEnter={() => setHoveredProduct(product)}
      onMouseLeave={() => setHoveredProduct(null)}
    >
      <div className="relative">
        <Image
          src={
            product.images?.[0] ||
            "https://res.cloudinary.com/dlb3doese/image/upload/v1750161951/32ce3f38-b0dc-47c6-b7b8-17aa006d2d5d_znskyv.webp" ||
            "/placeholder.svg"
          }
          alt={product.name}
          width={300}
          height={300}
          className="w-full h-64 object-cover"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full ${
              product.badge === "New"
                ? "bg-green-500 text-white"
                : product.badge === "Sale"
                ? "bg-red-500 text-white"
                : product.badge === "Popular"
                ? "bg-orange-500 text-white"
                : product.badge === "Premium"
                ? "bg-purple-500 text-white"
                : product.badge === "8K"
                ? "bg-indigo-500 text-white"
                : product.badge === "Gaming"
                ? "bg-pink-500 text-white"
                : "bg-blue-500 text-white"
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Hover Overlay */}
        {hoveredProduct?.id === product.id && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center gap-4 transition-opacity duration-300">
            <button
              onClick={() => navigateProduct("prev")}
              className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
              aria-label="Previous Product"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() => openProductModal(product)}
              className="bg-white text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
            >
              View Details
            </button>
            <button
              onClick={() => navigateProduct("next")}
              className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
              aria-label="Next Product"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        )}

        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
        >
          <svg
            className={`w-5 h-5 transition-colors ${
              isInWishlist(product.id)
                ? "text-red-500 fill-current"
                : "text-gray-600"
            }`}
            fill={isInWishlist(product.id) ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-blue-600 font-medium uppercase tracking-wide">
            {categories.find((cat) => cat.id === product.category)?.name}
          </span>
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {"★".repeat(Math.floor(product.rating))}
            </div>
            <span className="text-gray-600 text-sm ml-1">
              ({product.reviews})
            </span>
          </div>
        </div>

        <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2">
          {product.name}
        </h3>

        {product.features && (
          <ul className="text-sm text-gray-600 mb-4 space-y-1">
            {product.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-center">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 flex-shrink-0"></span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xl font-bold text-blue-600">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-gray-500 line-through ml-2 text-sm">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <button
            onClick={() => openProductModal(product)}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
          >
            View More
          </button>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
