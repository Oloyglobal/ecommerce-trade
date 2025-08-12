"use client";

import { createContext, useContext, useReducer, useEffect } from "react";

// Cart Context
const CartContext = createContext();

// Cart Actions
const CART_ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  UPDATE_QUANTITY: "UPDATE_QUANTITY",
  CLEAR_CART: "CLEAR_CART",
  LOAD_CART: "LOAD_CART",
  APPLY_COUPON: "APPLY_COUPON",
  REMOVE_COUPON: "REMOVE_COUPON",
};

// Cart Reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const { product, quantity = 1, selectedOptions = {} } = action.payload;

      // Create unique item ID based on product ID and selected options
      const itemId = `${product.id}-${JSON.stringify(selectedOptions)}`;

      // Check if item already exists in cart
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === itemId
      );

      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity,
        };

        return {
          ...state,
          items: updatedItems,
          totalItems: state.totalItems + quantity,
          subtotal: calculateSubtotal(updatedItems),
        };
      } else {
        // Add new item to cart
        const newItem = {
          id: itemId,
          productId: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          quantity,
          selectedOptions,
          addedAt: new Date().toISOString(),
        };

        const updatedItems = [...state.items, newItem];

        return {
          ...state,
          items: updatedItems,
          totalItems: state.totalItems + quantity,
          subtotal: calculateSubtotal(updatedItems),
        };
      }
    }

    case CART_ACTIONS.REMOVE_ITEM: {
      const { itemId } = action.payload;
      const updatedItems = state.items.filter((item) => item.id !== itemId);
      const removedItem = state.items.find((item) => item.id === itemId);

      return {
        ...state,
        items: updatedItems,
        totalItems: state.totalItems - (removedItem?.quantity || 0),
        subtotal: calculateSubtotal(updatedItems),
      };
    }

    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { itemId, quantity } = action.payload;

      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        return cartReducer(state, {
          type: CART_ACTIONS.REMOVE_ITEM,
          payload: { itemId },
        });
      }

      const updatedItems = state.items.map((item) => {
        if (item.id === itemId) {
          return { ...item, quantity };
        }
        return item;
      });

      return {
        ...state,
        items: updatedItems,
        totalItems: updatedItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
        subtotal: calculateSubtotal(updatedItems),
      };
    }

    case CART_ACTIONS.CLEAR_CART: {
      return {
        ...initialCartState,
      };
    }

    case CART_ACTIONS.LOAD_CART: {
      const { cartData } = action.payload;
      return {
        ...state,
        ...cartData,
      };
    }

    case CART_ACTIONS.APPLY_COUPON: {
      const { coupon } = action.payload;
      return {
        ...state,
        appliedCoupon: coupon,
        discount: calculateDiscount(state.subtotal, coupon),
      };
    }

    case CART_ACTIONS.REMOVE_COUPON: {
      return {
        ...state,
        appliedCoupon: null,
        discount: 0,
      };
    }

    default:
      return state;
  }
};

// Helper Functions
const calculateSubtotal = (items) => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

const calculateDiscount = (subtotal, coupon) => {
  if (!coupon) return 0;

  if (coupon.type === "percentage") {
    return (subtotal * coupon.value) / 100;
  } else if (coupon.type === "fixed") {
    return Math.min(coupon.value, subtotal);
  }

  return 0;
};

const calculateTotal = (subtotal, discount, shipping, tax) => {
  return Math.max(0, subtotal - discount + shipping + tax);
};

// Initial Cart State
const initialCartState = {
  items: [],
  totalItems: 0,
  subtotal: 0,
  discount: 0,
  shipping: 0,
  tax: 0,
  total: 0,
  appliedCoupon: null,
  isLoading: false,
  error: null,
};

// Cart Provider Component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("shophub-cart");
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart);
        dispatch({
          type: CART_ACTIONS.LOAD_CART,
          payload: { cartData },
        });
      } catch (error) {
        console.error("Error loading cart from localStorage:", error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("shophub-cart", JSON.stringify(state));
  }, [state]);

  // Calculate shipping and tax
  useEffect(() => {
    const shipping = state.subtotal > 50 ? 0 : 10; // Free shipping over $50
    const tax = state.subtotal * 0.08; // 8% tax rate
    const total = calculateTotal(state.subtotal, state.discount, shipping, tax);

    if (
      state.shipping !== shipping ||
      state.tax !== tax ||
      state.total !== total
    ) {
      dispatch({
        type: CART_ACTIONS.LOAD_CART,
        payload: {
          cartData: {
            ...state,
            shipping,
            tax,
            total,
          },
        },
      });
    }
  }, [state.subtotal, state.discount]);

  // Cart Actions
  const addToCart = (product, quantity = 1, selectedOptions = {}) => {
    // Validation
    if (!product || !product.id) {
      throw new Error("Invalid product data");
    }

    if (quantity <= 0) {
      throw new Error("Quantity must be greater than 0");
    }

    // Check stock availability (if product has stock info)
    if (product.stock !== undefined && product.stock < quantity) {
      throw new Error(`Only ${product.stock} items available in stock`);
    }

    dispatch({
      type: CART_ACTIONS.ADD_ITEM,
      payload: { product, quantity, selectedOptions },
    });

    // Show success notification (you can integrate with a toast library)
    console.log(`Added ${quantity} x ${product.name} to cart`);

    return true;
  };

  const removeFromCart = (itemId) => {
    dispatch({
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: { itemId },
    });
  };

  const updateQuantity = (itemId, quantity) => {
    dispatch({
      type: CART_ACTIONS.UPDATE_QUANTITY,
      payload: { itemId, quantity },
    });
  };

  const clearCart = () => {
    dispatch({
      type: CART_ACTIONS.CLEAR_CART,
    });
  };

  const applyCoupon = (coupon) => {
    dispatch({
      type: CART_ACTIONS.APPLY_COUPON,
      payload: { coupon },
    });
  };

  const removeCoupon = () => {
    dispatch({
      type: CART_ACTIONS.REMOVE_COUPON,
    });
  };

  const getItemCount = () => state.items.length;

  const getCartTotal = () => state.total;

  const isInCart = (productId, selectedOptions = {}) => {
    const itemId = `${productId}-${JSON.stringify(selectedOptions)}`;
    return state.items.some((item) => item.id === itemId);
  };

  const getItemQuantity = (productId, selectedOptions = {}) => {
    const itemId = `${productId}-${JSON.stringify(selectedOptions)}`;
    const item = state.items.find((item) => item.id === itemId);
    return item ? item.quantity : 0;
  };

  const value = {
    // State
    ...state,

    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,

    // Helpers
    getItemCount,
    getCartTotal,
    isInCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Custom Hook to use Cart Context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export default CartContext;
