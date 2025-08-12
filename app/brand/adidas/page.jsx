
import Image from "next/image"

export default function AdidasPage() {
  const adidasProducts = [
    {
      id: 1,
      name: "Ultraboost 23",
      category: "Running Shoes",
      price: "#550,000",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750423557/braden-hopkins-b4sSOgZrkQ4-unsplash_mo8oye.jpg",
      rating: 4.7,
      reviews: 2850,
      badge: "Boost",
      features: ["Boost Midsole", "Primeknit Upper", "Continental Rubber"],
      sizes: ["6", "7", "8", "9", "10", "11", "12"],
    },
    {
      id: 2,
      name: "Stan Smith",
      category: "Lifestyle Shoes",
      price: "#170,000",
      originalPrice: "#200,000",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750422860/chiara-guercio-4zWjLgMD0rs-unsplash_obfnda.jpg",
      rating: 4.8,
      reviews: 5250,
      badge: "Classic",
      features: ["Leather Upper", "Rubber Outsole", "Iconic Design"],
      sizes: ["5", "6", "7", "8", "9", "10", "11", "12"],
    },
    {
      id: 2,
      name: "Stan Smith",
      category: "Lifestyle Shoes",
      price: "#280,000",
      originalPrice: "#300,000",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750423461/maddox-furlong-1IRnESiBIU4-unsplash_zyrdjn.jpg",
      rating: 4.8,
      reviews: 5250,
      badge: "Classic",
      features: ["Leather Upper", "Rubber Outsole", "Iconic Design"],
      sizes: ["5", "6", "7", "8", "9", "10", "11", "12"],
    },
    {
      id: 2,
      name: "Stan Smith",
      category: "Lifestyle Shoes",
      price: "#800,000",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750423560/usama-akram-kP6knT7tjn4-unsplash_ke12eo.jpg",
      rating: 4.8,
      reviews: 5250,
      badge: "Classic",
      features: ["Leather Upper", "Rubber Outsole", "Iconic Design"],
      sizes: ["5", "6", "7", "8", "9", "10", "11", "12"],
    },

    {
      id: 3,
      name: "Tiro 23 Training Pants",
      category: "Athletic Wear",
      price: "$50",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 1890,
      features: ["Moisture-Wicking", "Tapered Fit", "Zip Pockets"],
      sizes: ["S", "M", "L", "XL", "XXL"],
    },
    {
      id: 4,
      name: "Predator Edge.1 FG",
      category: "Soccer Cleats",
      price: "$220",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 980,
      badge: "New",
      features: ["Facet Frame", "Primeknit Collar", "FG Studs"],
      sizes: ["6", "7", "8", "9", "10", "11", "12"],
    },
    {
      id: 5,
      name: "Essentials Hoodie",
      category: "Hoodies",
      price: "$60",
      originalPrice: "$75",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviews: 2150,
      badge: "Sale",
      features: ["Cotton Blend", "Kangaroo Pocket", "Ribbed Cuffs"],
      sizes: ["S", "M", "L", "XL", "XXL"],
    },
    {
      id: 6,
      name: "NMD_R1 V2",
      category: "Lifestyle Shoes",
      price: "$140",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 1650,
      features: ["Boost Midsole", "Sock-like Fit", "EVA Plugs"],
      sizes: ["6", "7", "8", "9", "10", "11", "12"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
     

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mr-6">
              <div className="text-black font-bold text-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                </div>
              </div>
            </div>
            <div>
              <h1 className="text-5xl font-bold mb-2">adidas</h1>
              <p className="text-xl text-gray-300">Impossible is Nothing</p>
            </div>
          </div>
          <p className="text-lg max-w-3xl">
            Explore adidas' premium collection of athletic footwear, sportswear, and accessories. From iconic Stan
            Smiths to cutting-edge Ultraboost technology, discover gear that helps you perform better.
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">adidas Collection</h2>
          <div className="flex space-x-4">
            <select className="px-4 py-2 border rounded-lg">
              <option>All Categories</option>
              <option>Running Shoes</option>
              <option>Lifestyle Shoes</option>
              <option>Soccer Cleats</option>
              <option>Athletic Wear</option>
              <option>Hoodies</option>
            </select>
            <select className="px-4 py-2 border rounded-lg">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Best Rated</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {adidasProducts.map((product) => (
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
                          : product.badge === "Classic"
                            ? "bg-blue-500 text-white"
                            : product.badge === "Boost"
                              ? "bg-purple-500 text-white"
                              : "bg-gray-500 text-white"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700 font-medium uppercase tracking-wide">{product.category}</span>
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
                          <span className="w-1 h-1 bg-black rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {product.sizes && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Available Sizes:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.sizes.slice(0, 6).map((size, index) => (
                        <span key={index} className="text-xs border border-gray-300 px-2 py-1 rounded">
                          {size}
                        </span>
                      ))}
                      {product.sizes.length > 6 && (
                        <span className="text-xs text-gray-500">+{product.sizes.length - 6} more</span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-black">{product.price}</span>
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
