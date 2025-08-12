
import Image from "next/image"

export default function SmartphonesPage() {
  const smartphones = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: "$999",
      originalPrice: "$1199",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 1250,
      badge: "Hot",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      price: "$899",
      originalPrice: "$1099",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 980,
      badge: "New",
    },
    {
      id: 3,
      name: "Google Pixel 9 Pro 256GB - Unlocked - (GR83Y) - Hazel - New Sealed",
      price: "$699",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750658777/pixel_uad9oh.webp",
      rating: 4.6,
      reviews: 750,
    },
    {
      id: 4,
      name: "Google Pixel 8a 128GB 256GB OLED 120Hz Display HDR Android Unlocked - Brand New",
      price: "$599",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750659410/pixel_8_qjp8aw.webp",
      rating: 4.3,
      reviews: 650,
    },
    {
      id: 5,
      name: "Google Pixel 7 pro - White - 256GB Storage - Unlocked - Please READ!",
      price: "$399",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750659535/pixel_7_vesrek.webp",
      rating: 4.1,
      reviews: 530,
    },
    {
      id: 6,
      name: "Brand New Google Pixel 9 Pro XL 5G 256GB 512GB/1TB - AU Seller",
      price: "$899",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750660499/pixel_9_xl_tnl7vm.webp",
      rating: 4.7,
      reviews: 950,
    },
    {
      id: 4,
      name: "OnePlus 12 5G Dual Sim LTPO 16GB RAM 512GB ROM Snapdragon8Gen3 50MP Smartphone",
      price: "$799",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750660765/one_plus_fqm8m3.webp",
      rating: 4.5,
      reviews: 620,
    },
    {
      id: 4,
      name: "OnePlus 11 5G Global Version 256/512GB Snapdragon 8 Gen 2 120Hz Display 5000mAh",
      price: "$420",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 620,
    },
    {
      id: 4,
      name: "OnePlus 12",
      price: "$799",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 620,
    },
    {
      id: 4,
      name: "OnePlus 12",
      price: "$799",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 620,
    },
    {
      id: 4,
      name: "OnePlus 12",
      price: "$799",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 620,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50" data-aos="fade-up">
     

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Smartphones</h1>
          <p className="text-xl">Discover the latest smartphones with cutting-edge technology</p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          <select className="px-4 py-2 border rounded-lg">
            <option>All Brands</option>
            <option>Apple</option>
            <option>Samsung</option>
            <option>Google</option>
            <option>OnePlus</option>
          </select>
          <select className="px-4 py-2 border rounded-lg">
            <option>Price Range</option>
            <option>Under $500</option>
            <option>$500 - $800</option>
            <option>$800 - $1000</option>
            <option>Over $1000</option>
          </select>
          <select className="px-4 py-2 border rounded-lg">
            <option>Sort By</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating</option>
            <option>Newest</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" >
          {smartphones.map((phone) => (
            <div
              key={phone.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative">
                <Image
                  src={phone.image || "/placeholder.svg"}
                  alt={phone.name}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                {phone.badge && (
                  <span
                    className={`absolute top-2 left-2 px-2 py-1 text-xs font-bold rounded-full ${
                      phone.badge === "Hot" ? "bg-red-500 text-white" : "bg-green-500 text-white"
                    }`}
                  >
                    {phone.badge}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{phone.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">{"★".repeat(Math.floor(phone.rating))}</div>
                  <span className="text-gray-600 text-sm ml-2">({phone.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">{phone.price}</span>
                    {phone.originalPrice && (
                      <span className="text-gray-500 line-through ml-2">{phone.originalPrice}</span>
                    )}
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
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
