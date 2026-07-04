import React, {useState} from 'react'
import PropTypes from 'prop-types'
import currency from 'currency.js'
import {Link} from 'react-router-dom'
import {getProductImage} from '../utils/images'

const Product = ({product, addToCart}) => {
  const [image, setImage] = useState(0)
  const [variant, setVariant] = useState(product.sync_variants[0].id)
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [addedNotification, setAddedNotification] = useState(false)

  const submitAddCart = (event) => {
    event.preventDefault()
    const selected = product.sync_variants.find((vari) => vari.id === variant)
    addToCart(selected)
    
    // Show premium toast notification
    setAddedNotification(true)
    setTimeout(() => {
      setAddedNotification(false)
    }, 4000)
  }

  const switchImage = (next) => setImage((next ? image + 1 : Math.abs(image - 1)) % images.length)

  const images = [getProductImage(product.sync_product.thumbnail_url, product.sync_product.name)]
  const currentVariant = product.sync_variants.find((vari) => vari.id === variant)

  return (
    <div className="container py-4 position-relative">
      
      {/* Floating Modern Luxury Added-to-Cart Toast */}
      {addedNotification && (
        <div 
          className="position-fixed top-4 start-50 translate-middle-x bg-dark text-white px-4 py-3 shadow-lg d-flex align-items-center gap-3 animation-slide-down"
          style={{ 
            zIndex: 3000, 
            borderRadius: '12px', 
            minWidth: '320px', 
            backgroundColor: '#111111',
            border: '1px solid #333',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}
        >
          <div className="fs-4">🛍️</div>
          <div className="text-start flex-grow-1">
            <p className="mb-0 font-bold" style={{ fontSize: '13px', letterSpacing: '0.05em' }}>ADDED TO SHOPPING BAG</p>
            <p className="mb-0 text-muted small" style={{ fontSize: '11px' }}>{product.sync_product.name} ({currentVariant?.name.replace(product.sync_product.name + ' - ', '')})</p>
          </div>
          <Link to="/cart" className="btn btn-sm btn-light font-bold text-uppercase" style={{ fontSize: '10px', borderRadius: '4px' }}>
            View Cart
          </Link>
        </div>
      )}

      {/* Breadcrumb navigation */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb bg-transparent p-0" style={{ fontSize: '13px' }}>
          <li className="breadcrumb-item">
            <Link to="/" className="text-dark text-decoration-none">Home</Link>
          </li>
          <li className="breadcrumb-item active text-muted" aria-current="page">
            {product.sync_product.name}
          </li>
        </ol>
      </nav>

      <div className="row g-5">
        {/* Left: Product Image */}
        <div className="col-md-6 col-12">
          <div className="card border-0 bg-light p-2" style={{ borderRadius: '16px', overflow: 'hidden' }}>
            <div className="position-relative" style={{ minHeight: '400px', height: '100%' }}>
              <img 
                className="img-fluid w-100 object-cover" 
                src={images[image]} 
                alt={product.sync_product.name} 
                style={{ borderRadius: '12px', minHeight: '400px' }}
              />
              {images.length > 1 && (
                <div className="position-absolute bottom-3 start-50 translate-middle-x bg-white rounded-pill px-3 py-1 shadow-sm d-flex gap-2">
                  <button onClick={() => switchImage(false)} className="btn btn-sm btn-link text-dark p-0 text-decoration-none">Back</button>
                  <span className="text-muted">|</span>
                  <button onClick={() => switchImage(true)} className="btn btn-sm btn-link text-dark p-0 text-decoration-none">Next</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Product Details & Add to Cart */}
        <div className="col-md-6 col-12 d-flex flex-column justify-content-center">
          <div className="ps-md-4">
            <span className="text-muted text-uppercase tracking-widest font-semibold mb-2 d-inline-block" style={{ fontSize: '11px', letterSpacing: '0.15em' }}>
              KIRUTHIS FASHION BOUTIQUE
            </span>
            <h1 className="text-dark font-serif mb-3 font-bold display-5" style={{ fontFamily: '"Space Grotesk", sans-serif', letterSpacing: '-0.02em' }}>
              {product.sync_product.name}
            </h1>
            <h3 className="text-dark mb-4" style={{ fontFamily: '"Inter", sans-serif', fontWeight: '700' }}>
              {currentVariant ? currency(currentVariant.retail_price).format(true) : '...'}
            </h3>
            
            <hr className="my-4" />

            <p className="text-muted mb-4" style={{ fontSize: '15px', lineHeight: '1.7' }}>
              {product.description}
            </p>

            <form className="mt-4" onSubmit={(e) => submitAddCart(e)}>
              <div className="form-group mb-4">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <label className="form-label text-uppercase text-muted tracking-wider mb-0" style={{ fontSize: '11px', fontWeight: '700' }}>
                    Select Size / Age:
                  </label>
                  <button 
                    type="button" 
                    onClick={() => setShowSizeGuide(true)}
                    className="btn btn-link p-0 text-dark text-decoration-none font-semibold"
                    style={{ fontSize: '11px', letterSpacing: '0.05em' }}
                  >
                    📐 SIZING CHART
                  </button>
                </div>
                
                <div className="d-flex flex-wrap gap-2">
                  {product.sync_variants.map((vari) => {
                    const isSelected = vari.id === variant;
                    return (
                      <button
                        key={vari.id}
                        type="button"
                        onClick={() => setVariant(vari.id)}
                        className="btn px-4 py-2 text-center transition"
                        style={{
                          fontSize: '13px',
                          fontWeight: '600',
                          borderRadius: '8px',
                          border: isSelected ? '2px solid #000' : '1px solid #dee2e6',
                          backgroundColor: isSelected ? '#000000' : '#ffffff',
                          color: isSelected ? '#ffffff' : '#333333',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {vari.name.replace(product.sync_product.name + ' - ', '')}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="pt-3">
                <button 
                  type="submit" 
                  className="btn btn-dark w-100 py-3 text-uppercase font-bold tracking-widest hover-scale btn-premium-glow"
                  style={{
                    borderRadius: '10px',
                    fontSize: '14px',
                    letterSpacing: '0.1em',
                    fontWeight: '700',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Add to shopping bag
                </button>
              </div>
            </form>

            {/* Premium Guarantee Badges */}
            <div className="row g-3 mt-5 pt-4 border-top">
              <div className="col-6 d-flex align-items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-success">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span className="text-muted" style={{ fontSize: '12px', fontWeight: '500' }}>100% Organic Linen</span>
              </div>
              <div className="col-6 d-flex align-items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-success">
                  <path d="M12 2a10 10 0 0 1 7.54 16.59l-1.42-1.42A8 8 0 1 0 12 20v2a10 10 0 0 1-10-10zm0 4a6 6 0 1 0 0 12v-2a4 4 0 1 1 0-8z" />
                </svg>
                <span className="text-muted" style={{ fontSize: '12px', fontWeight: '500' }}>Express Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Luxury Size Guide Modal Overlay */}
      {showSizeGuide && (
        <div className="position-fixed inset-0 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 2500, top:0, left:0, right:0, bottom:0 }}>
          <div className="card border-0 shadow-lg p-4 p-md-5 bg-white position-relative" style={{ borderRadius: '24px', width: '100%', maxWidth: '500px', margin: '20px', animation: 'scaleUp 0.3s ease' }}>
            {/* Close Button */}
            <button 
              type="button" 
              onClick={() => setShowSizeGuide(false)}
              className="position-absolute top-3 end-3 btn btn-link p-2 text-decoration-none text-dark"
              style={{ fontSize: '20px', fontWeight: 'bold' }}
            >
              &times;
            </button>

            <div className="text-center mb-4">
              <span className="text-muted text-uppercase tracking-widest font-semibold" style={{ fontSize: '10px', letterSpacing: '0.2em' }}>SIZE CHART & FIT GUIDELINES</span>
              <h3 className="font-serif font-bold text-dark mt-1 text-uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '18px' }}>Find Your Fit</h3>
            </div>

            <div className="table-responsive">
              <table className="table table-bordered table-striped text-center align-middle" style={{ fontSize: '12.5px' }}>
                <thead className="table-dark">
                  <tr>
                    <th>Tag / Age</th>
                    <th>Height (in)</th>
                    <th>Chest (in)</th>
                    <th>Waist (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Infant / Kid sizes */}
                  <tr className="table-secondary"><td colSpan={4} className="text-start ps-3 font-bold" style={{ fontSize: '11px' }}>INFANT & KIDS</td></tr>
                  <tr>
                    <td>6-12M</td>
                    <td>26" – 29"</td>
                    <td>18" – 19"</td>
                    <td>18.5"</td>
                  </tr>
                  <tr>
                    <td>12-18M</td>
                    <td>29" – 32"</td>
                    <td>19" – 20"</td>
                    <td>19"</td>
                  </tr>
                  <tr>
                    <td>18-24M</td>
                    <td>32" – 35"</td>
                    <td>20" – 21"</td>
                    <td>19.5"</td>
                  </tr>
                  <tr>
                    <td>2-3Y / 3-4Y</td>
                    <td>35" – 41"</td>
                    <td>21" – 22"</td>
                    <td>20.5"</td>
                  </tr>
                  {/* Adult / Ladies / Men sizes */}
                  <tr className="table-secondary"><td colSpan={4} className="text-start ps-3 font-bold" style={{ fontSize: '11px' }}>ADULT COLLECTIONS</td></tr>
                  <tr>
                    <td>Small (S)</td>
                    <td>5'5" – 5'8"</td>
                    <td>34" – 36"</td>
                    <td>28" – 30"</td>
                  </tr>
                  <tr>
                    <td>Medium (M)</td>
                    <td>5'8" – 5'11"</td>
                    <td>38" – 40"</td>
                    <td>32" – 34"</td>
                  </tr>
                  <tr>
                    <td>Large (L)</td>
                    <td>5'11" – 6'2"</td>
                    <td>42" – 44"</td>
                    <td>36" – 38"</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-muted small mt-3 mb-0" style={{ fontSize: '11.5px', lineHeight: '1.5' }}>
              💡 <b>Tip:</b> If your infant is between sizes, we recommend selecting the next size up to ensure unrestricted play and comfort under warm skies.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

Product.propTypes = {
  product: PropTypes.object,
  addToCart: PropTypes.func,
}

export default Product
