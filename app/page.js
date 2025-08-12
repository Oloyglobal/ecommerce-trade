"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import AOS from 'aos';
import 'aos/dist/aos.css';

import {
  Star,
  ShoppingCart,
  Heart,
  Eye,
  Truck,
  Shield,
  RotateCcw,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Users,
  Award,
  Zap,
} from "lucide-react"

const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [featuredProductIndex, setFeaturedProductIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 30,
    seconds: 45,
  })

  // Hero slider data
  const heroSlides = [
    {
      id: 1,
      title: "Summer Sale Extravaganza ",
      subtitle: "Up to 70% Off on Electronics",
      description: "Discover amazing deals on smartphones, laptops, and more",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750189399/istockphoto-478327472-612x612_hlhsdd.webp",
      buttonText: "Shop Electronics",
      buttonLink: "/category/electronics",
      bgColor: "from-blue-600 to-purple-700",
    },
    {
      id: 2,
      title: "Fashion Forward ",
      subtitle: "New Collection Arrived",
      description: "Trendy styles for every season and occasion",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750189659/prayag-zsFix0foHT0-unsplash_aen21d.jpg",
      buttonText: "Explore Fashion",
      buttonLink: "/category/fashion",
      bgColor: "from-pink-500 to-rose-600",
    },
    {
      id: 3,
      title: "Home & Garden",
      subtitle: "Transform Your Space",
      description: "Beautiful furniture and decor for your dream home",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750190158/fast-ink-i61b75SYHRw-unsplash_ehrwuo.svg",
      buttonText: "Shop Home",
      buttonLink: "/category/home-garden",
      bgColor: "from-green-500 to-teal-600",
    },
  ]

  // Auto-slide for hero section
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 3000) 

    return () => clearInterval(interval)
  }, [heroSlides.length])

  // Featured categories
  const categories = [
    {
      name: "Electronics",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750584141/electronic_rnw4ut.webp",
      link: "/category/electronics",
      itemCount: "2,500+ items",
    },
    {
      name: "Fashion",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750584288/fashion_vyd9or.webp",
      link: "/category/fashion",
      itemCount: "5,000+ items",
    },
    {
      name: "Home & Garden ",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750584449/home_and_garden_2_saagbv.webp",
      link: "/category/home-garden",
      itemCount: "1,800+ items",
    },
    {
      name: "Sports",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750584619/sport_ll1xop.webp",
      link: "/category/sports",
      itemCount: "3,200+ items",
    },
    {
      name: "Books",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750584706/books_oy49wl.webp",
      link: "/category/books",
      itemCount: "10,000+ items",
    },
    {
      name: "Health & Beauty",
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750584803/health_ssp8bz.webp",
      link: "/category/health",
      itemCount: "2,800+ items",
    },
  ]

  // Featured products
  const featuredProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 1199,
      originalPrice: 1299,
      rating: 4.8,
      reviews: 2847,
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750258013/iphone_15_pro_max_hxpqhw.webp",
      badge: "Best Seller",
      colors: ["#000000", "#0066CC", "#8B4513", "#FFD700"],
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      brand: "Samsung",
      price: 1099,
      originalPrice: 1199,
      rating: 4.7,
      reviews: 1923,
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750583723/s-l1600_1_umpw41.webp",
      badge: "New Arrival",
      colors: ["#000000", "#800080", "#008000", "#FFA500"],
    },
    {
      id: 3,
      name: "MacBook Air M3",
      brand: "Apple",
      price: 1299,
      originalPrice: 1399,
      rating: 4.9,
      reviews: 3456,
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750573884/mackAir_2022_kxanp2.webp",
      badge: "Editor's Choice",
      colors: ["#C0C0C0", "#FFD700", "#000000"],
    },
    {
      id: 4,
      name: "Sony WH-1000XM5",
      brand: "Sony",
      price: 349,
      originalPrice: 399,
      rating: 4.6,
      reviews: 1567,
      image: "https://res.cloudinary.com/dlb3doese/image/upload/v1750583837/sony_hfxj6o.webp",
      badge: "Top Rated",
      colors: ["#000000", "#FFFFFF", "#C0C0C0"],
    },
  ]

  // Popular brands
  const brands = [
    { name: "Apple", logo: "/placeholder.svg?height=80&width=120", link: "/brand/apple" },
    { name: "Samsung", logo: "/placeholder.svg?height=80&width=120", link: "/brand/samsung" },
    { name: "Nike", logo: "/placeholder.svg?height=80&width=120", link: "/brand/nike" },
    { name: "Adidas", logo: "/placeholder.svg?height=80&width=120", link: "/brand/adidas" },
    { name: "Sony", logo: "/placeholder.svg?height=80&width=120", link: "/brand/sony" },
    { name: "LG", logo: "/placeholder.svg?height=80&width=120", link: "/brand/lg" },
  ]

  // Customer testimonials
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "/placeholder.svg?height=60&width=60",
      rating: 5,
      comment: "Amazing shopping experience! Fast delivery and excellent customer service.",
      product: "iPhone 15 Pro",
    },
    {
      id: 2,
      name: "Mike Chen",
      avatar: "/placeholder.svg?height=60&width=60",
      rating: 5,
      comment: "Great prices and authentic products. Highly recommend ShopHub!",
      product: "Samsung Galaxy Watch",
    },
    {
      id: 3,
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=60&width=60",
      rating: 4,
      comment: "Love the variety of products and easy return policy.",
      product: "Nike Air Max",
    },
  ]

  // Trust features
  const trustFeatures = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "On orders over $50",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "100% protected transactions",
    },
    {
      icon: RotateCcw,
      title: "Easy Returns",
      description: "30-day return policy",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Always here to help",
    },
  ]


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    // Auto-slide will continue from this new position
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    // Auto-slide will continue from this new position
  }

  const nextFeaturedProduct = () => {
    setFeaturedProductIndex((prev) => (prev + 1) % featuredProducts.length)
  }

  const prevFeaturedProduct = () => {
    setFeaturedProductIndex((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length)
  }
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration (optional)
      once: true,     // Whether animation should happen only once (optional)
    });
  }, []);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
    

      {/* Hero Section with Slider */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className={`h-full bg-gradient-to-r ${slide.bgColor} flex items-center`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className="text-white">
                    <h1 className="text-5xl lg:text-6xl font-bold mb-4">{slide.title}</h1>
                    <h2 className="text-2xl lg:text-3xl mb-4 text-gray-100">{slide.subtitle}</h2>
                    <p className="text-xl mb-8 text-gray-200">{slide.description}</p>
                    <Link
                      href={slide.buttonLink}
                      className="inline-flex items-center bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
                    >
                      {slide.buttonText}
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Link>
                  </div>
                  <div className="hidden lg:block">
                    <Image
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.title}
                      width={600}
                      height={400}
                      className="rounded-lg shadow-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slider Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Trust Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">⚡ Flash Sale</h2>
            <p className="text-xl mb-8">Limited time offers - Don't miss out!</p>

            {/* Countdown Timer */}
            <div className="flex justify-center space-x-4 mb-8">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="bg-white/20 backdrop-blur-sm rounded-lg p-4 min-w-[80px]">
                  <div className="text-3xl font-bold">{value.toString().padStart(2, "0")}</div>
                  <div className="text-sm uppercase">{unit}</div>
                </div>
              ))}
            </div>

            <Link
              href="/deals/flash-sales"
              className="inline-flex items-center bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Shop Flash Sale
              <Zap className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-gray-50"  data-aos="fade-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-xl text-gray-600">Discover our wide range of products</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                href={category.link}
                className="group bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    width={120}
                    height={120}
                    className="mx-auto rounded-lg group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.itemCount}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
              <p className="text-xl text-gray-600">Hand-picked favorites just for you</p>
            </div>
            <div className="flex space-x-2">
              <button onClick={prevFeaturedProduct} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={nextFeaturedProduct} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="relative">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50">
                      <Heart className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-sm text-gray-500 mb-1">{product.brand}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>

                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
                  </div>

                  <div className="flex items-center mb-3">
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through ml-2">${product.originalPrice}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex space-x-1">
                      {product.colors.map((color, colorIndex) => (
                        <div
                          key={colorIndex}
                          className="w-6 h-6 rounded-full border-2 border-gray-300"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      <Eye className="h-4 w-4 inline mr-1" />
                      Quick View
                    </button>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              View All Products
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Brands */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Brands</h2>
            <p className="text-xl text-gray-600">Shop from your favorite brands</p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {brands.map((brand, index) => (
              <Link
                key={index}
                href={brand.link}
                className="bg-white p-6 rounded-lg hover:shadow-md transition-shadow flex items-center justify-center"
              >
                <Image
                  src={brand.logo || "/placeholder.svg"}
                  alt={brand.name}
                  width={120}
                  height={80}
                  className="max-w-full h-auto opacity-70 hover:opacity-100 transition-opacity"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Real reviews from real customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <div className="flex items-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mb-2">"{testimonial.comment}"</p>
                <p className="text-sm text-gray-500">Purchased: {testimonial.product}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center mb-4">
                <Users className="h-12 w-12" />
              </div>
              <div className="text-4xl font-bold mb-2">1M+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div>
              <div className="flex items-center justify-center mb-4">
                <ShoppingCart className="h-12 w-12" />
              </div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-blue-100">Products Sold</div>
            </div>
            <div>
              <div className="flex items-center justify-center mb-4">
                <Award className="h-12 w-12" />
              </div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-blue-100">Satisfaction Rate</div>
            </div>
            <div>
              <div className="flex items-center justify-center mb-4">
                <Truck className="h-12 w-12" />
              </div>
              <div className="text-4xl font-bold mb-2">24h</div>
              <div className="text-blue-100">Fast Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8">Subscribe to our newsletter for exclusive deals and new arrivals</p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 px-6 py-3 rounded-r-lg hover:bg-blue-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    
    </div>
  )
}

export default LandingPage
