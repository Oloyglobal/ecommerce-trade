"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Mail, Phone, MapPin, Clock, Shield, Truck, RotateCcw, Star, ChevronUp, Send } from 'lucide-react'

const EcommerceFooter = () => {
  const [email, setEmail] = useState("")
  const [isNewsletterSubmitted, setIsNewsletterSubmitted] = useState(false)
  const [expandedSection, setExpandedSection] = useState(null)

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setIsNewsletterSubmitted(true)
      setEmail("")
      setTimeout(() => setIsNewsletterSubmitted(false), 3000)
    }
  }

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  const footerSections = [
    {
      id: "shop",
      title: "Shop",
      links: [
        { label: "All Categories", href: "/categories" },
        { label: "Electronics", href: "/category/electronics" },
        { label: "Fashion", href: "/category/fashion" },
        { label: "Home & Garden", href: "/category/home-garden" },
        { label: "Sports & Outdoors", href: "/category/sports" },
        { label: "Books & Media", href: "/category/books" },
        { label: "Health & Beauty", href: "/category/health" },
        { label: "Automotive", href: "/category/automotive" },
      ],
    },
    {
      id: "customer-service",
      title: "Customer Service",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "Help Center", href: "/help" },
        { label: "Track Your Order", href: "/track-order" },
        { label: "Returns & Exchanges", href: "/returns" },
        { label: "Shipping Information", href: "/shipping" },
        { label: "Size Guide", href: "/size-guide" },
        { label: "Product Care", href: "/product-care" },
        { label: "Warranty", href: "/warranty" },
      ],
    },
    {
      id: "account",
      title: "My Account",
      links: [
        { label: "Sign In", href: "/login" },
        { label: "Create Account", href: "/register" },
        { label: "My Orders", href: "/account/orders" },
        { label: "My Wishlist", href: "/wishlist" },
        { label: "Account Settings", href: "/account/settings" },
        { label: "Address Book", href: "/account/addresses" },
        { label: "Payment Methods", href: "/account/payment" },
        { label: "Order History", href: "/account/history" },
      ],
    },
    {
      id: "company",
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Press", href: "/press" },
        { label: "Investor Relations", href: "/investors" },
        { label: "Corporate Responsibility", href: "/responsibility" },
        { label: "Sustainability", href: "/sustainability" },
        { label: "Store Locator", href: "/stores" },
        { label: "Affiliate Program", href: "/affiliates" },
      ],
    },
  ]

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/shophub", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/shophub", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com/shophub", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/shophub", label: "YouTube" },
    { icon: Linkedin, href: "https://linkedin.com/company/shophub", label: "LinkedIn" },
  ]

  const paymentMethods = [
    { name: "Visa", image: "/placeholder.svg?height=30&width=50" },
    { name: "Mastercard", image: "/placeholder.svg?height=30&width=50" },
    { name: "American Express", image: "/placeholder.svg?height=30&width=50" },
    { name: "PayPal", image: "/placeholder.svg?height=30&width=50" },
    { name: "Apple Pay", image: "/placeholder.svg?height=30&width=50" },
    { name: "Google Pay", image: "/placeholder.svg?height=30&width=50" },
  ]

  const trustBadges = [
    { icon: Shield, text: "Secure Shopping", description: "SSL Encrypted" },
    { icon: Truck, text: "Free Shipping", description: "Orders over $50" },
    { icon: RotateCcw, text: "Easy Returns", description: "30-day policy" },
    { icon: Star, text: "5-Star Service", description: "Rated by customers" },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Stay in the Loop</h3>
              <p className="text-blue-100">
                Get the latest deals, new arrivals, and exclusive offers delivered to your inbox.
              </p>
            </div>
            <div className="w-full md:w-auto">
              {isNewsletterSubmitted ? (
                <div className="flex items-center justify-center bg-green-500 text-white px-6 py-3 rounded-lg">
                  <span className="mr-2">✓</span>
                  Thank you for subscribing!
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold flex items-center justify-center"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center space-x-3 text-center md:text-left">
                <div className="flex-shrink-0">
                  <badge.icon className="h-8 w-8 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{badge.text}</h4>
                  <p className="text-gray-400 text-xs">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="h-10 w-16 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">O'loy</span>
              </div>
              <span className="text-xl font-bold">Global Limited </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted online marketplace for quality products at unbeatable prices. Shop with confidence and enjoy
              exceptional customer service.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-sm">support@shophub.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-sm">123 Commerce St, City, State 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-blue-400" />
                <span className="text-sm">Mon-Fri: 9AM-6PM EST</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Links - Desktop */}
          <div className="hidden md:grid md:grid-cols-4 lg:col-span-4 gap-8">
            {footerSections.map((section) => (
              <div key={section.id}>
                <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Footer Links - Mobile (Collapsible) */}
          <div className="md:hidden lg:col-span-4 space-y-4">
            {footerSections.map((section) => (
              <div key={section.id} className="border-b border-gray-800 pb-4">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <h3 className="font-semibold text-lg">{section.title}</h3>
                  <ChevronUp
                    className={`h-5 w-5 transition-transform ${expandedSection === section.id ? "rotate-180" : ""}`}
                  />
                </button>
                {expandedSection === section.id && (
                  <ul className="mt-4 space-y-2">
                    {section.links.map((link, index) => (
                      <li key={index}>
                        <Link
                          href={link.href}
                          className="text-gray-400 hover:text-white transition-colors text-sm block py-1"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">We Accept:</span>
              <div className="flex items-center space-x-2">
                {paymentMethods.map((method, index) => (
                  <div
                    key={index}
                    className="bg-white rounded p-1 flex items-center justify-center"
                    style={{ minWidth: "50px", height: "30px" }}
                  >
                    <Image
                      src={method.image || "/placeholder.svg"}
                      alt={method.name}
                      width={40}
                      height={25}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Security Badge */}
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="text-sm text-gray-400">SSL Secured</span>
            </div>
          </div>

          {/* Copyright and Legal Links */}
          <div className="mt-6 pt-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">© {new Date().getFullYear()} ShopHub. All rights reserved.</p>
            </div>

            <div className="flex flex-wrap items-center justify-center space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
              <Link href="/accessibility" className="text-gray-400 hover:text-white transition-colors">
                Accessibility
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              O"loy Global is committed to providing a safe and secure shopping experience. All transactions are protected by
              industry-standard encryption.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default EcommerceFooter