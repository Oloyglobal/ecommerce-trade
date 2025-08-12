import Image from "next/image";
import React, { useState } from "react";

const ProductModal = ({ selectedProduct, setSelectedProduct, categories }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [wishlist, setWishlist] = useState([]);


  const nextImage = () => {
    if (selectedProduct && selectedProduct.images) {
      setCurrentImageIndex(
        (prev) => (prev + 1) % selectedProduct.images.length
      );
    }
  };

  const previousImage = () => {
    if (selectedProduct && selectedProduct.images) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProduct.images.length - 1 : prev - 1
      );
    }
  };

  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isInWishlist = prevWishlist.some((item) => item.id === product.id);
      if (isInWishlist) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setCurrentImageIndex(0);
  };

  const nextProduct = () => {
    const currentIndex = sortedProducts.findIndex(
      (p) => p.id === selectedProduct.id
    );
    const nextIndex = (currentIndex + 1) % sortedProducts.length;
    setSelectedProduct(sortedProducts[nextIndex]);
    setCurrentImageIndex(0);
  };

  const previousProduct = () => {
    const currentIndex = sortedProducts.findIndex(
      (p) => p.id === selectedProduct.id
    );
    const prevIndex =
      currentIndex === 0 ? sortedProducts.length - 1 : currentIndex - 1;
    setSelectedProduct(sortedProducts[prevIndex]);
    setCurrentImageIndex(0);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedProduct.name}
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={previousProduct}
              className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              title="Previous Product"
            >
              <svg
                className="w-5 h-5"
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
              onClick={nextProduct}
              className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              title="Next Product"
            >
              <svg
                className="w-5 h-5"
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
            <button
              onClick={closeProductModal}
              className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative">
              <Image
                src={
                  selectedProduct.images?.[currentImageIndex] ||
                  "https://res.cloudinary.com/dlb3doese/image/upload/v1750161951/32ce3f38-b0dc-47c6-b7b8-17aa006d2d5d_znskyv.webp" ||
                  "/placeholder.svg"
                }
                alt={selectedProduct.name}
                width={500}
                height={500}
                className="w-full h-96 object-cover rounded-lg"
              />
              {selectedProduct.images && selectedProduct.images.length > 1 && (
                <>
                  <button
                    onClick={previousImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all"
                  >
                    <svg
                      className="w-5 h-5"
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
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all"
                  >
                    <svg
                      className="w-5 h-5"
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
                </>
              )}
            </div>

            {/* Image Thumbnails */}
            {selectedProduct.images && selectedProduct.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {selectedProduct.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      currentImageIndex === index
                        ? "border-blue-500"
                        : "border-gray-200"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${selectedProduct.name} ${index + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-600 font-medium uppercase tracking-wide">
                  {
                    categories.find(
                      (cat) => cat.id === selectedProduct.category
                    )?.name
                  }
                </span>
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {"★".repeat(Math.floor(selectedProduct.rating))}
                  </div>
                  <span className="text-gray-600 text-sm ml-1">
                    ({selectedProduct.reviews} reviews)
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <span className="text-3xl font-bold text-blue-600">
                  {selectedProduct.price}
                </span>
                {selectedProduct.originalPrice && (
                  <span className="text-gray-500 line-through ml-3 text-xl">
                    {selectedProduct.originalPrice}
                  </span>
                )}
              </div>

              {selectedProduct.badge && (
                <span
                  className={`inline-block px-3 py-1 text-sm font-bold rounded-full mb-4 ${
                    selectedProduct.badge === "New"
                      ? "bg-green-500 text-white"
                      : selectedProduct.badge === "Sale"
                      ? "bg-red-500 text-white"
                      : selectedProduct.badge === "Popular"
                      ? "bg-orange-500 text-white"
                      : selectedProduct.badge === "Premium"
                      ? "bg-purple-500 text-white"
                      : "bg-blue-500 text-white"
                  }`}
                >
                  {selectedProduct.badge}
                </span>
              )}
            </div>

            {/* Key Features */}
            {selectedProduct.detailedFeatures && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {selectedProduct.detailedFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Color/Size/Storage Options */}
            <div className="space-y-4">
              {selectedProduct.colors && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Available Colors:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colors.map((color, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduct.storage && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Storage Options:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.storage.map((storage, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                      >
                        {storage}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduct.sizes && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Available Sizes:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Specifications */}
            {selectedProduct.specifications && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Specifications
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <dl className="grid grid-cols-1 gap-2">
                    {Object.entries(selectedProduct.specifications).map(
                      ([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <dt className="font-medium text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, " $1")}:
                          </dt>
                          <dd className="text-gray-900">{value}</dd>
                        </div>
                      )
                    )}
                  </dl>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-4">
              <button
                onClick={() => addToCart(selectedProduct)}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(selectedProduct)}
                className={`px-6 py-3 border rounded-lg transition-colors ${
                  isInWishlist(selectedProduct.id)
                    ? "border-red-300 text-red-700 bg-red-50 hover:bg-red-100"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <svg
                  className={`w-5 h-5 ${
                    isInWishlist(selectedProduct.id)
                      ? "text-red-500 fill-current"
                      : "text-gray-600"
                  }`}
                  fill={
                    isInWishlist(selectedProduct.id) ? "currentColor" : "none"
                  }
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
