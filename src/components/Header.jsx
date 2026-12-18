
import { useCart } from '../context/cartContext.js'

function Header({ search, setSearch, openCart }) {
  const { cartCount } = useCart()

  return (
    <header className="header">

      {/* Logo */}
      <h1 className="logo">
        Omni<span>Store</span>
      </h1>

      {/* Search Bar */}
      <div className="search-box">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="search"
          placeholder="Search products..."
          aria-label="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Shopping Cart */}
      <button
        type="button"
        className="cart"
        onClick={openCart}
        aria-label={`Shopping cart, ${cartCount} items`}
      >
        <svg
          width="27"
          height="27"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>

        <span className="cart-count">
          {cartCount}
        </span>
      </button>

    </header>
  )
}

export default Header
