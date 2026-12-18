
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/cartContext.js'
import './Checkout.css'

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  })

  const [errors, setErrors] = useState({})
  const [coupon, setCoupon] = useState('')
  const [discountApplied, setDiscountApplied] = useState(false)
  const [couponMessage, setCouponMessage] = useState('')

  const discount = discountApplied
    ? Math.round(cartTotal * 10) / 100
    : 0

  const finalTotal = Math.round(
    (cartTotal - discount) * 100
  ) / 100

  function formatPrice(amount) {
    return amount.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR'
    })
  }

  function handleChange(e) {
    const { name, value } = e.target

    setForm(previous => ({
      ...previous,
      [name]: value
    }))

    setErrors(previous => ({
      ...previous,
      [name]: ''
    }))
  }

  function validateForm() {
    const newErrors = {}

    if (form.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit mobile number.'
    }

    if (form.address.trim().length < 10) {
      newErrors.address = 'Please enter your complete address.'
    }

    if (!form.city.trim()) {
      newErrors.city = 'City is required.'
    }

    if (!form.state.trim()) {
      newErrors.state = 'State is required.'
    }

    if (!/^[1-9]\d{5}$/.test(form.pincode.trim())) {
      newErrors.pincode = 'Enter a valid 6-digit PIN code.'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === 'SKILLME10') {
      setDiscountApplied(true)
      setCouponMessage('Coupon applied! You saved 10%.')
    } else {
      setDiscountApplied(false)
      setCouponMessage('Invalid coupon code.')
    }
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (cart.length === 0 || !validateForm()) return

    const order = {
      id: 'OMNI-' + Date.now().toString(36).toUpperCase(),
      customer: form.name.trim(),
      items: cart.map(item => ({ ...item })),
      subtotal: cartTotal,
      discount,
      total: finalTotal,
      date: new Date().toLocaleDateString('en-IN')
    }

    clearCart()

    navigate('/order-confirmation', {
      state: { order },
      replace: true
    })
  }

  const fields = [
    {
      name: 'name',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      type: 'text',
      autoComplete: 'name'
    },
    {
      name: 'email',
      label: 'Email Address',
      placeholder: 'name@example.com',
      type: 'email',
      autoComplete: 'email'
    },
    {
      name: 'phone',
      label: 'Phone Number',
      placeholder: '10-digit mobile number',
      type: 'tel',
      autoComplete: 'tel'
    },
    {
      name: 'address',
      label: 'Shipping Address',
      placeholder: 'House number, street and area',
      type: 'textarea',
      autoComplete: 'street-address'
    },
    {
      name: 'city',
      label: 'City',
      placeholder: 'Enter your city',
      type: 'text',
      autoComplete: 'address-level2'
    },
    {
      name: 'state',
      label: 'State',
      placeholder: 'Enter your state',
      type: 'text',
      autoComplete: 'address-level1'
    },
    {
      name: 'pincode',
      label: 'PIN Code',
      placeholder: '6-digit PIN code',
      type: 'text',
      autoComplete: 'postal-code'
    }
  ]

  if (cart.length === 0) {
    return (
      <section className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add products before proceeding to checkout.</p>
        <Link to="/" className="checkout-back-btn">
          Continue Shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="checkout-page">

      <Link to="/" className="checkout-back">
        ← Back to collection
      </Link>

      <h1>Checkout</h1>

      <p className="checkout-description">
        Complete your details to place your order.
      </p>

      <form
        className="checkout-layout"
        onSubmit={handleSubmit}
        noValidate
      >

        <div className="checkout-form-card">
          <h2>Shipping Details</h2>

          <p className="checkout-subtitle">
            Please enter your delivery information.
          </p>

          <div className="checkout-fields">

            {fields.map(field => (
              <div
                className={
                  'checkout-field ' +
                  (field.name === 'address'
                    ? 'full-width'
                    : '')
                }
                key={field.name}
              >
                <label htmlFor={field.name}>
                  {field.label} *
                </label>

                {field.type === 'textarea' ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    value={form[field.name]}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    onChange={handleChange}
                    aria-invalid={!!errors[field.name]}
                    aria-describedby={
                      errors[field.name]
                        ? field.name + '-error'
                        : undefined
                    }
                    required
                    rows={4}
                  />
                ) : (
                  <input
                    id={field.name}
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    onChange={handleChange}
                    aria-invalid={!!errors[field.name]}
                    aria-describedby={
                      errors[field.name]
                        ? field.name + '-error'
                        : undefined
                    }
                    required
                    inputMode={
                      field.name === 'phone' ||
                      field.name === 'pincode'
                        ? 'numeric'
                        : undefined
                    }
                    maxLength={
                      field.name === 'phone'
                        ? 10
                        : field.name === 'pincode'
                          ? 6
                          : undefined
                    }
                  />
                )}

                {errors[field.name] && (
                  <span
                    className="checkout-error"
                    id={field.name + '-error'}
                    role="alert"
                  >
                    {errors[field.name]}
                  </span>
                )}
              </div>
            ))}

          </div>

          <div className="payment-info">
            <h3>Payment Method</h3>
            <p>Demo order — No payment required.</p>
            <small>
              This checkout is for educational purposes only.
              No real payment or delivery will take place.
            </small>
          </div>
        </div>

        <div className="order-summary-card">

          <h2>Order Summary</h2>

          <div className="checkout-items">
            {cart.map(item => (
              <div
                className="checkout-item"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="checkout-item-info">
                  <h4>{item.title}</h4>
                  <p>Quantity: {item.qty}</p>
                </div>

                <strong>
                  {formatPrice(item.price * item.qty)}
                </strong>
              </div>
            ))}
          </div>

          <div className="coupon-section">
            <label htmlFor="coupon">
              Discount Coupon
            </label>

            <div className="coupon-input">
              <input
                id="coupon"
                type="text"
                placeholder="Enter coupon code"
                value={coupon}
                onChange={e => {
                  setCoupon(e.target.value)
                  setDiscountApplied(false)
                  setCouponMessage('')
                }}
              />

              <button
                type="button"
                onClick={applyCoupon}
              >
                Apply
              </button>
            </div>

            <small>Try SKILLME10 for 10% off</small>

            {couponMessage && (
              <p
                role="status"
                className={
                  discountApplied
                    ? 'coupon-success'
                    : 'checkout-error'
                }
              >
                {couponMessage}
              </p>
            )}
          </div>

          <div className="checkout-price-summary">

            <div>
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <div>
              <span>Shipping</span>
              <span className="free-shipping">
                Free
              </span>
            </div>

            {discountApplied && (
              <div className="discount-row">
                <span>Discount (10%)</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}

            <div className="checkout-final-total">
              <strong>Total</strong>
              <strong>{formatPrice(finalTotal)}</strong>
            </div>

          </div>

          <button
            type="submit"
            className="place-order-btn"
          >
            Place Order →
          </button>

          <p className="secure-checkout-text">
            Demo checkout · No real payment
          </p>

        </div>

      </form>

    </section>
  )
}

export default Checkout
