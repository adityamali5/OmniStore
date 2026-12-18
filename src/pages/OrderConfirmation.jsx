
import { Link, useLocation } from 'react-router-dom'
import './OrderConfirmation.css'

function OrderConfirmation() {
  const { state } = useLocation()
  const order = state?.order

  function formatPrice(amount) {
    return amount.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR'
    })
  }

  if (!order) {
    return (
      <section className="confirmation-empty">
        <h2>No order found</h2>

        <p>
          Complete checkout to view your order confirmation.
        </p>

        <Link to="/" className="confirmation-btn">
          Continue Shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="confirmation-page">

      <div className="confirmation-card">

        <div className="success-icon">
          <svg
            width="42"
            height="42"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>

        <span className="confirmation-status">
          ORDER CONFIRMED
        </span>

        <h1>Thank you for your order!</h1>

        <p className="confirmation-message">
          Thank you, {order.customer}! Your demo order
          has been placed successfully.
        </p>

        <div className="confirmation-details">

          <div>
            <span>Order Number</span>
            <strong>{order.id}</strong>
          </div>

          <div>
            <span>Order Date</span>
            <strong>{order.date}</strong>
          </div>

          <div>
            <span>Order Status</span>
            <strong className="confirmed-text">
              Confirmed
            </strong>
          </div>

        </div>

        <div className="confirmation-items">

          <h2>Order Summary</h2>

          {order.items.map(item => (
            <div
              className="confirmation-item"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="confirmation-item-info">
                <h4>{item.title}</h4>
                <p>Quantity: {item.qty}</p>
              </div>

              <strong>
                {formatPrice(item.price * item.qty)}
              </strong>
            </div>
          ))}

        </div>

        <div className="confirmation-totals">

          <div>
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>

          <div>
            <span>Shipping</span>
            <span className="confirmed-text">Free</span>
          </div>

          {order.discount > 0 && (
            <div className="confirmed-text">
              <span>Discount</span>
              <span>-{formatPrice(order.discount)}</span>
            </div>
          )}

          <div className="confirmation-total">
            <strong>Total Amount</strong>
            <strong>{formatPrice(order.total)}</strong>
          </div>

        </div>

        <Link to="/" className="confirmation-btn">
          Continue Shopping →
        </Link>

        <p className="confirmation-note">
          This is a simulated order for educational purposes.
          No payment has been collected and no products
          will be shipped.
        </p>

      </div>

    </section>
  )
}

export default OrderConfirmation
