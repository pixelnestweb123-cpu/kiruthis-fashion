import React, {useState, useEffect} from 'react'
import axios from 'axios'
import {withRouter, Link} from 'react-router-dom'
import PropTypes from 'prop-types'
import currency from 'currency.js'
import Notification from '../utils/Notification'

const Cart = ({cart, removeFromCart, history, storeInfo, applyDiscount, clearCart}) => {
  const [discountNotification, setDiscountNotification] = useState([])
  const [countries, setCountries] = useState([])
  const [selectedCountry, setSelectedCountry] = useState(undefined)
  const [continuing, setContinuing] = useState(false)

  useEffect(() => {
    axios.get('/api/countries')
      .then((response) => setCountries(response.data))
      .catch(console.error)
  }, [])

  const submitInfo = (event) => {
    event.preventDefault()
    if (!selectedCountry) return

    const form = event.target

    const firstName = form.firstName.value
    const lastName = form.lastName.value
    const email = form.email.value
    const phone = form.phone.value
    const address = form.address.value
    const secondAddress = form.secondAddress.value
    const country = form.country.value
    const city = form.city.value
    const zip = form.zip.value

    const body = {
      firstName,
      lastName,
      email,
      phone,
      address,
      secondAddress,
      country,
      city,
      zip,
      cart,
    }
    if (form.state) {
      body.state = form.state.value
    }

    setContinuing(true)
    axios.post('/api/orders', body)
      .then((response) => {
        const order = response.data
        clearCart()
        history.push(`/order/${order}`)
      }).catch((error) => {
        console.error(error)
      })
  }

  const clearDiscount = (event) => {
    event.preventDefault()
    applyDiscount(undefined, undefined)
  }

  const submitDiscount = (event) => {
    event.preventDefault()
    const code = event.target.discount.value
    axios.get(`/api/discount/${code}`)
      .then((response) => {
        const discount = response.data
        if (discount > 0) {
          applyDiscount(code, discount)
          setDiscountNotification(['Discount code applied!', 'alert-success'])
        } else {
          setDiscountNotification(['Sorry, this code isn\'t valid', 'alert-danger'])
        }
      }).catch((error) => {
        console.error(error)
        setDiscountNotification(['Sorry, there\'s a problem with the connection!', 'alert-danger'])
      })
  }

  const subtotal = cart.items.reduce((accum, current) => accum.add(current.retail_price), currency(0))
  const discountTotal = cart.discountAmount ? subtotal.multiply(100 - cart.discountAmount).divide(100) : currency(0)

  return (
    <div className="container py-4">
      {/* Page Title */}
      <div className="mb-5 text-center">
        <h1 className="font-serif font-bold text-dark text-uppercase display-6" style={{ fontFamily: '"Space Grotesk", sans-serif', letterSpacing: '0.05em' }}>
          Your Shopping Bag
        </h1>
        <p className="text-muted small">Review your premium selections and continue to checkout.</p>
      </div>

      <div className="row g-5">
        {/* Left Column: Cart Summary and Promo Code */}
        <div className="col-lg-5 col-12 order-lg-2">
          <div className="card border-0 shadow-sm p-4 mb-4" style={{ borderRadius: '16px', backgroundColor: '#FAFAFA' }}>
            <h4 className="font-bold text-dark mb-4 pb-2 border-bottom text-uppercase" style={{ fontSize: '16px', letterSpacing: '0.05em', fontFamily: '"Space Grotesk", sans-serif' }}>
              Order Summary
            </h4>
            
            <div className="mb-4">
              {cart.items.length > 0 ? (
                <div className="d-flex flex-column gap-3">
                  {cart.items.map((product, index) => (
                    <div className="d-flex justify-content-between align-items-center" key={`${product.idSize}-${index}`}>
                      <div className="d-flex align-items-center gap-2">
                        <button 
                          className="btn btn-sm btn-outline-danger border-0 rounded-circle p-1 d-flex align-items-center justify-content-center" 
                          onClick={() => removeFromCart(index)}
                          style={{ width: '22px', height: '22px', fontSize: '12px', lineHeight: '1' }}
                          title="Remove item"
                        >
                          &times;
                        </button>
                        <span className="text-dark font-medium" style={{ fontSize: '14px' }}>
                          {product.name}
                        </span>
                      </div>
                      <span className="text-dark font-semibold" style={{ fontSize: '14px' }}>
                        {currency(product.retail_price).format(true)}
                      </span>
                    </div>
                  ))}

                  {cart.discountCode && (
                    <div className="d-flex justify-content-between align-items-center text-success bg-light p-2 rounded" style={{ fontSize: '13px' }}>
                      <span>
                        Promo Applied <b>({cart.discountCode}, -{100 - cart.discountAmount}%)</b>
                      </span>
                      <span>-{discountTotal.format(true)}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted mb-3" style={{ fontSize: '14px' }}>Your shopping bag is currently empty.</p>
                  <Link to="/" className="btn btn-sm btn-dark px-3 py-2 text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                    Continue Shopping
                  </Link>
                </div>
              )}
            </div>

            <hr className="my-3" />

            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="text-dark font-bold text-uppercase" style={{ fontSize: '15px', letterSpacing: '0.05em' }}>Subtotal</span>
              <span className="text-dark font-bold" id="cartSummaryTotal" style={{ fontSize: '19px', fontWeight: '800' }}>
                {subtotal.subtract(discountTotal.value).format(true)}
              </span>
            </div>

            <p className="text-muted small mb-0" style={{ fontSize: '12px', lineHeight: '1.4' }}>
              {storeInfo.vat > 0 ? (
                <span>VAT and custom courier shipping fees are automatically computed during the next steps.</span>
              ) : (
                <span>Express courier shipping will be computed upon submitting your shipping details.</span>
              )}
            </p>
          </div>

          {/* Promo Code Card */}
          <div className="card border-0 shadow-sm p-4" style={{ borderRadius: '16px', backgroundColor: '#FAFAFA' }}>
            <h5 className="font-bold text-dark mb-3 text-uppercase" style={{ fontSize: '14px', letterSpacing: '0.05em', fontFamily: '"Space Grotesk", sans-serif' }}>
              Have a Promo Code?
            </h5>
            <Notification notification={discountNotification} setNotification={setDiscountNotification}/>
            <form onSubmit={(event) => submitDiscount(event)}>
              <div className="input-group">
                <input 
                  type="text" 
                  className="form-control" 
                  name="discount" 
                  id="discount" 
                  placeholder="Code (e.g. KIRUTHIS)" 
                  defaultValue={cart.discountCode} 
                  required 
                  style={{ fontSize: '14px', boxShadow: 'none' }}
                />
                <button type="submit" className="btn btn-dark" style={{ fontSize: '13px', fontWeight: '600' }}>Apply</button>
              </div>
              {cart.discountCode && (
                <button 
                  type="button"
                  className="btn btn-link btn-sm text-danger mt-2 p-0 text-decoration-none" 
                  onClick={(event) => clearDiscount(event)}
                  style={{ fontSize: '11px', fontWeight: '600' }}
                >
                  Clear Promo
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Right Column: Checkout Info Form */}
        <div className="col-lg-7 col-12 order-lg-1">
          <div className="card border-0 shadow-sm p-4 p-md-5" style={{ borderRadius: '20px' }}>
            <h3 className="font-bold text-dark mb-2 text-uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '20px', letterSpacing: '0.02em' }}>
              Shipping Details
            </h3>
            <p className="text-muted small mb-4">Please enter your address carefully to calculate regional delivery rates.</p>
            
            <form onSubmit={(e) => submitInfo(e)}>
              <div className="row g-3">
                <div className="col-md-6 col-12">
                  <label htmlFor="inputFirstName" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>First Name</label>
                  <input name="firstName" type="text" className="form-control" id="inputFirstName" placeholder="John" required style={{ borderRadius: '8px', padding: '10px' }} />
                </div>
                <div className="col-md-6 col-12">
                  <label htmlFor="inputLastName" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>Last Name</label>
                  <input name="lastName" type="text" className="form-control" id="inputLastName" placeholder="Doe" required style={{ borderRadius: '8px', padding: '10px' }} />
                </div>

                <div className="col-12">
                  <label htmlFor="inputEmail" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>Email Address</label>
                  <input name="email" type="email" className="form-control" id="inputEmail" placeholder="john.doe@example.com" required style={{ borderRadius: '8px', padding: '10px' }} />
                </div>

                <div className="col-12">
                  <label htmlFor="inputPhone" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>Phone Number</label>
                  <input name="phone" type="text" className="form-control" id="inputPhone" placeholder="+1 (555) 019-2834" required style={{ borderRadius: '8px', padding: '10px' }} />
                  <span className="text-muted" style={{ fontSize: '11px' }}>Include your country calling code.</span>
                </div>

                <div className="col-12">
                  <label htmlFor="inputAddress" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>Address Lane 1</label>
                  <input name="address" type="text" className="form-control" id="inputAddress" placeholder="1234 Main St" required style={{ borderRadius: '8px', padding: '10px' }} />
                </div>

                <div className="col-12">
                  <label htmlFor="inputAddress2" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>Address Lane 2 (optional)</label>
                  <input name="secondAddress" type="text" className="form-control" id="inputAddress2" placeholder="Apartment, suite, unit, or floor" style={{ borderRadius: '8px', padding: '10px' }} />
                </div>

                <div className="col-md-6 col-12">
                  <label htmlFor="inputCountry" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>Country</label>
                  {countries ? (
                    <select 
                      name="country" 
                      value={selectedCountry} 
                      onChange={(event) => setSelectedCountry(event.target.value)} 
                      id="inputCountry" 
                      className="form-select" 
                      required
                      style={{ borderRadius: '8px', padding: '10px' }}
                    >
                      <option value="">Select country...</option>
                      {countries.map((country) => (
                        <option key={country.code} value={country.code}>{country.name}</option>
                      ))}
                    </select>
                  ) : (
                    <input type="text" className="form-control" disabled placeholder="Loading countries..." />
                  )}
                </div>

                {selectedCountry && countries.find((country) => country.code === selectedCountry)?.states ? (
                  <div className="col-md-6 col-12">
                    <label htmlFor="inputState" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>State / Region</label>
                    <select 
                      name="state" 
                      id="inputState" 
                      className="form-select" 
                      required
                      style={{ borderRadius: '8px', padding: '10px' }}
                    >
                      {countries
                        .find((country) => country.code === selectedCountry).states
                        .map((state) => (
                          <option key={state.code} value={state.code}>{state.name}</option>
                        ))
                      }
                    </select>
                  </div>
                ) : (
                  <div className="col-md-6 col-12 d-none"></div>
                )}

                <div className="col-md-7 col-12">
                  <label htmlFor="inputCity" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>City</label>
                  <input name="city" type="text" className="form-control" id="inputCity" required style={{ borderRadius: '8px', padding: '10px' }} />
                </div>

                <div className="col-md-5 col-12">
                  <label htmlFor="inputZip" className="form-label text-uppercase text-muted" style={{ fontSize: '11px', fontWeight: '700' }}>ZIP / Postal Code</label>
                  <input name="zip" type="text" className="form-control" id="inputZip" required style={{ borderRadius: '8px', padding: '10px' }} />
                </div>
              </div>

              <div className="pt-4 border-top mt-4 d-flex align-items-center justify-content-between">
                <Link to="/" className="text-dark text-decoration-none font-semibold" style={{ fontSize: '14px' }}>
                  ← Continue shopping
                </Link>
                {continuing ? (
                  <button className="btn btn-dark px-4 py-3 disabled d-flex align-items-center gap-2" type="button" style={{ borderRadius: '10px' }}>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    <span>Processing...</span>
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    className="btn btn-dark px-4 py-3 text-uppercase font-bold tracking-wider"
                    style={{ borderRadius: '10px', fontSize: '13px', letterSpacing: '0.05em' }}
                    disabled={cart.items.length === 0}
                  >
                    Proceed to Delivery →
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

Cart.propTypes = {
  cart: PropTypes.object,
  removeFromCart: PropTypes.func,
  history: PropTypes.object,
  storeInfo: PropTypes.object,
  applyDiscount: PropTypes.func,
  clearCart: PropTypes.func,
}

export default withRouter(Cart)

