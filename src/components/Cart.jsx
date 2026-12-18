
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/cartContext.js'

function Cart({ closeCart }) {
  const {
    cart,
    cartTotal,
    updateQuantity,
    removeFromCart
  } = useCart()

  const navigate = useNavigate()

  function handleCheckout() {
    if (cart.length === 0) return

    closeCart()
    navigate('/checkout')
  }

  return (
    <>
      <div
        className="cart-overlay"
        onClick={closeCart}
      />

      <aside className="cart-drawer">

        <div className="cart-header">
          <h2>Shopping Cart</h2>

          <button
            className="close-cart"
            onClick={closeCart}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <span>🛒</span>
            <h3>Your cart is empty</h3>
            <p>Add something you love!</p>

            <button
              className="continue-btn"
              onClick={closeCart}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div className="cart-item-info">
                    <h4>{item.title}</h4>

                    <p>
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>

                    <div className="quantity-controls">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, -1)
                        }
                        aria-label={`Decrease ${item.title} quantity`}
                      >
                        −
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, 1)
                        }
                        aria-label={`Increase ${item.title} quantity`}
                      >
                        +
                      </button>

                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.title}`}
                  >
                    Remove
                  </button>

                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <strong>
                  ₹{cartTotal.toLocaleString('en-IN')}
                </strong>
              </div>

              <button
                type="button"
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout →
              </button>

              <button
                className="continue-btn"
                onClick={closeCart}
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

export default Cart
