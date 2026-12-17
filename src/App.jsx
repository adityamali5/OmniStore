import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import products from './data/products'
import Cart from './components/Cart'

function App() {
  // Shopping cart state
 // Load saved cart from localStorage
const [cart, setCart] = useState(() => {
  try {
    const savedCart = localStorage.getItem('omniStoreCart')
    const items = savedCart ? JSON.parse(savedCart) : []

    if (!Array.isArray(items)) return []

    return items.flatMap((item) => {
      const product = products.find((p) => p.id === item?.id)

      if (!product || !Number.isSafeInteger(item.qty) || item.qty < 1) {
        return []
      }

      return [{ ...product, qty: item.qty }]
    })
    // Automatically hide notification
useEffect(() => {
  if (!toast) return

  const timer = setTimeout(() => {
    setToast(null)
  }, 2500)

  return () => clearTimeout(timer)
}, [toast])
  } catch {
    return []
  }
})

  // Search state
  const [search, setSearch] = useState('')
  // Category filter
const [selectedCategory, setSelectedCategory] = useState('All')

// Automatically get unique categories
const categories = [
  'All',
  ...new Set(products.map((product) => product.category))
]

  // Cart visibility
  const [isCartOpen, setIsCartOpen] = useState(false)
  
  // Toast notification
const [toast, setToast] = useState(null)

  // Automatically save cart changes
useEffect(() => {
  try {
    localStorage.setItem(
      'omniStoreCart',
      JSON.stringify(cart)
    )
  } catch (error) {
    console.warn('Unable to save cart:', error)
  }
}, [cart])

  // Add product to cart
  const onAddToCart = (product) => {
    setToast({
  message: `${product.title} added to cart`
})
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      }

      return [...prevCart, { ...product, qty: 1 }]
    })
  }

  // Change product quantity
  const updateQuantity = (id, change) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + change }
            : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  // Remove product
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    )
  }

  // Calculate total items
  const cartCount = cart.reduce(
    (total, item) => total + item.qty,
    0
  )

  // Calculate total price
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  )

  // Search and category filtering
const filteredProducts = products.filter((product) => {
  const matchesSearch = product.title
    .toLowerCase()
    .includes(search.trim().toLowerCase())

  const matchesCategory =
    selectedCategory === 'All' ||
    product.category === selectedCategory

  return matchesSearch && matchesCategory
})

  return (
    <>
      <Header
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        openCart={() => setIsCartOpen(true)}
      />

      <main className="container">
        <h2 className="section-title">
          Our Collection
        </h2>

        <p className="section-description">
          Discover everyday essentials curated for you.
        </p>
        {/* Category Filters */}
<div className="category-filters">
  {categories.map((category) => (
    <button
      key={category}
      type="button"
      className={`filter-btn ${
        selectedCategory === category ? 'active' : ''
      }`}
      onClick={() => setSelectedCategory(category)}
      aria-pressed={selectedCategory === category}
    >
      {category === 'All' ? 'All Products' : category}
    </button>
  ))}
</div>

        {filteredProducts.length > 0 ? (
          <ProductGrid
            products={filteredProducts}
            onAddToCart={onAddToCart}
          />
        ) : (
          <p className="no-products">
            No products found
          </p>
        )}
      </main>
      {isCartOpen && (
  <Cart
    cart={cart}
    cartTotal={cartTotal}
    updateQuantity={updateQuantity}
    removeFromCart={removeFromCart}
    closeCart={() => setIsCartOpen(false)}
  />
)}
{/* Toast Notification */}
{toast && (
  <div className="toast" role="status">
    <span className="toast-icon">✓</span>

    <span>{toast.message}</span>

    <button
      className="toast-close"
      onClick={() => setToast(null)}
      aria-label="Close notification"
    >
      ×
    </button>
  </div>
)}
      <Footer />
    </>
  )
}

export default App