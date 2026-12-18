
import { Link } from 'react-router-dom'
import { useCart } from '../context/cartContext.js'

export default function ProductCard({ product }) {
  const { onAddToCart } = useCart()

  return (
    <div className="product-card om-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        {product.discountPercentage > 0 && (
          <span className="sale-badge">
            {product.discountPercentage}% OFF
          </span>
        )}
      </div>

      <div className="product-info">
        <p className="category">
          {product.category}
        </p>

        <h3>
          <Link
            className="om-link"
            to={'/product/' + product.id}
          >
            {product.title}
          </Link>
        </h3>

        <p className="price">
          {product.price.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR'
          })}
        </p>

        <button
          type="button"
          className="add-to-cart-btn"
          disabled={product.stock === 0}
          onClick={() => onAddToCart(product)}
        >
          {product.stock === 0
            ? 'Out of stock'
            : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}
