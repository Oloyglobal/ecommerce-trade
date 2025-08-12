
import Image from "next/image"

export default function LaptopsPage() {
  const laptops = [
    {
      id: 1,
      name: 'MacBook Pro 16 2024"',
      price: "$2,399",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750572372/mackbook_mxtnrh.webp",
      rating: 4.9,
      reviews: 850,
      specs: ["M3 Pro Chip", "18GB RAM", "512GB SSD"],
    },
    {
      id: 2,
      name: 'MacBook Pro 14 2023"',
      price: "$2,000",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750572286/dlxmedia-hu-UkpTGYox6RM-unsplash_i4gtky.jpg",
      rating: 4.2,
      reviews: 750,
      specs: ["M2 Pro Chip", "18GB RAM", "512GB SSD"],
    },
    {
      id: 3,
      name: 'MacBook Pro 13 2022"',
      price: "$1,500",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750572285/maxim-hopman-Hin-rzhOdWs-unsplash_pocvit.jpg",
      rating: 4.0,
      reviews: 700,
      specs: ["M1 Pro Chip", "18GB RAM", "512GB SSD"],
    },
    {
      id: 4,
      name: 'MacBook Pro 13 2021"',
      price: "$1,500",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750572276/ab-fhmRqhD_dYg-unsplash_pdqysv.jpg",
      rating: 4.6,
      reviews: 950,
      specs: ["M2 Pro Chip", "18GB RAM", "512GB SSD"],
    },
    {
      id: 5,
      name: 'MacBook Pro 13 2020"',
      price: "$1,300",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750573665/mackbook20_zor2bq.webp",
      rating: 4.4,
      reviews: 250,
      specs: ["M1 Pro Chip", "18GB RAM", "512GB SSD"],
    },
    {
      id: 6,
      name: 'MacBook Air 13 2023"',
      price: "$1,900",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750573886/mackAir2024_trkgle.webp",
      rating: 3.9,
      reviews: 950,
      specs: ["M2 Pro Chip", "18GB RAM", "512GB SSD"],
    },
    {
      id: 7,
      name: 'MacBook Air  2022"',
      price: "$1,600",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750573884/mackAir_2022_kxanp2.webp",
      rating: 4.7,
      reviews: 650,
      specs: ["M2 Pro Chip", "16GB RAM", "512GB SSD"],
    },
    {
      id: 8,
      name: 'MacBook Air 14 2021"',
      price: "$1,200",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750573885/mackbook_Air_2020_qykwmo.webp",
      rating: 2.9,
      reviews: 570,
      specs: ["M1 Pro Chip", "16GB RAM", "512GB SSD"],
    },
    {
      id: 10,
      name: "Dell XPS 13 2023",
      price: "$1,299",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750576276/XPS-13-Plus-Top-Down-2_s42dzu.jpg",
      rating: 4.7,
      reviews: 650,
      specs: ["Intel i7", "16GB RAM", "512GB SSD"],
    },
    {
      id: 11,
      name: "Dell XPS 13 2022",
      price: "$1,100",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750574282/05-dell-xps-13_kztcoo.webp",
      rating: 3.7,
      reviews: 750,
      specs: ["Intel i7", "16GB RAM", "512GB SSD"],
    },
    {
      id: 12,
      name: "Dell XPS 12 2020",
      price: "$1,050",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750574272/Gear-Dell-XPS-13-2021_hckwwd.webp",
      rating: 3.7,
      reviews: 750,
      specs: ["Intel i7", "16GB RAM", "512GB SSD"],
    },
    {
      id: 13,
      name: "Dell XPS 13 2019",
      price: "$1,000",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750574305/dell-xps-13-2022-a_umed9r.webp",
      rating: 4.3,
      reviews: 950,
      specs: ["Intel i7", "16GB RAM", "512GB SSD"],
    },
    {
      id: 14,
      name: "NEW HP Envy x360 15-es2026nr Convertible 15 Laptop i7-1260P ",
      price: "$1,099",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750576827/hp_2023_ndjqoc.webp",
      rating: 4.4,
      reviews: 420,
      specs: ["Intel i7", "16GB RAM", "1TB SSD"],
    },
    {
      id: 15,
      name: "HP Spectre x360 14 2.8K OLED 2-in-1 Ultra 7  Nightfall Black",
      price: "$1,040",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750576641/hp_2024_g93hho.webp",
      rating: 4.2,
      reviews: 520,
      specs: ["Intel i7", "16GB RAM", "512GB SSD"],
    },
    {
      id: 16,
      name: "HP 15.6 HD Intel Core i7-1355U 3.7 GHz  Win 11H Black",
      price: "$950",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750577045/hp_2022_nw9gaj.webp",
      rating: 4.3,
      reviews: 320,
      specs: ["Intel i7", "16GB RAM", "1TB SSD"],
    },
    {
      id: 17,
      name: "HP Envy X360 M Convertible 15m-ee0023dx 15.6 FHD Touchscreen Laptop",
      price: "$800",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750577315/hp_2018_cm4wto.webp",
      rating: 3.6,
      reviews: 320,
      specs: ["Intel i6", "16GB RAM", "256GB SSD"],
    },
    {
      id: 18,
      name: "HP ZBook Fury WORKSTATION I7 LIST - I9 - NVIDIA RTX ",
      price: "$1,399",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750599820/hp_work_station_ec0taa.webp",
      rating: 4.6,
      reviews: 420,
      specs: ["Intel i7", "64GB RAM", "1TB SSD"],
    },
    {
      id: 20,
      name: "Lenovo thinkpad X1 Carbon Gen 12 LTE Ultra 7  WUXGA 4-Y-WRT",
      price: "$1,599",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750599963/lenovo33_madq7b.webp",
      rating: 4.8,
      reviews: 380,
      specs: ["Intel i7", "32GB RAM", "1TB SSD"],
    },
    {
      id: 21,
      name: "Lenovo ThinkPad X1 2-in-1 Gen 9 Touch Ultra 5 125U  win11P 2Y Warranty",
      price: "$800",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750600270/lenovo56_xtqek8.webp",
      rating: 4.8,
      reviews: 380,
      specs: ["Intel i7", "16B RAM", "512GB SSD"],
    },
    {
      id: 22,
      name: "Lenovo ThinkPad X1 Fold 16 Gen 1 16.3 OLED Touch Intel i7-1250U  SSD",
      price: "$1,400",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750600247/lenovo_new_li6duh.webp",
      rating: 4.8,
      reviews: 380,
      specs: ["Intel i7", "16GB RAM", "512Gb SSD"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
     

      <div className="bg-gradient-to-r from-gray-800 to-gray-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Laptops</h1>
          <p className="text-xl">Professional laptops for work, gaming, and creativity</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {laptops.map((laptop) => (
            <div
              key={laptop.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <Image
                src={laptop.image || "/placeholder.svg"}
                alt={laptop.name}
                width={300}
                height={300}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{laptop.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">{"★".repeat(Math.floor(laptop.rating))}</div>
                  <span className="text-gray-600 text-sm ml-2">({laptop.reviews})</span>
                </div>
                <ul className="text-sm text-gray-600 mb-4">
                  {laptop.specs.map((spec, index) => (
                    <li key={index}>• {spec}</li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">{laptop.price}</span>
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
