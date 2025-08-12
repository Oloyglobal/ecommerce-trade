
import Image from "next/image"

export default function SonyPage() {
  const sonyProducts = [
    {
      id: 1,
      name: "",
      category: "Audio",
      price: "$269",
      originalPrice: "$329",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750678742/sony3_exyo7x.webp",
      rating: 4.9,
      reviews: 1250,
      badge: "Best Seller",
      features: ["Industry-leading ANC", "30hr Battery", "Hi-Res Audio"],
      colors: ["Black", "Silver"],
    },
    {
      id: 2,
      name: "Sony WH-1000XM5 Wireless Industry Leading Noise Canceling Headphones, Black",
      category: "Audio",
      price: "$399",
      originalPrice: "$449",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750678527/sony_headset_s13o5b.webp",
      rating: 4.8,
      reviews: 4250,
      badge: "Best Seller",
      features: ["Industry-leading ANC", "30hr Battery", "Hi-Res Audio"],
      colors: ["Black", "Silver"],
    },
    {
      id: 3,
      name: "SONY WH-1000XM5 Wireless Noise-Canceling Over-the-Ear Headphones - Black",
      category: "Audio",
      price: "$176",
      originalPrice: "$249",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750678660/sony2_uvrvi0.webp",
      rating: 4.8,
      reviews: 1250,
      badge: "Best Seller",
      features: ["Industry-leading ANC", "30hr Battery", "Hi-Res Audio"],
      colors: ["Black", "Silver"],
    },
    {
      id: 4,
      name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black NEW",
      category: "Audio",
      price: "$176",
      originalPrice: "$249",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750678742/sony3_exyo7x.webp",
      rating: 4.8,
      reviews: 2250,
      badge: "Best Seller",
      features: ["Industry-leading ANC", "30hr Battery", "Hi-Res Audio"],
      colors: ["Black", "Silver"],
    },
    {
      id: 5,
      name: "PlayStation 5 Slim Digital Edition Console (30th Anniversary Gray PS5 Classic)",
      category: "Gaming",
      price: "$979",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750684449/playstation_tq3lxj.webp",
      rating: 4.6,
      reviews: 9150,
      badge: "Hot",
      features: ["4K Gaming", "Ray Tracing", "SSD Storage"],
      colors: ["gray"],
    },
    {
      id: 6,
      name: "Sony PlayStation 4 Pro 2TB 500 Milion Limited Edition Console - Blue",
      category: "Gaming",
      price: "$699",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750685464/playstation_4_dzsxiv.webp",
      rating: 4.9,
      reviews: 7950,
      badge: "Hot",
      features: ["4K Gaming", "Ray Tracing", "SSD Storage"],
      colors: ["black"],
    },
    {
      id: 7,
      name: "Sony PlayStation 3 Slim PS3 320GB Black W/ Box & Game Lot Works - ORIGINAL OWNER",
      category: "Gaming",
      price: "$499",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750685649/plastion_3_lnexux.webp",
      rating: 4.2,
      reviews: 6950,
      badge: "Hot",
      features: ["3K Gaming", "Ray Tracing", "SSD Storage"],
      colors: ["black"],
    },
    {
      id: 8,
      name: "Guaranteed PlayStation 2 PS2 Game Console + Wireless Controllers + US SellerUS $174.99",
      category: "Gaming",
      price: "$199",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750685877/ps2_xiaxau.webp",
      rating: 3.9,
      reviews: 4950,
      badge: "Hot",
      features: ["3k Gaming", "Ray Tracing", "SSD Storage"],
      colors: ["black"],
    },
   
    {
      id: 4,
      name: 'Samsung 65" Q9 QLED Smart 4K UHD TV    ',
      category: "TVs",
      price: "$1,799",
      originalPrice: "$1,999",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 2150,
      badge: "Sale",
      features: ["4K HDR", "Google TV", "XR Processor"],
      colors: ["Black"],
    },
    {
      id: 5,
      name: "WF-1000XM4 Earbuds",
      category: "Audio",
      price: "$279",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 4250,
      features: ["True Wireless", "ANC", "8hr + 16hr Case"],
      colors: ["Black", "Silver"],
    },
    {
      id: 6,
      name: "Sony Singapore Alpha 7 IV full-frame hybrid camera | A7M4 | A7 IV",
      category: "Cameras",
      price: "$3,200",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750686202/camera1_rjrcgy.webp",
      rating: 4.8,
      reviews: 450,
      badge: "Cinema",
      features: ["Full-Frame 4K", "S-Cinetone", "Dual Base ISO"],
      colors: ["Black"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
  
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mr-6">
              <span className="text-2xl font-bold text-black">SONY</span>
            </div>
            <div>
              <h1 className="text-5xl font-bold mb-2">Sony</h1>
              <p className="text-xl text-gray-300">Be Moved</p>
            </div>
          </div>
          <p className="text-lg max-w-3xl">
            Experience Sony's world-class entertainment and technology products. From industry-leading headphones and
            cameras to PlayStation gaming and premium TVs, discover innovation that moves you.
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Sony Products</h2>
          <div className="flex space-x-4">
            <select className="px-4 py-2 border rounded-lg">
              <option>All Categories</option>
              <option>Audio</option>
              <option>Gaming</option>
              <option>Cameras</option>
              <option>TVs</option>
              <option>Mobile</option>
            </select>
            <select className="px-4 py-2 border rounded-lg">
              <option>Sort by Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
              <option>Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sonyProducts.map((product) => (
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
                      product.badge === "Best Seller"
                        ? "bg-yellow-500 text-black"
                        : product.badge === "Hot"
                          ? "bg-red-500 text-white"
                          : product.badge === "Sale"
                            ? "bg-green-500 text-white"
                            : product.badge === "Professional"
                              ? "bg-purple-500 text-white"
                              : product.badge === "Cinema"
                                ? "bg-blue-500 text-white"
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
