"use client";

import ProductCard from "@/Components/product-card";
import ProductModal from "@/Components/product-modal";
import { useCart } from "@/contexts/CartContext";
import Image from "next/image";
import { useState } from "react";

export default function SamsungPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState("products"); // "products" or "cart"
  const [cart, setCart] = useState([]);

  const { getItemCount, getCartTotal, addToCart, isInCart, getItemQuantity } =
    useCart();

  const categories = [
    { id: "all", name: "All Products", count: 22 },
    { id: "smartphones", name: "Smartphones", count: 4 },
    { id: "tablets", name: "Tablets", count: 4 },
    { id: "laptops", name: "Laptops", count: 3 },
    { id: "watches", name: "Smartwatches", count: 3 },
    { id: "audio", name: "Audio", count: 4 },
    { id: "tvs", name: "TVs & Displays", count: 4 },
  ];

  const samsungProducts = [
    // Smartphones
    {
      id: 1,
      name: "Galaxy S24 Ultra",
      category: "smartphones",
      price: 1199,
      originalPrice: 1299,
      images: [
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750776183/S2444_d91oer.webp",
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750776185/SS24_wqkkc2.webp",
        "",
      ],
      rating: 4.8,
      reviews: 2150,
      badge: "New",
      features: ["200MP Camera", "S Pen", "5000mAh Battery", "8K Video"],
      detailedFeatures: [
        "6.8-inch Dynamic AMOLED 2X Display",
        "Snapdragon 8 Gen 3 Processor",
        "200MP Main + 50MP Periscope + 10MP Telephoto + 12MP Ultra-wide",
        "12MP Front Camera",
        "5000mAh Battery with 45W Fast Charging",
        "Built-in S Pen with Air Actions",
        "IP68 Water Resistance",
        "One UI 6.1 based on Android 14",
      ],
      colors: [
        "Titanium Black",
        "Titanium Gray",
        "Titanium Violet",
        "Titanium Yellow",
      ],
      storage: ["256GB", "512GB", "1TB"],
      specifications: {
        display: "6.8-inch, 3120 x 1440, 120Hz",
        processor: "Snapdragon 8 Gen 3",
        ram: "12GB",
        camera: "200MP + 50MP + 10MP + 12MP",
        battery: "5000mAh",
        os: "Android 14, One UI 6.1",
      },
    },
    {
      id: 2,
      name: "Galaxy S24+",
      category: "smartphones",
      price: 999,
      originalPrice: 1099,
      images: [
        "/placeholder.svg?height=400&width=400",
        "/placeholder.svg?height=400&width=400&text=Back",
        "/placeholder.svg?height=400&width=400&text=Side",
      ],
      rating: 4.7,
      reviews: 1890,
      badge: "Popular",
      features: ["50MP Camera", "4900mAh Battery", "120Hz Display"],
      detailedFeatures: [
        "6.7-inch Dynamic AMOLED 2X Display",
        "Snapdragon 8 Gen 3 Processor",
        "50MP Main + 10MP Telephoto + 12MP Ultra-wide",
        "12MP Front Camera",
        "4900mAh Battery with 45W Fast Charging",
        "IP68 Water Resistance",
        "One UI 6.1 based on Android 14",
      ],
      colors: ["Onyx Black", "Marble Gray", "Cobalt Violet"],
      storage: ["256GB", "512GB"],
      specifications: {
        display: "6.7-inch, 3120 x 1440, 120Hz",
        processor: "Snapdragon 8 Gen 3",
        ram: "12GB",
        camera: "50MP + 10MP + 12MP",
        battery: "4900mAh",
        os: "Android 14, One UI 6.1",
      },
    },
    {
      id: 3,
      name: "Galaxy S24",
      category: "smartphones",
      price: 799,
      images: [
        "/placeholder.svg?height=400&width=400",
        "/placeholder.svg?height=400&width=400&text=Back",
        "/placeholder.svg?height=400&width=400&text=Colors",
      ],
      rating: 4.6,
      reviews: 1650,
      features: ["50MP Camera", "4000mAh Battery", "Dynamic AMOLED"],
      detailedFeatures: [
        "6.2-inch Dynamic AMOLED 2X Display",
        "Snapdragon 8 Gen 3 Processor",
        "50MP Main + 10MP Telephoto + 12MP Ultra-wide",
        "12MP Front Camera",
        "4000mAh Battery with 25W Fast Charging",
        "IP68 Water Resistance",
        "One UI 6.1 based on Android 14",
      ],
      colors: ["Onyx Black", "Marble Gray", "Cobalt Violet", "Amber Yellow"],
      storage: ["128GB", "256GB"],
      specifications: {
        display: "6.2-inch, 2340 x 1080, 120Hz",
        processor: "Snapdragon 8 Gen 3",
        ram: "8GB",
        camera: "50MP + 10MP + 12MP",
        battery: "4000mAh",
        os: "Android 14, One UI 6.1",
      },
    },
    {
      id: 4,
      name: "Galaxy A55 5G",
      category: "smartphones",
      price: 449,
      images: [
        "/placeholder.svg?height=400&width=400",
        "/placeholder.svg?height=400&width=400&text=Back",
      ],
      rating: 4.4,
      reviews: 980,
      features: ["50MP Camera", "5000mAh Battery", "120Hz Display"],
      detailedFeatures: [
        "6.6-inch Super AMOLED Display",
        "Exynos 1480 Processor",
        "50MP Main + 12MP Ultra-wide + 5MP Macro",
        "32MP Front Camera",
        "5000mAh Battery with 25W Fast Charging",
        "IP67 Water Resistance",
        "One UI 6.1 based on Android 14",
      ],
      colors: ["Awesome Navy", "Awesome Iceblue", "Awesome Lilac"],
      storage: ["128GB", "256GB"],
      specifications: {
        display: "6.6-inch, 2340 x 1080, 120Hz",
        processor: "Exynos 1480",
        ram: "8GB",
        camera: "50MP + 12MP + 5MP",
        battery: "5000mAh",
        os: "Android 14, One UI 6.1",
      },
    },
    // Tablets
    {
      id: 5,
      name: "Galaxy Tab S9 Ultra",
      category: "tablets",
      price: 1199,
      originalPrice: 1299,
      images: [
        "/placeholder.svg?height=400&width=400",
        "/placeholder.svg?height=400&width=400&text=S-Pen",
        "/placeholder.svg?height=400&width=400&text=Keyboard",
      ],
      rating: 4.8,
      reviews: 750,
      badge: "Premium",
      features: [
        "14.6-inch Display",
        "S Pen Included",
        "12GB RAM",
        "Snapdragon 8 Gen 2",
      ],
      detailedFeatures: [
        "14.6-inch Dynamic AMOLED 2X Display",
        "Snapdragon 8 Gen 2 for Galaxy",
        "13MP + 6MP Rear Cameras",
        "12MP + 12MP Front Cameras",
        "11200mAh Battery with 45W Fast Charging",
        "S Pen Included",
        "IP68 Water Resistance",
        "One UI 5.1.1 based on Android 13",
      ],
      colors: ["Graphite", "Beige"],
      storage: ["256GB", "512GB", "1TB"],
      specifications: {
        display: "14.6-inch, 2960 x 1848, 120Hz",
        processor: "Snapdragon 8 Gen 2",
        ram: "12GB/16GB",
        camera: "13MP + 6MP",
        battery: "11200mAh",
        os: "Android 13, One UI 5.1.1",
      },
    },
    {
      id: 6,
      name: "Galaxy Tab S9+",
      category: "tablets",
      price: 999,
      images: [
        "/placeholder.svg?height=400&width=400",
        "/placeholder.svg?height=400&width=400&text=S-Pen",
      ],
      rating: 4.7,
      reviews: 650,
      features: ["12.4-inch Display", "S Pen Included", "8GB RAM"],
      detailedFeatures: [
        "12.4-inch Dynamic AMOLED 2X Display",
        "Snapdragon 8 Gen 2 for Galaxy",
        "13MP + 6MP Rear Cameras",
        "12MP Front Camera",
        "10090mAh Battery with 45W Fast Charging",
        "S Pen Included",
        "IP68 Water Resistance",
      ],
      colors: ["Graphite", "Beige"],
      storage: ["256GB", "512GB"],
      specifications: {
        display: "12.4-inch, 2800 x 1752, 120Hz",
        processor: "Snapdragon 8 Gen 2",
        ram: "8GB/12GB",
        camera: "13MP + 6MP",
        battery: "10090mAh",
        os: "Android 13, One UI 5.1.1",
      },
    },
    // Add more products as needed...
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? samsungProducts
      : samsungProducts.filter(
          (product) => product.category === selectedCategory
        );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return (
          Number.parseInt(a.price.replace(/[$,]/g, "")) -
          Number.parseInt(b.price.replace(/[$,]/g, ""))
        );
      case "price-high":
        return (
          Number.parseInt(b.price.replace(/[$,]/g, "")) -
          Number.parseInt(a.price.replace(/[$,]/g, ""))
        );
      case "rating":
        return b.rating - a.rating;
      case "reviews":
        return b.reviews - a.reviews;
      default:
        return 0;
    }
  });

  // Cart and Wishlist Functions
  // const addToCart = (product) => {
  //   setCart((prevCart) => {
  //     const existingItem = prevCart.find((item) => item.id === product.id);
  //     if (existingItem) {
  //       return prevCart.map((item) =>
  //         item.id === product.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       );
  //     }
  //     return [...prevCart, { ...product, quantity: 1 }];
  //   });
  // };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // const getCartTotal = () => {
  //   return cart.reduce((total, item) => {
  //     const price = Number.parseInt(item.price.replace(/[$,]/g, ""));
  //     return total + price * item.quantity;
  //   }, 0);
  // };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const navigateProduct = (direction) => {
    if (!hoveredProduct) return;
    const currentIndex = sortedProducts.findIndex(
      (p) => p.id === hoveredProduct.id
    );
    let newIndex;
    if (direction === "next") {
      newIndex = (currentIndex + 1) % sortedProducts.length;
    } else {
      newIndex =
        currentIndex === 0 ? sortedProducts.length - 1 : currentIndex - 1;
    }
    setHoveredProduct(sortedProducts[newIndex]);
  };

  // Cart Page Component
  // const CartPage = () => (
  //   <div className="min-h-screen bg-gray-50">
  //     {/* Header */}
  //     <div className="bg-white border-b">
  //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
  //         <div className="flex items-center justify-between">
  //           <div className="flex items-center space-x-4">
  //             <button
  //               onClick={() => setCurrentPage("products")}
  //               className="flex items-center text-blue-600 hover:text-blue-700"
  //             >
  //               <svg
  //                 className="w-5 h-5 mr-2"
  //                 fill="none"
  //                 stroke="currentColor"
  //                 viewBox="0 0 24 24"
  //               >
  //                 <path
  //                   strokeLinecap="round"
  //                   strokeLinejoin="round"
  //                   strokeWidth={2}
  //                   d="M15 19l-7-7 7-7"
  //                 />
  //               </svg>
  //               Back to Products
  //             </button>
  //             <h1 className="text-2xl font-bold text-gray-900">
  //               Shopping Cart
  //             </h1>
  //           </div>
  //           <div className="text-sm text-gray-600">
  //             {getCartItemCount()} {getCartItemCount() === 1 ? "item" : "items"}
  //           </div>
  //         </div>
  //       </div>
  //     </div>

  //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  //       {cart.length === 0 ? (
  //         <div className="text-center py-12">
  //           <div className="text-gray-400 text-6xl mb-4">🛒</div>
  //           <h3 className="text-xl font-semibold text-gray-900 mb-2">
  //             Your cart is empty
  //           </h3>
  //           <p className="text-gray-600 mb-6">
  //             Add some Samsung products to get started!
  //           </p>
  //           <button
  //             onClick={() => setCurrentPage("products")}
  //             className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
  //           >
  //             Continue Shopping
  //           </button>
  //         </div>
  //       ) : (
  //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
  //           {/* Cart Items */}
  //           <div className="lg:col-span-2 space-y-4">
  //             {cart.map((item) => (
  //               <div
  //                 key={item.id}
  //                 className="bg-white rounded-lg shadow-sm border p-6"
  //               >
  //                 <div className="flex items-center space-x-4">
  //                   <Image
  //                     src={
  //                       item.images?.[0] ||
  //                       "https://res.cloudinary.com/dlb3doese/image/upload/v1750161951/32ce3f38-b0dc-47c6-b7b8-17aa006d2d5d_znskyv.webp" ||
  //                       "/placeholder.svg"
  //                     }
  //                     alt={item.name}
  //                     width={100}
  //                     height={100}
  //                     className="w-20 h-20 object-cover rounded-lg"
  //                   />
  //                   <div className="flex-1">
  //                     <h3 className="font-semibold text-gray-900">
  //                       {item.name}
  //                     </h3>
  //                     <p className="text-sm text-gray-600">
  //                       {
  //                         categories.find((cat) => cat.id === item.category)
  //                           ?.name
  //                       }
  //                     </p>
  //                     <div className="flex items-center mt-2">
  //                       <span className="text-lg font-bold text-blue-600">
  //                         ${item.price.toLocaleString()}
  //                       </span>
  //                       {item.originalPrice && (
  //                         <span className="text-gray-500 line-through ml-2 text-sm">
  //                           {item.originalPrice.toLocaleString()}
  //                         </span>
  //                       )}
  //                     </div>
  //                   </div>
  //                   <div className="flex items-center space-x-3">
  //                     <button
  //                       onClick={() =>
  //                         updateCartQuantity(item.id, item.quantity - 1)
  //                       }
  //                       className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
  //                     >
  //                       -
  //                     </button>
  //                     <span className="w-8 text-center font-medium">
  //                       {item.quantity}
  //                     </span>
  //                     <button
  //                       onClick={() =>
  //                         updateCartQuantity(item.id, item.quantity + 1)
  //                       }
  //                       className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
  //                     >
  //                       +
  //                     </button>
  //                   </div>
  //                   <button
  //                     onClick={() => removeFromCart(item.id)}
  //                     className="text-red-500 hover:text-red-700 p-2"
  //                   >
  //                     <svg
  //                       className="w-5 h-5"
  //                       fill="none"
  //                       stroke="currentColor"
  //                       viewBox="0 0 24 24"
  //                     >
  //                       <path
  //                         strokeLinecap="round"
  //                         strokeLinejoin="round"
  //                         strokeWidth={2}
  //                         d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
  //                       />
  //                     </svg>
  //                   </button>
  //                 </div>
  //               </div>
  //             ))}
  //           </div>

  //           {/* Order Summary */}
  //           <div className="lg:col-span-1">
  //             <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-4">
  //               <h3 className="text-lg font-semibold text-gray-900 mb-4">
  //                 Order Summary
  //               </h3>
  //               <div className="space-y-3">
  //                 <div className="flex justify-between">
  //                   <span className="text-gray-600">Subtotal</span>
  //                   <span className="font-medium">
  //                     ${getCartTotal().toLocaleString()}
  //                   </span>
  //                 </div>
  //                 <div className="flex justify-between">
  //                   <span className="text-gray-600">Shipping</span>
  //                   <span className="font-medium">Free</span>
  //                 </div>
  //                 <div className="flex justify-between">
  //                   <span className="text-gray-600">Tax</span>
  //                   <span className="font-medium">
  //                     ${Math.round(getCartTotal() * 0.08).toLocaleString()}
  //                   </span>
  //                 </div>
  //                 <div className="border-t pt-3">
  //                   <div className="flex justify-between">
  //                     <span className="text-lg font-semibold">Total</span>
  //                     <span className="text-lg font-bold text-blue-600">
  //                       ${Math.round(getCartTotal() * 1.08).toLocaleString()}
  //                     </span>
  //                   </div>
  //                 </div>
  //               </div>
  //               <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold mt-6">
  //                 Proceed to Checkout
  //               </button>
  //               <button
  //                 onClick={() => setCurrentPage("products")}
  //                 className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium mt-3"
  //               >
  //                 Continue Shopping
  //               </button>
  //             </div>
  //           </div>
  //         </div>
  //       )}
  //     </div>
  //   </div>
  // );

  // Main Products Page Component
  const ProductsPage = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mr-6">
                <span className="text-2xl font-bold text-blue-900">
                  SAMSUNG
                </span>
              </div>
              <div>
                <h1 className="text-5xl font-bold mb-2">Samsung</h1>
                <p className="text-xl text-blue-100">Innovation for Everyone</p>
              </div>
            </div>
            {/* <button
              onClick={() => setCurrentPage("cart")}
              className="relative bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-colors flex items-center space-x-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h6a2 2 0 002-2v-8m-8 0V9a2 2 0 012-2h4a2 2 0 012 2v4.01"
                />
              </svg>
              <span>Cart</span>
              {getCartItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartItemCount()}
                </span>
              )}
            </button> */}
          </div>
          <p className="text-lg max-w-3xl">
            Discover Samsung's complete ecosystem of innovative technology. From
            flagship smartphones to premium TVs, find the perfect Samsung device
            for your lifestyle.
          </p>
        </div>
      </div>

      {/* Category Filter Section */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviews</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {selectedCategory === "all"
              ? "All Samsung Products"
              : categories.find((cat) => cat.id === selectedCategory)?.name}
          </h2>
          <p className="text-gray-600">
            Showing {sortedProducts.length} products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <ProductCard
              product={product}
              key={product.id}
              setSelectedProduct={setSelectedProduct}
              categories={categories}
            />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-600">
              Try selecting a different category or adjusting your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );

  // Render current page
  if (currentPage === "cart") {
    return <CartPage />;
  }

  return (
    <>
      <ProductsPage />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          categories={categories}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
        />
      )}
    </>
  );
}
