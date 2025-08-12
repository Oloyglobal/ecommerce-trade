"use client"

import { useState, useCallback } from "react"

export const useCartNotification = () => {
  const [notification, setNotification] = useState({
    isVisible: false,
    product: null,
    quantity: 1,
  })

  const showNotification = useCallback((product, quantity = 1) => {
    setNotification({
      isVisible: true,
      product,
      quantity,
    })
  }, [])

  const hideNotification = useCallback(() => {
    setNotification((prev) => ({
      ...prev,
      isVisible: false,
    }))
  }, [])

  return {
    notification,
    showNotification,
    hideNotification,
  }
}
