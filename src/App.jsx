import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import ProductDetail from './components/ProductDetail'
import Cart from './components/Cart'
import Footer from './components/Footer'
import { api, getJSON, toProduct } from './store'
import { useCart } from './context/cartContext.js'
import './App.css'
import './week3.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [isCartOpen, setIsCartOpen] = useState(false)

const { toast, setToast } = useCart()

  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    getJSON(api + '?limit=30', signal)
      .then(data => {
        const items = data.products.map(toProduct)
        if (!signal.aborted) setProducts(items)
      })
      .catch(() => {
        if (!signal.aborted) {
          setError('We couldn’t load products. Check your connection and try again.')
        }
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false)
      })

    getJSON(api + '/categories', signal)
      .then(data => {
        if (!signal.aborted && Array.isArray(data)) {
          setCategories(data)
        }
      })
      .catch(() => {
        // Continue using product category slugs
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  function handleSearch(value) {
    setSearch(value)

    if (pathname !== '/') {
      setCategory('')
      navigate('/')
    }
  }

  const slugs = [...new Set(
    products.map(item => item.category)
  )]

  const filtered = products.filter(item =>
    (!category || item.category === category) &&
    item.title.toLowerCase().includes(
      search.trim().toLowerCase()
    )
  )

  const home = (
    <>
      <h2 className="section-title">
        Our Collection
      </h2>

      <p className="section-description">
        Discover everyday essentials curated for you.
      </p>

      {loading ? (
        <p className="no-products" role="status">
          Loading products...
        </p>
      ) : error ? (
        <div className="om-message" role="alert">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className="category-filters">
            {['', ...slugs].map(slug => (
              <button
                key={slug || 'all'}
                type="button"
                className={
                  'filter-btn' +
                  (category === slug ? ' active' : '')
                }
                aria-pressed={category === slug}
                onClick={() => setCategory(slug)}
              >
                {slug
                  ? categories.find(c => c.slug === slug)?.name || slug
                  : 'All Products'}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <ProductGrid products={filtered} />
          ) : (
            <p className="no-products">
              No products found
            </p>
          )}
        </>
      )}
    </>
  )

  return (
    <>
      <Header
        search={search}
        setSearch={handleSearch}
        openCart={() => setIsCartOpen(true)}
      />

      <main className="container">
        <Routes>
          <Route path="/" element={home} />

          <Route
  path="/product/:id"
  element={<ProductDetail />}
/>
<Route path="/checkout" element={<Checkout />} />
<Route
  path="/order-confirmation"
  element={<OrderConfirmation />}
/>

          <Route
            path="*"
            element={
              <section className="om-message">
                <h2>404 · Page Not Found</h2>
                <Link to="/">Back to collection</Link>
              </section>
            }
          />
        </Routes>
      </main>

     {isCartOpen && (
  <Cart
    closeCart={() => setIsCartOpen(false)}
  />
)}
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
