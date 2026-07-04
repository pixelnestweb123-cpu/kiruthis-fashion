import {Link, withRouter} from 'react-router-dom'
import PropTypes from 'prop-types'
import React, {useState, useEffect} from 'react'
import currency from 'currency.js'
import {getProductImage} from '../utils/images'

const Navigation = ({
  cart,
  orders,
  location,
  history,
  storeInfo,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  products = []
}) => {
  const [showSearch, setShowSearch] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  
  // Login flow state
  const [loginTab, setLoginTab] = useState('phone') // 'phone', 'google', 'facebook'
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otpCode, setOtpCode] = useState('')
  const [otpError, setOtpError] = useState('')
  const [simulatedUser, setSimulatedUser] = useState(null)

  // Categories requested: Baby Girl, Baby Boy, Girls, Boys, Ladies, Men
  const categories = ['ALL', 'BABY GIRL', 'BABY BOY', 'GIRLS', 'BOYS', 'LADIES', 'MEN']

  // Handle outside clicks to close dropdowns / search drawer
  useEffect(() => {
    if (searchQuery) {
      setShowSearch(true)
    }
  }, [searchQuery])

  const handleCategoryClick = (category) => {
    setSelectedCategory(category)
    if (location.pathname !== '/') {
      history.push('/')
    }
  }

  // Filter products for instant search suggestions
  const searchSuggestions = searchQuery.trim() !== '' 
    ? products.filter(product => 
        product.sync_product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.category && product.category.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())))
      ).slice(0, 5)
    : []

  const handleSuggestionClick = (productId) => {
    setSearchQuery('')
    setShowSearch(false)
    history.push(`/product/${productId}`)
  }

  // Simulated OTP login handlers
  const handleSendOTP = (e) => {
    e.preventDefault()
    if (!phoneNumber || phoneNumber.length < 8) {
      setOtpError('Please enter a valid phone number.')
      return
    }
    setOtpError('')
    setOtpSent(true)
  }

  const handleVerifyOTP = (e) => {
    e.preventDefault()
    if (otpCode === '1234') {
      setOtpError('')
      setIsLoggedIn(true)
      setSimulatedUser({
        name: `User +${phoneNumber.slice(-4)}`,
        email: `guest_${phoneNumber.slice(-4)}@kiruthisfashion.com`,
        avatar: '👤'
      })
      setShowLoginModal(false)
      // Reset form
      setOtpSent(false)
      setOtpCode('')
    } else {
      setOtpError('Invalid code. For testing, enter the code: 1234')
    }
  }

  const handleSocialLogin = (platform) => {
    setIsLoggedIn(true)
    if (platform === 'google') {
      setSimulatedUser({
        name: 'Alex Johnson',
        email: 'alex.johnson@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
      })
    } else {
      setSimulatedUser({
        name: 'Sarah Parker',
        email: 'sarah.parker@facebook.com',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
      })
    }
    setShowLoginModal(false)
  }

  const handleLogOut = () => {
    setIsLoggedIn(false)
    setSimulatedUser(null)
    setPhoneNumber('')
  }

  return (
    <header className="bg-white border-bottom py-3 mb-4 sticky-top shadow-sm" style={{ zIndex: 1020 }}>
      <div className="container-fluid px-md-5">
        <div className="row align-items-center">
          {/* Left: Collections/Categories */}
          <div className="col-lg-5 col-12 order-3 order-lg-1 mt-3 mt-lg-0">
            <ul className="nav justify-content-center justify-content-lg-start align-items-center gap-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {categories.map((cat) => (
                <li key={cat} style={{ margin: '0 4px' }}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className="btn btn-link p-0 text-decoration-none uppercase-link"
                    style={{
                      fontFamily: '"Space Grotesk", "Inter", sans-serif',
                      fontWeight: selectedCategory === cat ? '700' : '500',
                      fontSize: '12px',
                      letterSpacing: '0.08em',
                      color: selectedCategory === cat ? '#000000' : '#777777',
                      borderBottom: selectedCategory === cat ? '2px solid #000' : '2px solid transparent',
                      paddingBottom: '2px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Center: Brand Logo */}
          <div className="col-lg-3 col-6 order-1 order-lg-2 text-start text-lg-center">
            <Link 
              className="text-decoration-none logo-title" 
              to="/"
              onClick={() => setSelectedCategory('ALL')}
              style={{
                fontFamily: '"Space Grotesk", "Inter", sans-serif',
                fontWeight: '900',
                fontSize: '22px',
                letterSpacing: '0.15em',
                color: '#000000',
                display: 'inline-block',
                whiteSpace: 'nowrap'
              }}
            >
              KIRUTHIS FASHION<span style={{ fontSize: '10px', verticalAlign: 'super', fontWeight: 'normal' }}>®</span>
            </Link>
          </div>

          {/* Right: Search, Log In, Cart */}
          <div className="col-lg-4 col-6 order-2 order-lg-3 text-end d-flex align-items-center justify-content-end gap-3 gap-md-4">
            {/* Search Toggle Button */}
            <button
              type="button"
              onClick={() => setShowSearch(!showSearch)}
              className="btn btn-link p-0 text-decoration-none uppercase-link"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: '600',
                fontSize: '13px',
                letterSpacing: '0.1em',
                color: '#333333'
              }}
            >
              SEARCH
            </button>

            {/* Profile / Login Button */}
            {isLoggedIn ? (
              <div className="dropdown d-inline-block">
                <button
                  className="btn btn-link p-0 text-decoration-none uppercase-link dropdown-toggle d-flex align-items-center gap-2"
                  type="button"
                  id="profileDropdown"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                  style={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: '600',
                    fontSize: '13px',
                    letterSpacing: '0.05em',
                    color: '#333333'
                  }}
                >
                  {simulatedUser.avatar.startsWith('http') ? (
                    <img 
                      src={simulatedUser.avatar} 
                      alt="Avatar" 
                      className="rounded-circle object-cover" 
                      style={{ width: '22px', height: '22px' }} 
                    />
                  ) : (
                    <span>{simulatedUser.avatar}</span>
                  )}
                  <span className="d-none d-md-inline">{simulatedUser.name.split(' ')[0].toUpperCase()}</span>
                </button>
                <div className="dropdown-menu dropdown-menu-end shadow border-0 p-3 mt-2" aria-labelledby="profileDropdown" style={{ borderRadius: '12px', width: '240px' }}>
                  <div className="mb-2 pb-2 border-bottom text-start">
                    <p className="mb-0 font-bold text-dark" style={{ fontSize: '13px' }}>{simulatedUser.name}</p>
                    <p className="mb-0 text-muted small" style={{ fontSize: '11px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{simulatedUser.email}</p>
                  </div>
                  {orders.length > 0 && (
                    <div className="mb-2">
                      <h6 className="dropdown-header px-0 py-1 text-uppercase text-muted" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>Order History</h6>
                      {orders.map((order) => (
                        <Link key={order} className="dropdown-item py-1 px-2 text-dark font-medium" to={`/order/${order}`} style={{ fontSize: '12px', borderRadius: '4px' }}>
                          📦 Order #{order}
                        </Link>
                      ))}
                    </div>
                  )}
                  <button 
                    type="button" 
                    onClick={handleLogOut} 
                    className="btn btn-sm btn-outline-danger w-full mt-2"
                    style={{ fontSize: '12px', borderRadius: '6px', width: '100%' }}
                  >
                    Log Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowLoginModal(true)}
                className="btn btn-link p-0 text-decoration-none uppercase-link"
                style={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: '600',
                  fontSize: '13px',
                  letterSpacing: '0.1em',
                  color: '#333333'
                }}
              >
                LOG IN
              </button>
            )}

            {/* Cart Button */}
            <Link
              to="/cart"
              className="d-flex align-items-center text-decoration-none position-relative"
              style={{ color: '#000000', padding: '4px' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span
                className="position-absolute badge rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  top: '-4px',
                  right: '-6px',
                  backgroundColor: '#000000',
                  color: '#FFFFFF',
                  fontSize: '10px',
                  fontWeight: '700',
                  width: '18px',
                  height: '18px',
                  lineHeight: '1',
                  border: '2px solid #FFFFFF'
                }}
              >
                {cart.items.length}
              </span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Drawer & Instant Suggestions */}
        {(showSearch || searchQuery) && (
          <div className="position-relative mt-3 px-2 animation-fade-in" style={{ zIndex: 1000 }}>
            <div className="col-12 max-w-lg mx-auto" style={{ maxWidth: '500px' }}>
              <div className="input-group shadow-sm rounded-pill overflow-hidden border">
                <span className="input-group-text bg-white border-0 ps-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Instant luxury search (e.g. linen, silk, diaper, loafer)..."
                  className="form-control border-0 bg-white"
                  style={{
                    boxShadow: 'none',
                    fontSize: '14px',
                    padding: '12px 10px'
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="btn bg-white border-0 text-muted pe-3 font-semibold"
                    style={{ fontSize: '13px' }}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Real-time Search Suggestions Overlay */}
              {searchQuery.trim() !== '' && (
                <div className="position-absolute left-50 translate-middle-x bg-white shadow-lg border mt-2 p-2 rounded-3 w-100" style={{ maxWidth: '500px', zIndex: 1050, maxHeight: '350px', overflowY: 'auto' }}>
                  <h6 className="px-3 py-2 text-uppercase text-muted tracking-wider mb-1" style={{ fontSize: '10px', fontWeight: '800' }}>
                    Matching Premium Selections
                  </h6>
                  {searchSuggestions.length > 0 ? (
                    <div className="d-flex flex-column">
                      {searchSuggestions.map((product) => {
                        const img = getProductImage(product.sync_product.thumbnail_url, product.sync_product.name)
                        return (
                          <div
                            key={product.id}
                            onClick={() => handleSuggestionClick(product.sync_product.id)}
                            className="d-flex align-items-center gap-3 p-2 hover-bg-gray cursor-pointer rounded-2 transition"
                            style={{ transition: 'background-color 0.15s ease' }}
                          >
                            <img 
                              src={img} 
                              alt={product.sync_product.name} 
                              className="rounded object-cover" 
                              style={{ width: '45px', height: '45px' }}
                            />
                            <div className="text-start flex-grow-1">
                              <p className="mb-0 text-dark font-semibold" style={{ fontSize: '13.5px', lineHeight: '1.2' }}>{product.sync_product.name}</p>
                              <span className="text-muted small text-uppercase" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>
                                {product.category ? product.category[0] : 'Exclusive'}
                              </span>
                            </div>
                            <span className="font-bold text-dark pe-2" style={{ fontSize: '13px' }}>
                              {currency(product.sync_variants[0].retail_price).format(true)}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="p-3 text-center text-muted" style={{ fontSize: '13px' }}>
                      No matching premium collections found.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Premium Luxury Login Modal (Simulated Verification & OTP) */}
      {showLoginModal && (
        <div className="position-fixed inset-0 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 2000, top: 0, left: 0, right: 0, bottom: 0 }}>
          <div className="card border-0 shadow-lg p-4 p-md-5 bg-white position-relative" style={{ borderRadius: '24px', width: '100%', maxWidth: '440px', margin: '20px', animation: 'scaleUp 0.3s ease' }}>
            {/* Close Button */}
            <button 
              type="button" 
              onClick={() => {
                setShowLoginModal(false)
                setOtpSent(false)
                setOtpError('')
              }}
              className="position-absolute top-3 end-3 btn btn-link p-2 text-decoration-none text-dark"
              style={{ fontSize: '20px', fontWeight: 'bold' }}
            >
              &times;
            </button>

            {/* Brand Title */}
            <div className="text-center mb-4">
              <span className="text-muted text-uppercase tracking-widest font-semibold" style={{ fontSize: '10px', letterSpacing: '0.25em' }}>KIRUTHIS FASHION</span>
              <h3 className="font-serif font-bold text-dark mt-1 mb-2 text-uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '22px' }}>Welcome Back</h3>
              <p className="text-muted small mb-0">Join our luxury rewards, express checkouts, and custom size catalogs.</p>
            </div>

            {/* Login Tabs */}
            <div className="d-flex border-bottom mb-4 justify-content-center gap-3">
              <button 
                type="button" 
                onClick={() => { setLoginTab('phone'); setOtpError(''); }}
                className={`btn btn-link p-2 text-decoration-none text-uppercase tracking-wider font-semibold ${loginTab === 'phone' ? 'text-dark border-bottom-2' : 'text-muted'}`}
                style={{ fontSize: '11px', borderBottom: loginTab === 'phone' ? '2px solid #000' : 'none' }}
              >
                Mobile OTP
              </button>
              <button 
                type="button" 
                onClick={() => { setLoginTab('social'); setOtpError(''); }}
                className={`btn btn-link p-2 text-decoration-none text-uppercase tracking-wider font-semibold ${loginTab === 'social' ? 'text-dark border-bottom-2' : 'text-muted'}`}
                style={{ fontSize: '11px', borderBottom: loginTab === 'social' ? '2px solid #000' : 'none' }}
              >
                Social Connect
              </button>
            </div>

            {/* OTP Error Message */}
            {otpError && (
              <div className="alert alert-danger py-2 px-3 small rounded-3 mb-3 text-center" style={{ fontSize: '12px' }}>
                {otpError}
              </div>
            )}

            {/* OTP / Phone Login Flow */}
            {loginTab === 'phone' && (
              <div>
                {!otpSent ? (
                  <form onSubmit={handleSendOTP} className="d-flex flex-column gap-3">
                    <div>
                      <label className="form-label text-uppercase text-muted mb-1" style={{ fontSize: '10px', fontWeight: '800', letterSpacing: '0.05em' }}>Mobile Phone Number</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">+1</span>
                        <input 
                          type="tel" 
                          required 
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                          placeholder="5550192834"
                          className="form-control border-start-0" 
                          style={{ boxShadow: 'none', borderRadius: '0 8px 8px 0' }}
                        />
                      </div>
                    </div>
                    <button 
                      type="submit" 
                      className="btn btn-dark w-full py-2 text-uppercase font-bold tracking-wider mt-2 shadow-sm"
                      style={{ borderRadius: '8px', fontSize: '12px' }}
                    >
                      Send Authentication OTP
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOTP} className="d-flex flex-column gap-3">
                    <div>
                      <p className="text-muted small text-center mb-3">We sent a verification code to +1 {phoneNumber}.<br /><b>Test Code is 1234</b></p>
                      <label className="form-label text-uppercase text-muted mb-1" style={{ fontSize: '10px', fontWeight: '800', letterSpacing: '0.05em' }}>Enter 4-Digit OTP Code</label>
                      <input 
                        type="text" 
                        required 
                        maxLength={4}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="1234"
                        className="form-control text-center tracking-widest font-bold" 
                        style={{ fontSize: '20px', letterSpacing: '0.5em', boxShadow: 'none', borderRadius: '8px' }}
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="btn btn-dark w-full py-2 text-uppercase font-bold tracking-wider mt-1"
                      style={{ borderRadius: '8px', fontSize: '12px' }}
                    >
                      Verify & Log In
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setOtpSent(false)}
                      className="btn btn-link btn-sm text-dark p-0 text-decoration-none mt-1 font-semibold"
                      style={{ fontSize: '11px' }}
                    >
                      ← Change Phone Number
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Social Login Options */}
            {loginTab === 'social' && (
              <div className="d-flex flex-column gap-3">
                {/* Google Button */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin('google')}
                  className="btn btn-outline-dark d-flex align-items-center justify-content-center gap-3 py-2 border w-100 hover-scale"
                  style={{ borderRadius: '8px', fontSize: '13px', fontWeight: '600', backgroundColor: '#fff', transition: 'all 0.2s ease' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>

                {/* Facebook Button */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin('facebook')}
                  className="btn d-flex align-items-center justify-content-center gap-3 py-2 w-100 hover-scale text-white"
                  style={{ borderRadius: '8px', fontSize: '13px', fontWeight: '600', backgroundColor: '#1877F2', border: 'none', transition: 'all 0.2s ease' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>Continue with Facebook</span>
                </button>
              </div>
            )}

            {/* Simulated Note */}
            <p className="text-center text-muted small mt-4 mb-0" style={{ fontSize: '11px' }}>
              We respect your privacy. By connecting, you agree to our terms of delivery.
            </p>
          </div>
        </div>
      )}
    </header>
  )
}

Navigation.propTypes = {
  cart: PropTypes.object,
  orders: PropTypes.array,
  location: PropTypes.object,
  history: PropTypes.object,
  storeInfo: PropTypes.object,
  selectedCategory: PropTypes.string,
  setSelectedCategory: PropTypes.func,
  searchQuery: PropTypes.string,
  setSearchQuery: PropTypes.func,
  products: PropTypes.array,
}

export default withRouter(Navigation)
