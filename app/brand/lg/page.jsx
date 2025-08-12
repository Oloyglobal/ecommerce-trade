
import Image from "next/image"

export default function LGPage() {
  const lgProducts = [
    {
      id: 1,
      name: 'OLED C3 65" TV',
      category: "TVs",
      price: "$1,799",
      originalPrice: "$2,199",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 2850,
      badge: "OLED",
      features: ["4K OLED", "webOS", "Dolby Vision IQ"],
      sizes: ['55"', '65"', '77"', '83"'],
    },
    {
      id: 2,
      name: "French Door Refrigerator",
      category: "Appliances",
      price: "$2,299",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 1580,
      badge: "Smart",
      features: ["InstaView Door", "Craft Ice", "ThinQ Technology"],
      colors: ["Stainless Steel", "Black Stainless", "White"],
    },
    {
      id: 3,
      name: 'UltraGear 27" Monitor',
      category: "Monitors",
      price: "$399",
      originalPrice: "$499",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 3250,
      badge: "Gaming",
      features: ["144Hz", "1ms Response", "G-Sync Compatible"],
      sizes: ['24"', '27"', '32"'],
    },
    {
      id: 4,
      name: "WashTower Laundry",
      category: "Appliances",
      price: "$1,899",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 890,
      badge: "Space Saving",
      features: ["Stackable Design", "Steam Technology", "Smart Diagnosis"],
      colors: ["White", "Graphite Steel"],
    },
    {
      id: 5,
      name: 'Gram 17" Laptop',
      category: "Laptops",
      price: "$1,499",
      originalPrice: "$1,699",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviews: 750,
      badge: "Ultra Light",
      features: ["Intel i7", "16GB RAM", "1TB SSD"],
      colors: ["Silver", "White"],
    },
    {
      id: 6,
      name: "SoundBar S95QR",
      category: "Audio",
      price: "$1,699",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 1250,
      badge: "Dolby Atmos",
      features: ["15.1.3 Channel", "Wireless Subwoofer", "AI Room Calibration"],
      colors: ["Black"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
    

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mr-6">
              <span className="text-2xl font-bold text-red-600">LG</span>
            </div>
            <div>
              <h1 className="text-5xl font-bold mb-2">LG</h1>
              <p className="text-xl text-red-100">Life's Good</p>
            </div>
          </div>
          <p className="text-lg max-w-3xl">
            Discover LG's innovative home appliances, entertainment systems, and technology solutions. From OLED TVs and
            smart refrigerators to ultra-light laptops, experience products that make life good.
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">LG Products</h2>
          <div className="flex space-x-4">
            <select className="px-4 py-2 border rounded-lg">
              <option>All Categories</option>
              <option>TVs</option>
              <option>Appliances</option>
              <option>Monitors</option>
              <option>Laptops</option>
              <option>Audio</option>
            </select>
            <select className="px-4 py-2 border rounded-lg">
              <option>Featured Products</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Customer Rating</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lgProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                {product.badge && (
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full ${
                      product.badge === "OLED"
                        ? "bg-purple-500 text-white"
                        : product.badge === "Smart"
                          ? "bg-blue-500 text-white"
                          : product.badge === "Gaming"
                            ? "bg-green-500 text-white"
                            : product.badge === "Space Saving"
                              ? "bg-orange-500 text-white"
                              : product.badge === "Ultra Light"
                                ? "bg-gray-500 text-white"
                                : product.badge === "Dolby Atmos"
                                  ? "bg-red-500 text-white"
                                  : "bg-gray-500 text-white"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-red-600 font-medium uppercase tracking-wide">{product.category}</span>
                  <div className="flex items-center">
                    <div className="flex text-yellow-400">{"★".repeat(Math.floor(product.rating))}</div>
                    <span className="text-gray-600 text-sm ml-1">({product.reviews})</span>
                  </div>
                </div>

                <h3 className="font-bold text-xl text-gray-900 mb-3">{product.name}</h3>

                {product.features && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Key Features:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {product.sizes && (
                  <div className="mb-3">
                    <p className="text-sm text-gray-600 mb-1">Available Sizes:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.sizes.map((size, index) => (
                        <span key={index} className="text-xs border border-gray-300 px-2 py-1 rounded">
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {product.colors && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Available Colors:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.colors.map((color, index) => (
                        <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-red-600">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-gray-500 line-through ml-2 text-lg">{product.originalPrice}</span>
                    )}
                  </div>
                  <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
