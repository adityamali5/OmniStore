function Header() {
  return (
    <header className="header">
      <h1 className="logo">
        Omni<span>Store</span>
      </h1>

      <div className="cart">
        <span>🛒</span>
        <span className="cart-count">0</span>
      </div>
    </header>
  )
}

export default Header