
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, getJSON, toProduct } from '../store'
import { useCart } from '../context/cartContext.js'

export default function ProductDetail() {
  const { id } = useParams()

  if (!/^[1-9]\d*$/.test(id)) {
    return <MissingProduct />
  }

  return <Details key={id} id={id} />
}

function MissingProduct() {
  return (
    <section className="om-message">
      <h2>404 · Product not found</h2>
      <Link to="/">Back to collection</Link>
    </section>
  )
}

function Details({ id }) {
  const { onAddToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [failure, setFailure] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    getJSON(api + '/' + id, signal)
      .then(toProduct)
      .then(item => {
        if (!signal.aborted) setProduct(item)
      })
      .catch(error => {
        if (!signal.aborted) {
          setFailure(error.status || 500)
        }
      })

    return () => controller.abort()
  }, [id, attempt])

  if (failure === 404) return <MissingProduct />

  if (failure) return (
    <div className="om-message" role="alert">
      <p>
        We couldn’t load this product.
        Check your connection and try again.
      </p>

      <button onClick={() => {
        setFailure(null)
        setAttempt(n => n + 1)
      }}>
        Try again
      </button>

      <Link to="/">Back to collection</Link>
    </div>
  )

  if (!product) return (
    <p role="status" className="no-products">
      Loading product...
    </p>
  )

  const images = product.images?.length
    ? product.images
    : [product.image]

  return (
    <section className="om-page">
      <Link to="/">← Back to collection</Link>

      <div className="om-detail">
        <div>
          <img
            className="om-hero"
            src={images[index]}
            alt={product.title}
          />

          {images.length > 1 && (
            <div className="om-thumbs">
              {images.map((url, i) => (
                <button
                  key={url}
                  aria-label={'Show image ' + (i + 1)}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  <img src={url} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="om-copy">
          <p className="category">
            {product.category}
          </p>

          <h2>{product.title}</h2>

          <p>
            ★ {product.rating} / 5 · {product.stock} in stock
          </p>

          <p className="price">
            {product.price.toLocaleString('en-IN', {
              style: 'currency',
              currency: 'INR'
            })}
          </p>

          <p>{product.description}</p>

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
    </section>
  )
}
