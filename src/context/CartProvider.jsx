
import { useState, useEffect } from 'react'
import { cartKey, readCart, addItem } from '../store'
import { CartContext } from './cartContext.js'

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart)
  const [toast, setToast] = useState(null)

  // Save cart whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart))
    } catch (error) {
      console.warn('Unable to save cart', error)
    }
  }, [cart])

  // Automatically dismiss notifications
  useEffect(() => {
    if (!toast) return

    const timer = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  // Add product to cart
  function onAddToCart(product) {
    setCart(items => addItem(items, product))
    setToast({
      message: product.title + ' added to cart'
    })
  }

  // Update product quantity
  function updateQuantity(id, change) {
    setCart(items =>
      items
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty + change }
            : item
        )
        .filter(item => item.qty > 0)
    )
  }

  // Remove product from cart
  function removeFromCart(id) {
    setCart(items =>
      items.filter(item => item.id !== id)
    )
  }

  // Clear cart after successful checkout
  function clearCart() {
    setCart([])
  }

  // Calculate total number of items
  const cartCount = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  )

  // Calculate total price
  const cartTotal = cart.reduce(
    (sum, item) =>
      sum + Math.round(item.price * 100) * item.qty,
    0
  ) / 100

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        onAddToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toast,
        setToast
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
