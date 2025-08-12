// "use client"

// // import EcommerceNavbar from "../Components/Nav"
// import Image from "next/image"
// import { useCart } from "../context/CartContext"
// import Link from "next/link"
// import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Tag, Truck, Shield, RotateCcw } from "lucide-react"
// import { useState } from "react"

// export default function cart() {
//   const {
//     items,
//     totalItems,
//     subtotal,
//     discount,
//     shipping,
//     tax,
//     total,
//     appliedCoupon,
//     updateQuantity,
//     removeFromCart,
//     clearCart,
//     applyCoupon,
//     removeCoupon,
//   } = useCart()

//   const [couponCode, setCouponCode] = useState("")
//   const [couponError, setCouponError] = useState("")
//   const [isApplyingCoupon, setIsApplyingCoupon] = useState(false)

//   // Mock coupon validation
//   const validateCoupon = (code) => {
//     const validCoupons = {
//       SAVE10: { type: "percentage", value: 10, description: "10% off your order" },
//       SAVE20: { type: "fixed", value: 20, description: "$20 off your order" },
//       WELCOME15: { type: "percentage", value: 15, description: "15% off for new customers" },
//       FREESHIP: { type: "shipping", value: 0, description: "Free shipping" },
//     }

//     return validCoupons[code.toUpperCase()] || null
//   }

//   const handleApplyCoupon = async () => {
//     if (!couponCode.trim()) {
//       setCouponError("Please enter a coupon code")
//       return
//     }

//     setIsApplyingCoupon(true)
//     setCouponError("")

//     // Simulate API call
//     setTimeout(() => {
//       const coupon = validateCoupon(couponCode)

//       if (coupon) {
//         applyCoupon({
//           code: couponCode.toUpperCase(),
//           ...coupon,
//         })
//         setCouponCode("")
//         setCouponError("")
//       } else {
//         setCouponError("Invalid coupon code")
//       }

//       setIsApplyingCoupon(false)
//     }, 1000)
//   }

//   const handleRemoveCoupon = () => {
//     removeCoupon()
//     setCouponError("")
//   }

//   const formatPrice = (price) => {
//     return new Intl.NumberFormat("en-US", {
//       style: "currency",
//       currency: "USD",
//     }).format(price)
//   }

//   const getVariantDisplay = (selectedOptions) => {
//     if (!selectedOptions || Object.keys(selectedOptions).length === 0) {
//       return null
//     }

//     return Object.entries(selectedOptions)
//       .map(([key, value]) => `${key}: ${value}`)
//       .join(", ")
//   }

//   if (items.length === 0) {
//     return (
//       <div className="min-h-screen bg-gray-50">
//         <EcommerceNavbar />

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//           <div className="text-center">
//             <div className="mb-8">
//               <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-4" />
//               <h1 className="text-3xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
//               <p className="text-gray-600 mb-8 max-w-md mx-auto">
//                 Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
//               </p>
//             </div>

//             <div className="space-y-4">
//               <Link
//                 href="/"
//                 className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
//               >
//                 <ArrowLeft className="h-5 w-5" />
//                 <span>Continue Shopping</span>
//               </Link>

//               <div className="flex justify-center space-x-6 text-sm text-gray-500">
//                 <div className="flex items-center space-x-2">
//                   <Truck className="h-4 w-4" />
//                   <span>Free shipping over $50</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <Shield className="h-4 w-4" />
//                   <span>Secure checkout</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <RotateCcw className="h-4 w-4" />
//                   <span>Easy returns</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <EcommerceNavbar />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
//             <p className="text-gray-600 mt-1">
//               {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
//             </p>
//           </div>

//           <div className="flex items-center space-x-4">
//             <Link href="/" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium">
//               <ArrowLeft className="h-4 w-4" />
//               <span>Continue Shopping</span>
//             </Link>

//             {items.length > 0 && (
//               <button
//                 onClick={clearCart}
//                 className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium"
//               >
//                 <Trash2 className="h-4 w-4" />
//                 <span>Clear Cart</span>
//               </button>
//             )}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Cart Items */}
//           <div className="lg:col-span-2 space-y-4">
//             {items.map((item, index) => (
//               <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
//                 <div className="flex items-start space-x-4">
//                   {/* Product Image */}
//                   <div className="flex-shrink-0">
//                     <Image
//                       src={item.image || "/placeholder.svg"}
//                       alt={item.name}
//                       width={120}
//                       height={120}
//                       className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg"
//                     />
//                   </div>

//                   {/* Product Details */}
//                   <div className="flex-1 min-w-0">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
//                         {item.brand && <p className="text-sm text-gray-600 mb-2">{item.brand}</p>}

//                         {/* Variant Display */}
//                         {getVariantDisplay(item.selectedOptions) && (
//                           <p className="text-sm text-gray-500 mb-2">{getVariantDisplay(item.selectedOptions)}</p>
//                         )}

//                         {/* Price */}
//                         <div className="flex items-center space-x-2 mb-4">
//                           <span className="text-lg font-bold text-gray-900">{formatPrice(item.price)}</span>
//                           {item.originalPrice && item.originalPrice > item.price && (
//                             <span className="text-sm text-gray-500 line-through">
//                               {formatPrice(item.originalPrice)}
//                             </span>
//                           )}
//                         </div>
//                       </div>

//                       {/* Remove Button */}
//                       <button
//                         onClick={() => removeFromCart(item.id)}
//                         className="p-2 text-gray-400 hover:text-red-600 transition-colors"
//                         title="Remove item"
//                       >
//                         <Trash2 className="h-5 w-5" />
//                       </button>
//                     </div>

//                     {/* Quantity Controls */}
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-3">
//                         <span className="text-sm font-medium text-gray-700">Quantity:</span>
//                         <div className="flex items-center space-x-2">
//                           <button
//                             onClick={() => updateQuantity(item.id, item.quantity - 1)}
//                             className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
//                             disabled={item.quantity <= 1}
//                           >
//                             <Minus className="h-4 w-4" />
//                           </button>
//                           <span className="w-12 text-center font-medium">{item.quantity}</span>
//                           <button
//                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                             className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
//                           >
//                             <Plus className="h-4 w-4" />
//                           </button>
//                         </div>
//                       </div>

//                       {/* Item Total */}
//                       <div className="text-right">
//                         <p className="text-lg font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Order Summary */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
//               <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

//               {/* Coupon Section */}
//               <div className="mb-6">
//                 <div className="flex items-center space-x-2 mb-3">
//                   <Tag className="h-4 w-4 text-gray-500" />
//                   <span className="text-sm font-medium text-gray-700">Promo Code</span>
//                 </div>

//                 {appliedCoupon ? (
//                   <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
//                     <div>
//                       <p className="text-sm font-medium text-green-800">{appliedCoupon.code}</p>
//                       <p className="text-xs text-green-600">{appliedCoupon.description}</p>
//                     </div>
//                     <button onClick={handleRemoveCoupon} className="text-green-600 hover:text-green-800">
//                       <Trash2 className="h-4 w-4" />
//                     </button>
//                   </div>
//                 ) : (
//                   <div className="space-y-2">
//                     <div className="flex space-x-2">
//                       <input
//                         type="text"
//                         value={couponCode}
//                         onChange={(e) => setCouponCode(e.target.value)}
//                         placeholder="Enter coupon code"
//                         className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//                       />
//                       <button
//                         onClick={handleApplyCoupon}
//                         disabled={isApplyingCoupon}
//                         className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium disabled:opacity-50"
//                       >
//                         {isApplyingCoupon ? "..." : "Apply"}
//                       </button>
//                     </div>
//                     {couponError && <p className="text-xs text-red-600">{couponError}</p>}
//                   </div>
//                 )}
//               </div>

//               {/* Price Breakdown */}
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-600">Subtotal ({totalItems} items)</span>
//                   <span className="font-medium">{formatPrice(subtotal)}</span>
//                 </div>

//                 {discount > 0 && (
//                   <div className="flex justify-between text-sm">
//                     <span className="text-green-600">Discount</span>
//                     <span className="font-medium text-green-600">-{formatPrice(discount)}</span>
//                   </div>
//                 )}

//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-600">Shipping</span>
//                   <span className="font-medium">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
//                 </div>

//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-600">Tax</span>
//                   <span className="font-medium">{formatPrice(tax)}</span>
//                 </div>

//                 <hr className="my-4" />

//                 <div className="flex justify-between text-lg font-bold">
//                   <span>Total</span>
//                   <span>{formatPrice(total)}</span>
//                 </div>
//               </div>

//               {/* Checkout Button */}
//               <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold mb-4">
//                 Proceed to Checkout
//               </button>

//               {/* Trust Badges */}
//               <div className="space-y-2 text-xs text-gray-500">
//                 <div className="flex items-center space-x-2">
//                   <Shield className="h-4 w-4" />
//                   <span>Secure SSL encrypted checkout</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <Truck className="h-4 w-4" />
//                   <span>Free shipping on orders over $50</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <RotateCcw className="h-4 w-4" />
//                   <span>30-day return policy</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client";

import { useState } from "react";
// import EcommerceNavbar from "../Components/Nav"
// import EcommerceFooter from "../Components/Footer"
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

export default function cart() {
  const {
    items,
    totalItems,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    appliedCoupon,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  // console.log(items);

  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  // Mock coupon validation
  const availableCoupons = {
    SAVE10: {
      type: "percentage",
      value: 10,
      description: "10% off your order",
    },
    SAVE20: { type: "fixed", value: 20, description: "$20 off your order" },
    WELCOME15: {
      type: "percentage",
      value: 15,
      description: "15% off for new customers",
    },
    FREESHIP: { type: "shipping", value: 0, description: "Free shipping" },
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code");
      return;
    }

    setCouponLoading(true);
    setCouponError("");
    setCouponSuccess("");

    // Simulate API call
    setTimeout(() => {
      const coupon = availableCoupons[couponCode.toUpperCase()];

      if (coupon) {
        applyCoupon({
          code: couponCode.toUpperCase(),
          ...coupon,
        });
        setCouponSuccess(`Coupon applied: ${coupon.description}`);
        setCouponCode("");
      } else {
        setCouponError("Invalid coupon code");
      }

      setCouponLoading(false);
    }, 1000);
  };

  console.log(items[0] ?? []);

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponSuccess("");
    setCouponError("");
  };

  const formatPrice = (price) => {
    return `${parseInt(price)}`;
  };

  const getVariantDisplay = (selectedOptions) => {
    if (!selectedOptions || Object.keys(selectedOptions).length === 0) {
      return null;
    }

    return Object.entries(selectedOptions)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* <EcommerceNavbar /> */}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16">
            <div className="mb-8">
              <svg
                className="mx-auto h-24 w-24 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01"
                />
              </svg>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Start
              shopping to fill it up!
            </p>

            <Link
              href="/"
              className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Continue Shopping
            </Link>

            {/* Trust Badges */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Secure Shopping
                </h3>
                <p className="text-sm text-gray-600">
                  Your data is protected with SSL encryption
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Free Shipping
                </h3>
                <p className="text-sm text-gray-600">On orders over $50</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  30-Day Returns
                </h3>
                <p className="text-sm text-gray-600">
                  Easy returns and exchanges
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* <EcommerceFooter /> */}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <EcommerceNavbar /> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-600 mt-2">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                  Cart Items
                </h2>

                <div className="space-y-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start space-x-4 pb-6 border-b border-gray-200 last:border-b-0 last:pb-0"
                    >
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <Image
                          src={
                            item.image ||
                            "/placeholder.svg?height=100&width=100"
                          }
                          alt={item.name}
                          width={100}
                          height={100}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-gray-900 mb-1">
                              {item.name}
                            </h3>

                            {item.brand && (
                              <p className="text-sm text-gray-600 mb-2">
                                Brand: {item.brand}
                              </p>
                            )}

                            {getVariantDisplay(item.selectedOptions) && (
                              <p className="text-sm text-gray-600 mb-2">
                                {getVariantDisplay(item.selectedOptions)}
                              </p>
                            )}

                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <span className="text-lg font-semibold text-blue-600">
                                  ${item.price}
                                </span>
                                {item.originalPrice &&
                                  item.originalPrice > item.price && (
                                    <span className="text-sm text-gray-500 line-through">
                                      ${item.originalPrice}
                                    </span>
                                  )}
                              </div>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                            title="Remove item"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-600">
                              Quantity:
                            </span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    Math.max(1, item.quantity - 1)
                                  )
                                }
                                className="p-2 hover:bg-gray-100 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M20 12H4"
                                  />
                                </svg>
                              </button>

                              <span className="px-4 py-2 text-center min-w-[3rem] border-x border-gray-300">
                                {item.quantity}
                              </span>

                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="p-2 hover:bg-gray-100 transition-colors"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-lg font-semibold text-gray-900">
                              ${(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm sticky top-4">
              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                  Order Summary
                </h2>

                {/* Coupon Section */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Promo Code
                  </h3>

                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-green-800">
                          {appliedCoupon.code}
                        </p>
                        <p className="text-xs text-green-600">
                          {appliedCoupon.description}
                        </p>
                      </div>
                      <button
                        onClick={handleRemoveCoupon}
                        className="text-green-600 hover:text-green-700"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Enter coupon code"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          onKeyPress={(e) =>
                            e.key === "Enter" && handleApplyCoupon()
                          }
                        />
                        <button
                          onClick={handleApplyCoupon}
                          disabled={couponLoading}
                          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
                        >
                          {couponLoading ? "..." : "Apply"}
                        </button>
                      </div>

                      {couponError && (
                        <p className="text-sm text-red-600">{couponError}</p>
                      )}

                      {couponSuccess && (
                        <p className="text-sm text-green-600">
                          {couponSuccess}
                        </p>
                      )}

                      <div className="text-xs text-gray-500">
                        <p className="mb-1">Try these codes:</p>
                        <div className="flex flex-wrap gap-1">
                          {Object.keys(availableCoupons).map((code) => (
                            <button
                              key={code}
                              onClick={() => setCouponCode(code)}
                              className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs hover:bg-gray-300 transition-colors"
                            >
                              {code}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      Subtotal ({totalItems} items)
                    </span>
                    <span className="text-gray-900">{subtotal}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Discount</span>
                      <span className="text-green-600">-{discount}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-gray-900">
                      {shipping === 0 ? "Free" : formatPrice(shipping)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span className="text-gray-900">{formatPrice(tax)}</span>
                  </div>

                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-gray-900">
                        Total
                      </span>
                      <span className="text-lg font-semibold text-gray-900">
                        ${(total.toLocaleString())}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-4">
                  Proceed to Checkout
                </button>

                {/* Trust Badges */}
                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-2 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.414-4.414a2 2 0 00-2.828 0L12 9.172 9.414 6.586a2 2 0 00-2.828 0l-3 3a2 2 0 000 2.828L6 14.828l3-3 3-3 3 3-3 3 2.414 2.414a2 2 0 002.828 0l3-3a2 2 0 000-2.828l-3-3z"
                      />
                    </svg>
                    <span>Secure SSL Encryption</span>
                  </div>

                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-2 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                    <span>Free shipping on orders over $50</span>
                  </div>

                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-2 text-purple-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    <span>30-day return guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <EcommerceFooter /> */}
    </div>
  );
}
