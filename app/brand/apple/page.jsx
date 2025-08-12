"use client";
import ProductCard from "@/Components/product-card";
import { useCart } from "@/contexts/CartContext";
import Image from "next/image";

export default function Apple() {
  const appleProducts = [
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
      name: 'iPhone Xr "',
      category: "Smartphones",
      price: "250,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750160712/s-l1600_kawzoe.webp",
      rating: 4.9,
    },
    {
      id: 3,
      name: "iphone Xs Max",
      category: "smartphones",
      price: "300,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750255806/01-iphone-xs-max_kwzbus.webp",
      rating: 4.7,
    },
    {
      id: 4,
      name: "iphone 11 ",
      category: "Smartphones",
      price: "320,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750255807/Apple_iphone_11-rosette-family-lineup-091019_big.jpg.large_jg7edc.jpg",
      rating: 4.6,
    },
    {
      id: 5,
      name: "iPhone 12",
      category: "Smartphones",
      price: "420,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750255807/apple_iphone-12_2-up_geo_10132020_inline.jpg.large_vdtu69.jpg",
      rating: 4.6,
    },
    {
      id: 6,
      name: "iPhone 12 pro",
      category: "Smartphones",
      price: "490,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750255809/apple-iphone-12-pro-max-1_wltgma.jpg",
      rating: 4.6,
    },

    {
      id: 7,
      name: "iPhone 13",
      category: "Smartphones",
      price: "550,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750257478/apple-iphone-13-pro-max-1_kzvxtx.jpg",
      rating: 4.5,
    },
    {
      id: 8,
      name: "iPhone 14 pro max",
      category: "Smartphones",
      price: "900,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750257647/iphone_14_pro_max_zxf7xl.jpg",
      rating: 4.5,
    },
    {
      id: 9,
      name: "iPhone 15 pro max",
      category: "Smartphones",
      price: "1100,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750258013/iphone_15_pro_max_hxpqhw.webp",
      rating: 4.5,
    },
    {
      id: 10,
      name: "iPhone 16 pro max",
      category: "Smartphones",
      price: "2,000,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750258997/iPhone16Pro_Max__AmyDavies_06_drt4rn.webp",
      rating: 4.4,
    },

    {
      id: 11,
      name: "iPad Pro",
      category: "Tablets",
      price: "950,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750259619/braeburnpro-70_abyyap.webp",
      rating: 4.8,
    },
    {
      id: 12,
      name: "New 14-inch iPad Pro tipped for powerful M3 Pro chip",
      category: "Tablets",
      price: "1,950,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750259770/ipad_pro_14_m3_lcv7jb.jpg",
      rating: 4.8,
    },

    {
      id: 13,
      name: "MacBook Air (M1, 2020)",
      category: "Laptops",
      price: "1000,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750259244/mackbook_Air_wcrnur.webp",
      rating: 4.7,
    },

    {
      id: 14,
      name: "MacBook Pro (M3, 2024)",
      category: "Laptops",
      price: "3,200,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750261740/m_pro_zvu3tx.webp",
      rating: 4.8,
    },
    {
      id: 15,
      name: "Apple Watch Series 7 40MM ",
      category: "Wearables",
      price: "900,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750262314/iwatch_8mmm_m7mkpy.jpg",
      rating: 4.6,
    },
    {
      id: 16,
      name: "Apple Watch Series 8 45MM ",
      category: "Wearables",
      price: "1,100,000",
      image:
        "https://res.cloudinary.com/dlb3doese/image/upload/v1750262621/apple-watch-se-review-4968_ddgvev.webp",
      rating: 4.6,
    },
  ];

  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl font-bold text-black">🍎</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Apple</h1>
              <p className="text-xl">Think Different</p>
            </div>
          </div>
          <p className="text-lg">
            Discover the latest Apple products with innovative technology and
            premium design
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {appleProducts.map((product) => (
            // <div
            //   key={product.id}
            //   className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            // >
            //   <Image
            //     src={product.image || "https://res.cloudinary.com/dlb3doese/image/upload/v1750073475/kenny-eliason-Pvx24X1uiq4-unsplash_nmh95a.jpg"}
            //     alt={product.name}
            //     width={300}
            //     height={300}
            //     className="w-full h-64 object-cover"
            //   />
            //   <div className="p-4">
            //     <span className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</span>
            //     <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
            //     <div className="flex items-center mb-4">
            //       <div className="flex text-yellow-400">{"★".repeat(Math.floor(product.rating))}</div>
            //       <span className="text-gray-600 text-sm ml-2">({product.rating})</span>
            //     </div>
            //     <div className="flex items-center justify-between">
            //       <span className="text-2xl font-bold text-blue-950/80">${product.price}</span>
            //       <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            //         Add to Cart
            //       </button>
            //     </div>
            //   </div>
            // </div>

            <ProductCard product={product} key={product.id} categories={[]} />
          ))}
        </div>
      </div>
    </div>
  );
}
