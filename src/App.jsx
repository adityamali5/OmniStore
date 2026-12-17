import { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import ProductDetail from './components/ProductDetail'
import Cart from './components/Cart'
import Footer from './components/Footer'
import { api, getJSON, toProduct, cartKey, readCart, addItem } from './store'
import './App.css'
import './week3.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState(readCart)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Load the catalogue once. Keep category failures separate from product errors.
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    getJSON(api + '?limit=30', signal)
      .then(data => {
        const items = data.products.map(toProduct)
        if (!signal.aborted) setProducts(items)
      })
      .catch(() => {
        if (!signal.aborted) setError('We couldn’t load products. Check your connection and try again.')
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false)
      })

    getJSON(api + '/categories', signal)
      .then(data => {
        if (!signal.aborted && Array.isArray(data)) setCategories(data)
      })
      .catch(() => {
        // The filter can still use the category slugs from the products.
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart))
    } catch (error) {
      console.warn('Unable to save cart', error)
    }
  }, [cart])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  function onAddToCart(product) {
    setCart(items => addItem(items, product))
    setToast({ message: product.title + ' added to cart' })
  }

  function updateQuantity(id, change) {
    setCart(items => items.map(item => item.id === id
      ? { ...item, qty: item.qty + change } : item
    ).filter(item => item.qty > 0))
  }

  function handleSearch(value) {
    setSearch(value)
    if (pathname !== '/') {
      setCategory('')
      navigate('/')
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const cartTotal = cart.reduce((sum, item) => sum + Math.round(item.price * 100) * item.qty, 0) / 100
  const slugs = [...new Set(products.map(item => item.category))]
  const filtered = products.filter(item =>
    (!category || item.category === category) &&
    item.title.toLowerCase().includes(search.trim().toLowerCase())
  )

  const home = (
    <>
      <h2 className="section-title">Our Collection</h2>
      <p className="section-description">Discover everyday essentials curated for you.</p>
      {loading ? <p className="no-products" role="status">Loading products...</p>
        : error ? (
          <div className="om-message" role="alert">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>Try again</button>
          </div>
        ) : (
          <>
            <div className="category-filters">
              {['', ...slugs].map(slug => (
                <button key={slug || 'all'} type="button"
                  className={'filter-btn' + (category === slug ? ' active' : '')}
                  aria-pressed={category === slug} onClick={() => setCategory(slug)}>
                  {slug ? categories.find(c => c.slug === slug)?.name || slug : 'All Products'}
                </button>
              ))}
            </div>
            {filtered.length
              ? <ProductGrid products={filtered} onAddToCart={onAddToCart} />
              : <p className="no-products">No products found</p>}
          </>
        )}
    </>
  )

  return (
    <>
      <Header cartCount={cartCount} search={search} setSearch={handleSearch}
        openCart={() => setIsCartOpen(true)} />
      <main className="container">
        <Routes>
          <Route path="/" element={home} />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={onAddToCart} />} />
          <Route path="*" element={
            <section className="om-message">
              <h2>404 · Page Not Found</h2>
              <Link to="/">Back to collection</Link>
            </section>
          } />
        </Routes>
      </main>
      {isCartOpen && <Cart cart={cart} cartTotal={cartTotal}
        updateQuantity={updateQuantity}
        removeFromCart={id => setCart(items => items.filter(item => item.id !== id))}
        closeCart={() => setIsCartOpen(false)} />}
      {toast && (
        <div className="toast" role="status">
          <span className="toast-icon">✓</span>
          <span>{toast.message}</span>
          <button className="toast-close" onClick={() => setToast(null)}
            aria-label="Close notification">×</button>
        </div>
      )}
      <Footer />
    </>
  )
}

export default App
