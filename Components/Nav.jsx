"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Truck,
  Shield,
  RotateCcw,
  Star,
  ArrowRight,
  Gift,
  Percent,
  Zap,
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistCount, setWishlistCount] = useState(5);
  const router = useRouter();

  const { getItemCount, getCartTotal } = useCart();
  const searchRef = useRef(null);
  const dropdownRefs = useRef({});

  console.log(getItemCount());

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const target = event.target;

      // Check if click is outside all dropdowns
      const isOutsideDropdowns = Object.values(dropdownRefs.current).every(
        (ref) => ref && !ref.contains(target)
      );

      if (
        isOutsideDropdowns &&
        searchRef.current &&
        !searchRef.current.contains(target)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Categories mega menu data
  const categoriesMegaMenu = [
    {
      title: "Electronics",
      items: [
        { label: "Smartphones", href: "/category/smartphones", badge: "Hot" },
        { label: "Laptops", href: "/category/laptops" },
        { label: "Tablets", href: "/category/tablets" },
        { label: "Smartwatches", href: "/category/smartwatches", isNew: true },
        { label: "Headphones", href: "/category/headphones" },
        { label: "Cameras", href: "/category/cameras" },
      ],
      featured: {
        title: "iPhone 15 Pro",
        description: "Latest flagship with titanium design",
        image: "/placeholder.svg?height=200&width=200",
        href: "/product/iphone-15-pro",
        price: "$999",
        originalPrice: "$1199",
      },
    },
    {
      title: "Fashion",
      items: [
        { label: "Men's Clothing", href: "/category/mens-clothing" },
        { label: "Women's Clothing", href: "/category/womens-clothing" },
        { label: "Shoes", href: "/category/shoes", badge: "Sale" },
        { label: "Accessories", href: "/category/accessories" },
        { label: "Bags", href: "/category/bags" },
        { label: "Jewelry", href: "/category/jewelry", isNew: true },
      ],
      featured: {
        title: "Summer Collection",
        description: "Trending styles for the season",
        image: "/placeholder.svg?height=200&width=200",
        href: "/collection/summer-2024",
        price: "From $29",
      },
    },
    {
      title: "Home & Garden",
      items: [
        { label: "Furniture", href: "/category/furniture" },
        { label: "Kitchen", href: "/category/kitchen" },
        { label: "Bedding", href: "/category/bedding" },
        { label: "Garden Tools", href: "/category/garden-tools" },
        { label: "Home Decor", href: "/category/home-decor" },
        { label: "Lighting", href: "/category/lighting" },
      ],
      featured: {
        title: "Smart Home Bundle",
        description: "Complete automation package",
        image: "/placeholder.svg?height=200&width=200",
        href: "/bundle/smart-home",
        price: "$299",
        originalPrice: "$399",
      },
    },
    {
      title: "Sports & Outdoors",
      items: [
        { label: "Fitness Equipment", href: "/category/fitness" },
        { label: "Outdoor Gear", href: "/category/outdoor" },
        { label: "Sports Apparel", href: "/category/sports-apparel" },
        { label: "Team Sports", href: "/category/team-sports" },
        { label: "Water Sports", href: "/category/water-sports" },
        { label: "Winter Sports", href: "/category/winter-sports" },
      ],
    },
  ];

  // Brands dropdown data
  const brandsDropdown = [
    {
      label: "Apple",
      href: "/brand/apple",
      description: "Premium technology products",
    },
    {
      label: "Samsung",
      href: "/brand/samsung",
      description: "Innovation for everyone",
    },
    {
      label: "Nike",
      href: "/brand/nike",
      description: "Just do it",
      badge: "Popular",
    },
    {
      label: "Adidas",
      href: "/brand/adidas",
      description: "Impossible is nothing",
    },
    {
      label: "Sony",
      href: "/brand/sony",
      description: "Entertainment & technology",
    },
    { label: "LG", href: "/brand/lg", description: "Life's good" },
  ];

  // Deals dropdown data
  const dealsDropdown = [
    {
      label: "Flash Sales",
      href: "/deals/flash-sales",
      description: "Limited time offers",
      icon: <Zap className="h-4 w-4" />,
      badge: "Hot",
    },
    {
      label: "Daily Deals",
      href: "/deals/daily",
      description: "New deals every day",
      icon: <Gift className="h-4 w-4" />,
    },
    {
      label: "Clearance",
      href: "/deals/clearance",
      description: "Up to 70% off",
      icon: <Percent className="h-4 w-4" />,
      badge: "70% Off",
    },
    {
      label: "Bundle Offers",
      href: "/deals/bundles",
      description: "Save more with bundles",
      icon: <Gift className="h-4 w-4" />,
    },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 text-white text-sm">
        <div className="max-w-8xl mx-auto  px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-3 w-3" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="hidden md:flex items-center space-x-2">
                <Mail className="h-3 w-3" />
                <span>support@store.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Truck className="h-3 w-3" />
                <span className="hidden sm:inline">Free shipping over $50</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-3 w-3" />
                <span className="hidden md:inline">Store Locator</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <div className="h-8 w-16 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">O'loy</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  Global Limited
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {/* Categories Mega Menu */}
              <div
                className="relative"
                ref={(el) => (dropdownRefs.current["categories"] = el)}
              >
                <button
                  onClick={() => toggleDropdown("categories")}
                  className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      activeDropdown === "categories" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeDropdown === "categories" && (
                  <div className="absolute top-full left-0 mt-2 w-screen max-w-6xl bg-white rounded-lg shadow-xl border z-50">
                    <div className="p-6">
                      <div className="grid grid-cols-4 gap-6">
                        {categoriesMegaMenu.map((category, index) => (
                          <div key={index}>
                            <h3 className="font-semibold text-gray-900 mb-3">
                              {category.title}
                            </h3>
                            <ul className="space-y-2">
                              {category.items.map((item, itemIndex) => (
                                <li key={itemIndex}>
                                  <Link
                                    href={item.href}
                                    className="flex items-center justify-between text-gray-600 hover:text-blue-600 transition-colors"
                                  >
                                    <span>{item.label}</span>
                                    {item.badge && (
                                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                        {item.badge}
                                      </span>
                                    )}
                                    {item.isNew && (
                                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                                        New
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            {category.featured && (
                              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <Image
                                    src={
                                      category.featured.image ||
                                      "/placeholder.svg"
                                    }
                                    alt={category.featured.title}
                                    width={60}
                                    height={60}
                                    className="rounded-lg"
                                  />
                                  <div>
                                    <h4 className="font-medium text-gray-900">
                                      {category.featured.title}
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                      {category.featured.description}
                                    </p>
                                    <div className="flex items-center space-x-2 mt-1">
                                      <span className="font-bold text-blue-600">
                                        {category.featured.price}
                                      </span>
                                      {category.featured.originalPrice && (
                                        <span className="text-sm text-gray-500 line-through">
                                          {category.featured.originalPrice}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Brands Dropdown */}
              <div
                className="relative"
                ref={(el) => (dropdownRefs.current["brands"] = el)}
              >
                <button
                  onClick={() => toggleDropdown("brands")}
                  className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  <span>Brands</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      activeDropdown === "brands" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeDropdown === "brands" && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-50">
                    <div className="p-4">
                      <div className="grid grid-cols-2 gap-2">
                        {brandsDropdown.map((brand, index) => (
                          <Link
                            key={index}
                            href={brand.href}
                            className="p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-medium text-gray-900 group-hover:text-blue-600">
                                  {brand.label}
                                </h4>
                                <p className="text-sm text-gray-600">
                                  {brand.description}
                                </p>
                              </div>
                              {brand.badge && (
                                <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                                  {brand.badge}
                                </span>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Deals Dropdown */}
              <div
                className="relative"
                ref={(el) => (dropdownRefs.current["deals"] = el)}
              >
                <button
                  onClick={() => toggleDropdown("deals")}
                  className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  <span>Deals</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      activeDropdown === "deals" ? "rotate-180" : ""
                    }`}
                  />
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                    Hot
                  </span>
                </button>

                {activeDropdown === "deals" && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border z-50">
                    <div className="p-4">
                      {dealsDropdown.map((deal, index) => (
                        <Link
                          key={index}
                          href={deal.href}
                          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                        >
                          {deal.icon && (
                            <div className="text-blue-600 group-hover:text-blue-700">
                              {deal.icon}
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-gray-900 group-hover:text-blue-600">
                                {deal.label}
                              </h4>
                              {deal.badge && (
                                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                  {deal.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">
                              {deal.description}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Regular Links */}
              <Link
                href="/new-arrivals"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                New Arrivals
              </Link>
              <Link
                href="/bestsellers"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Bestsellers
              </Link>
            </div>

            {/* Search Bar */}
            <div
              className="hidden md:flex flex-1 max-w-lg mx-8"
              ref={searchRef}
            >
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <Heart className="h-6 w-6" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {getItemCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getItemCount()}
                  </span>
                )}
              </Link>

              {/* User Account */}
              <div
                className="relative"
                ref={(el) => (dropdownRefs.current["account"] = el)}
              >
                <button
                  onClick={() => toggleDropdown("account")}
                  className="p-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <User className="h-6 w-6" />
                </button>

                {activeDropdown === "account" && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border z-50">
                    <div className="p-4">
                      <div className="border-b pb-3 mb-3">
                        <p className="font-medium text-gray-900">
                          Welcome back!
                        </p>
                        <p className="text-sm text-gray-600">
                          oloyedeolaniyi22@gmail.com
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Link
                          href="/account"
                          className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          My Account
                        </Link>
                        <Link
                          href="/orders"
                          className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          Order History
                        </Link>
                        <Link
                          href="/settings"
                          className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          Settings
                        </Link>
                        <hr className="my-2" />
                        <button className="block w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                <Link
                  href="/categories"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  All Categories
                </Link>
                <Link
                  href="/brands"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Brands
                </Link>
                <Link
                  href="/deals"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Deals & Offers
                </Link>
                <Link
                  href="/new-arrivals"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  New Arrivals
                </Link>
                <Link
                  href="/bestsellers"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Bestsellers
                </Link>
              </div>

              {/* Mobile Account Section */}
              <div className="border-t pt-4">
                <div className="space-y-2">
                  <Link
                    href="/account"
                    className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/wishlist"
                    className="flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <span>Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  <Link
                    href="/cart"
                    className="flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <span>Shopping Cart</span>
                    {getItemCount() > 0 && (
                      <span className="bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {getItemCount()}
                      </span>
                    )}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Trust Badges Bar */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center space-x-8 py-3">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Truck className="h-4 w-4 text-green-600" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Shield className="h-4 w-4 text-blue-600" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <RotateCcw className="h-4 w-4 text-orange-600" />
              <span>Easy Returns</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Star className="h-4 w-4 text-yellow-600" />
              <span>5-Star Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Nav;
