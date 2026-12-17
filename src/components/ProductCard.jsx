function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        {product.onSale && (
          <span className="sale-badge">SALE</span>
        )}
      </div>

      <div className="product-info">
        <p className="category">{product.category}</p>

        <h3>{product.title}</h3>

        <p className="price">
          {product.price.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR'
          })}
        </p>

        <button
          type="button"
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard