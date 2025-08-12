
import Image from "next/image"

export default function NikePage() {
  const nikeProducts = [
    {
      id: 1,
      name: "Air Jordan 1 Retro High",
      category: "Basketball Shoes",
      price: "$170",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 3250,
      badge: "Iconic",
      sizes: ["7", "8", "9", "10", "11", "12"],
      colors: ["Black/Red", "White/Black", "Royal Blue"],
    },
    {
      id: 2,
      name: "Air Max 270",
      category: "Running Shoes",
      price: "$150",
      originalPrice: "$180",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 2890,
      badge: "Sale",
      sizes: ["6", "7", "8", "9", "10", "11"],
      colors: ["Black/White", "Triple White", "Navy/Orange"],
    },
    {
      id: 3,
      name: "Dri-FIT Running Shirt",
      category: "Athletic Wear",
      price: "$35",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 1580,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "White", "Navy", "Red"],
    },
    {
      id: 4,
      name: "Tech Fleece Hoodie",
      category: "Hoodies",
      price: "$90",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 2150,
      badge: "Popular",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Black", "Grey", "Navy"],
    },
    {
      id: 5,
      name: "Pro Combat Shorts",
      category: "Athletic Wear",
      price: "$45",
      originalPrice: "$55",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviews: 980,
      sizes: ["S", "M", "L", "XL"],
      colors: ["Black", "Navy", "Grey"],
    },
    {
      id: 6,
      name: "Mercurial Vapor 15",
      category: "Soccer Cleats",
      price: "$275",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 750,
      badge: "New",
      sizes: ["6", "7", "8", "9", "10", "11", "12"],
      colors: ["Volt/Black", "White/Blue", "Pink/Black"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
     

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mr-6">
              <span className="text-2xl font-bold text-black">✓</span>
            </div>
            <div>
              <h1 className="text-5xl font-bold mb-2">Nike</h1>
              <p className="text-xl text-gray-300">Just Do It</p>
            </div>
          </div>
          <p className="text-lg max-w-3xl">
            Discover Nike's latest collection of athletic footwear, apparel, and gear. From iconic Air Jordans to
            cutting-edge running shoes, find everything you need to perform at your best.
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Nike Collection</h2>
          <div className="flex space-x-4">
            <select className="px-4 py-2 border rounded-lg">
              <option>All Categories</option>
              <option>Shoes</option>
              <option>Athletic Wear</option>
              <option>Hoodies</option>
              <option>Accessories</option>
            </select>
            <select className="px-4 py-2 border rounded-lg">
              <option>All Sizes</option>
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
              <option>X-Large</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {nikeProducts.map((product) => (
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
                      product.badge === "New"
                        ? "bg-green-500 text-white"
                        : product.badge === "Sale"
                          ? "bg-red-500 text-white"
                          : product.badge === "Iconic"
                            ? "bg-yellow-500 text-black"
                            : "bg-orange-500 text-white"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-orange-600 font-medium uppercase tracking-wide">
                    {product.category}
                  </span>
                  <div className="flex items-center">
                    <div className="flex text-yellow-400">{"★".repeat(Math.floor(product.rating))}</div>
                    <span className="text-gray-600 text-sm ml-1">({product.reviews})</span>
                  </div>
                </div>

                <h3 className="font-bold text-xl text-gray-900 mb-3">{product.name}</h3>

                {product.colors && (
                  <div className="mb-3">
                    <p className="text-sm text-gray-600 mb-1">Available Colors:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.colors.slice(0, 3).map((color, index) => (
                        <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {color}
                        </span>
                      ))}
                      {product.colors.length > 3 && (
                        <span className="text-xs text-gray-500">+{product.colors.length - 3} more</span>
                      )}
                    </div>
                  </div>
                )}

                {product.sizes && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Sizes Available:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.sizes.slice(0, 6).map((size, index) => (
                        <span key={index} className="text-xs border border-gray-300 px-2 py-1 rounded">
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-orange-600">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-gray-500 line-through ml-2 text-lg">{product.originalPrice}</span>
                    )}
                  </div>
                  <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold">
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
