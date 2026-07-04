import React, {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import PropTypes from 'prop-types'
import currency from 'currency.js'
import Loader from './utils/Loader'
import {getProductImage} from '../utils/images'
import heroBanner from '../assets/images/unclefox_hero_banner_1783098950688.jpg'

// Import direct images for the Discover section to match the mockups perfectly
import catJablaSets from '../assets/images/cat_jabla_sets_1783100470399.jpg'
import catMuslinJabla from '../assets/images/cat_muslin_jabla_1783100483425.jpg'
import catMuslinFrocks from '../assets/images/cat_muslin_frocks_1783100495694.jpg'
import catSwaddles from '../assets/images/cat_swaddles_1783100508118.jpg'
import catShorts from '../assets/images/cat_shorts_1783100520131.jpg'

const Store = ({products = [], selectedCategory}) => {
  const [activeSubcategory, setActiveSubcategory] = useState(null)
  const [activeFaq, setActiveFaq] = useState(null)

  // Reset subcategory filter whenever the main category changes
  useEffect(() => {
    setActiveSubcategory(null)
  }, [selectedCategory])

  // Subcategories mapping for newborn, baby girl, baby boy, girls, boys, ladies, men
  const categorySubcategories = {
    'BABY GIRL': {
      age: '6 Months – 3 Years',
      items: ['NEW BABY COLLECTION', 'SHORTS', 'DRESSES', 'SHOES', 'CASUAL WEAR', 'PARTY WEAR', 'ACCESSORIES']
    },
    'BABY BOY': {
      age: '6 Months – 3 Years',
      items: ['NEW BABY COLLECTION', 'SHORTS', 'T-SHIRTS', 'SHOES', 'CASUAL WEAR', 'ACCESSORIES']
    },
    'GIRLS': {
      age: '3 Years – 12 Years',
      items: ['DRESSES', 'SHORTS', 'SHOES', 'SANDALS', 'CASUAL WEAR', 'PARTY WEAR', 'ACCESSORIES']
    },
    'BOYS': {
      age: '3 Years – 12 Years',
      items: ['T-SHIRTS', 'SHORTS', 'SHOES', 'CASUAL WEAR', 'ACCESSORIES']
    },
    'LADIES': {
      age: "Women's Luxury Wardrobe",
      items: ['DRESSES', 'SHORTS', 'SHOES', 'SANDALS', 'CASUAL WEAR', 'PARTY WEAR', 'ACCESSORIES']
    },
    'MEN': {
      age: "Men's Premium Attire",
      items: ['T-SHIRTS', 'SHORTS', 'SHOES', 'CASUAL WEAR', 'ACCESSORIES']
    }
  }

  // Filter products by selected category and subcategory
  const displayedProducts = products ? products.filter((product) => {
    // 1. Check main category match
    const matchesCategory = selectedCategory === 'ALL' || 
      (product.category && product.category.some(cat => cat.toUpperCase() === selectedCategory.toUpperCase()));
    
    if (!matchesCategory) return false;

    // 2. Check subcategory match
    if (!activeSubcategory) return true;
    return product.category && product.category.some(cat => cat.toUpperCase() === activeSubcategory.toUpperCase());
  }) : []

  const handleSubcategoryClick = (sub) => {
    if (activeSubcategory === sub) {
      setActiveSubcategory(null) // toggle off
    } else {
      setActiveSubcategory(sub)
    }
  }

  const currentConfig = categorySubcategories[selectedCategory]

  // Scroll to catalog section helper
  const scrollToCatalog = () => {
    const element = document.getElementById('catalog-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="w-100">
      {/* 1st, 2nd, 3rd Image: Dual Column Layout for Selected Categories */}
      {selectedCategory !== 'ALL' && currentConfig ? (
        <div className="row g-0 align-items-stretch mb-5 overflow-hidden rounded bg-white shadow-sm" style={{ minHeight: '340px' }}>
          {/* Left Column: Subcategory Sidebar */}
          <div className="col-lg-3 col-md-4 col-12 p-4 p-md-5 d-flex flex-column justify-content-center border-end" style={{ backgroundColor: '#FAFAFA' }}>
            <span className="text-muted font-italic mb-2" style={{ fontFamily: 'Georgia, serif', fontSize: '15px' }}>
              {currentConfig.age}
            </span>
            <h5 className="text-uppercase tracking-widest font-bold mb-4" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '12px', letterSpacing: '0.15em' }}>
              COLLECTIONS
            </h5>
            <div className="d-flex flex-column gap-3">
              {currentConfig.items.map((sub) => {
                const isActive = activeSubcategory === sub
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => handleSubcategoryClick(sub)}
                    className="btn btn-link p-0 text-start text-decoration-none text-uppercase-link"
                    style={{
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontWeight: isActive ? '800' : '500',
                      fontSize: '13px',
                      letterSpacing: '0.05em',
                      color: isActive ? '#000000' : '#888888',
                      transition: 'all 0.2s ease',
                      borderLeft: isActive ? '3px solid #000000' : '3px solid transparent',
                      paddingLeft: isActive ? '10px' : '0'
                    }}
                  >
                    {sub}
                  </button>
                )
              })}
            </div>
            {activeSubcategory && (
              <button 
                onClick={() => setActiveSubcategory(null)}
                className="btn btn-sm btn-outline-dark mt-4 text-uppercase align-self-start"
                style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.05em', borderRadius: '4px' }}
              >
                Clear Filter &times;
              </button>
            )}
          </div>

          {/* Right Column: Hero Banner Image */}
          <div className="col-lg-9 col-md-8 col-12 position-relative" style={{ minHeight: '320px' }}>
            <img 
              src={heroBanner} 
              alt={`${selectedCategory} Collection Banner`} 
              className="w-100 h-100 object-cover"
              style={{ 
                objectPosition: 'center',
                minHeight: '320px'
              }} 
            />
            <div className="position-absolute inset-0 bg-black bg-opacity-20 d-flex flex-column justify-content-end p-4 p-md-5">
              <h2 className="text-white font-serif font-bold text-uppercase mb-2" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '28px', letterSpacing: '0.05em' }}>
                {selectedCategory}
              </h2>
              <p className="text-light mb-0 small" style={{ maxWidth: '500px' }}>
                Handpicked collections made with organic premium linen, combed cotton, and custom dyes for ultimate luxury and comfort.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Premium Hero Banner Section for Home / ALL */
        selectedCategory === 'ALL' && (
          <div className="position-relative mb-5 overflow-hidden rounded shadow-sm hero-container" style={{ height: '520px' }}>
            <img 
              src={heroBanner} 
              alt="Kiruthis Fashion Baby and Kids Collection" 
              className="w-100 h-100 object-cover"
              style={{ 
                objectPosition: 'center', 
                filter: 'brightness(0.92)',
                transition: 'transform 1s ease'
              }} 
            />
            <div className="position-absolute bottom-0 start-0 w-100 p-4 p-md-5 d-flex flex-column justify-content-end bg-gradient-to-t" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)', height: '60%' }}>
              <span className="text-white text-uppercase tracking-widest font-semibold mb-2" style={{ fontSize: '11px', letterSpacing: '0.25em' }}>
                Organic & Conscious Luxury Playwear
              </span>
              <h1 className="text-white font-serif mb-3 font-bold display-4" style={{ fontFamily: '"Space Grotesk", sans-serif', letterSpacing: '-0.02em', fontWeight: '900' }}>
                The Sunshine Clothesline
              </h1>
              <p className="text-light d-none d-md-block mb-4" style={{ fontSize: '15px', maxWidth: '620px', lineHeight: '1.6', opacity: '0.9' }}>
                Discover our signature hand-crafted essentials made from 100% certified premium organic linen, mulberry silk, and combed cotton. Crafted to breathe, move, and play beautifully under the warm skies.
              </p>
              <div>
                <button 
                  onClick={scrollToCatalog}
                  className="btn btn-light px-4 py-3 text-uppercase font-bold tracking-wider hover-scale"
                  style={{ fontSize: '12px', fontWeight: '700', borderRadius: '8px', boxShadow: '0 4px 15px rgba(255,255,255,0.2)' }}
                >
                  Explore Collections ↓
                </button>
              </div>
            </div>
          </div>
        )
      )}

      {/* Brand Values / Trust Badges Section */}
      {selectedCategory === 'ALL' && (
        <div className="bg-white rounded-4 shadow-sm py-4 px-4 px-md-5 mb-5 border">
          <div className="row g-4 text-center">
            <div className="col-md-3 col-6 border-end-md">
              <div className="p-2">
                <span className="fs-3">🌱</span>
                <h6 className="font-bold text-dark mb-1 mt-2 text-uppercase" style={{ fontSize: '12px', fontFamily: '"Space Grotesk", sans-serif', letterSpacing: '0.1em' }}>100% Certified Organic</h6>
                <p className="text-muted mb-0 small" style={{ fontSize: '11px' }}>Ultra-soft combed cotton & linen</p>
              </div>
            </div>
            <div className="col-md-3 col-6 border-end-md">
              <div className="p-2">
                <span className="fs-3">🎁</span>
                <h6 className="font-bold text-dark mb-1 mt-2 text-uppercase" style={{ fontSize: '12px', fontFamily: '"Space Grotesk", sans-serif', letterSpacing: '0.1em' }}>Artisan Packaging</h6>
                <p className="text-muted mb-0 small" style={{ fontSize: '11px' }}>Luxury gift wraps & tissue envelopes</p>
              </div>
            </div>
            <div className="col-md-3 col-6 border-end-md">
              <div className="p-2">
                <span className="fs-3">🚚</span>
                <h6 className="font-bold text-dark mb-1 mt-2 text-uppercase" style={{ fontSize: '12px', fontFamily: '"Space Grotesk", sans-serif', letterSpacing: '0.1em' }}>Global Express Delivery</h6>
                <p className="text-muted mb-0 small" style={{ fontSize: '11px' }}>Tracked premium air couriers</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="p-2">
                <span className="fs-3">🛡️</span>
                <h6 className="font-bold text-dark mb-1 mt-2 text-uppercase" style={{ fontSize: '12px', fontFamily: '"Space Grotesk", sans-serif', letterSpacing: '0.1em' }}>Concierge Support</h6>
                <p className="text-muted mb-0 small" style={{ fontSize: '11px' }}>24/7 dedicated sizing guidance</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4th Image: Discover Category Carousel/Grid */}
      <div className="discover-section my-5 py-2">
        <div className="text-center mb-4">
          <h3 
            className="text-dark font-bold text-uppercase tracking-widest" 
            style={{ 
              fontFamily: '"Space Grotesk", sans-serif', 
              fontSize: '20px', 
              letterSpacing: '0.25em',
              fontWeight: '800',
              opacity: '0.9'
            }}
          >
            DISCOVER THE COLLECTIONS
          </h3>
          <p className="text-muted small">Select a style capsule to filter our premium listings instantly.</p>
        </div>

        {/* 5 columns of Discover categories */}
        <div className="row row-cols-2 row-cols-md-5 g-3">
          {/* 1. Jabla Sets */}
          <div className="col">
            <div 
              onClick={() => handleSubcategoryClick('NEW BABY COLLECTION')}
              className="position-relative overflow-hidden rounded-3 shadow-sm hover-scale cursor-pointer" 
              style={{ height: '240px', transition: 'all 0.3s ease' }}
            >
              <img src={catJablaSets} alt="New Baby Collection" className="w-100 h-100 object-cover" />
              <div className="position-absolute bottom-3 start-50 translate-middle-x w-100 px-3">
                <button 
                  type="button"
                  className={`btn w-100 text-uppercase text-nowrap shadow-sm font-bold ${activeSubcategory === 'NEW BABY COLLECTION' ? 'btn-dark' : 'btn-white text-dark bg-white'}`}
                  style={{ fontSize: '10px', letterSpacing: '0.05em', padding: '10px 4px', borderRadius: '4px' }}
                >
                  NEW BABY CAPSULE
                </button>
              </div>
            </div>
          </div>

          {/* 2. Dresses */}
          <div className="col">
            <div 
              onClick={() => handleSubcategoryClick('DRESSES')}
              className="position-relative overflow-hidden rounded-3 shadow-sm hover-scale cursor-pointer" 
              style={{ height: '240px', transition: 'all 0.3s ease' }}
            >
              <img src={catMuslinFrocks} alt="Dresses" className="w-100 h-100 object-cover" />
              <div className="position-absolute bottom-3 start-50 translate-middle-x w-100 px-3">
                <button 
                  type="button"
                  className={`btn w-100 text-uppercase text-nowrap shadow-sm font-bold ${activeSubcategory === 'DRESSES' ? 'btn-dark' : 'btn-white text-dark bg-white'}`}
                  style={{ fontSize: '10px', letterSpacing: '0.05em', padding: '10px 4px', borderRadius: '4px' }}
                >
                  LUXURY DRESSES
                </button>
              </div>
            </div>
          </div>

          {/* 3. Shorts */}
          <div className="col">
            <div 
              onClick={() => handleSubcategoryClick('SHORTS')}
              className="position-relative overflow-hidden rounded-3 shadow-sm hover-scale cursor-pointer" 
              style={{ height: '240px', transition: 'all 0.3s ease' }}
            >
              <img src={catShorts} alt="Shorts" className="w-100 h-100 object-cover" />
              <div className="position-absolute bottom-3 start-50 translate-middle-x w-100 px-3">
                <button 
                  type="button"
                  className={`btn w-100 text-uppercase text-nowrap shadow-sm font-bold ${activeSubcategory === 'SHORTS' ? 'btn-dark' : 'btn-white text-dark bg-white'}`}
                  style={{ fontSize: '10px', letterSpacing: '0.05em', padding: '10px 4px', borderRadius: '4px' }}
                >
                  CHINO SHORTS
                </button>
              </div>
            </div>
          </div>

          {/* 4. Casual Wear */}
          <div className="col">
            <div 
              onClick={() => handleSubcategoryClick('CASUAL WEAR')}
              className="position-relative overflow-hidden rounded-3 shadow-sm hover-scale cursor-pointer" 
              style={{ height: '240px', transition: 'all 0.3s ease' }}
            >
              <img src={catMuslinJabla} alt="Casual Wear" className="w-100 h-100 object-cover" />
              <div className="position-absolute bottom-3 start-50 translate-middle-x w-100 px-3">
                <button 
                  type="button"
                  className={`btn w-100 text-uppercase text-nowrap shadow-sm font-bold ${activeSubcategory === 'CASUAL WEAR' ? 'btn-dark' : 'btn-white text-dark bg-white'}`}
                  style={{ fontSize: '10px', letterSpacing: '0.05em', padding: '10px 4px', borderRadius: '4px' }}
                >
                  CASUAL CAPSULE
                </button>
              </div>
            </div>
          </div>

          {/* 5. Accessories */}
          <div className="col">
            <div 
              onClick={() => handleSubcategoryClick('ACCESSORIES')}
              className="position-relative overflow-hidden rounded-3 shadow-sm hover-scale cursor-pointer" 
              style={{ height: '240px', transition: 'all 0.3s ease' }}
            >
              <img src={catSwaddles} alt="Accessories" className="w-100 h-100 object-cover" />
              <div className="position-absolute bottom-3 start-50 translate-middle-x w-100 px-3">
                <button 
                  type="button"
                  className={`btn w-100 text-uppercase text-nowrap shadow-sm font-bold ${activeSubcategory === 'ACCESSORIES' ? 'btn-dark' : 'btn-white text-dark bg-white'}`}
                  style={{ fontSize: '10px', letterSpacing: '0.05em', padding: '10px 4px', borderRadius: '4px' }}
                >
                  ACCESSORIES
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Title, Breadcrumbs & Catalog */}
      <div id="catalog-section" className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom pt-5">
        <div>
          <span className="text-muted text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.15em' }}>
            KIRUTHIS FASHION / {selectedCategory === 'ALL' ? 'EXCLUSIVE CATALOG' : selectedCategory}
          </span>
          <h2 className="mt-1 font-bold text-dark text-uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '20px', letterSpacing: '0.05em' }}>
            {activeSubcategory ? `${activeSubcategory} SELECTION` : `${selectedCategory} COLLECTION`}
          </h2>
        </div>
        <div className="text-muted d-none d-sm-block" style={{ fontSize: '13px' }}>
          Showing <b>{displayedProducts.length}</b> exquisite styles
        </div>
      </div>

      {/* Product Catalog Grid */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 justify-content-center mb-5">
        {
          displayedProducts.length > 0 ?
            displayedProducts.map((product) => {
              const firstVariant = product.sync_variants[0];
              const categoriesList = product.category || [];
              const mappedImage = getProductImage(product.sync_product.thumbnail_url, product.sync_product.name)
              return (
                <div className="col p-2" key={product.sync_product.id}>
                  <div className="card h-100 border-0 shadow-sm store-product-card transition" style={{ borderRadius: '16px', overflow: 'hidden', backgroundColor: '#FAFAFA' }}>
                    <div className="position-relative overflow-hidden bg-light" style={{ height: '320px' }}>
                      <img 
                        className="w-100 h-100 object-cover product-thumbnail" 
                        src={mappedImage} 
                        alt={product.sync_product.name} 
                        style={{ objectPosition: 'center', transition: 'transform 0.5s ease' }}
                      />
                      {/* Category Tag on the Card */}
                      <div className="position-absolute top-3 start-3 d-flex flex-wrap gap-1">
                        {categoriesList.slice(0, 2).map((cat) => (
                          <span key={cat} className="badge bg-white text-dark shadow-sm border px-2 py-1 text-uppercase" style={{ fontSize: '9px', fontWeight: '700', letterSpacing: '0.05em', borderRadius: '4px' }}>
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="card-body d-flex flex-column p-4 bg-white">
                      <span className="text-muted text-uppercase mb-1" style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: '700' }}>
                        Artisanal Organic Wear
                      </span>
                      <h4 className="card-title text-dark font-semibold mb-2" style={{ fontFamily: '"Space Grotesk", "Inter", sans-serif', fontSize: '15px', lineHeight: '1.4' }}>
                        {product.sync_product.name}
                      </h4>
                      <p className="card-text text-muted text-sm line-clamp-2 mb-4" style={{ fontSize: '12px', lineHeight: '1.5', height: '36px', overflow: 'hidden' }}>
                        {product.description}
                      </p>
                      <div className="mt-auto d-flex align-items-center justify-content-between pt-3 border-top">
                        <span className="font-bold text-dark" style={{ fontSize: '16px', fontWeight: '800' }}>
                          {currency(firstVariant.retail_price).format(true)}
                        </span>
                        <Link 
                          className="btn btn-outline-dark px-3 py-2 stretched-link" 
                          to={`/product/${product.sync_product.id}`} 
                          role="button"
                          style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', borderRadius: '6px' }}
                        >
                          EXPLORE STYLE
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )
            }) : (
              <div className="col-12 py-5 text-center">
                <div className="py-4">
                  <p className="text-muted">No items match your selected style capsule.</p>
                  <button 
                    type="button" 
                    onClick={() => setActiveSubcategory(null)} 
                    className="btn btn-outline-dark btn-sm mt-2"
                    style={{ borderRadius: '6px' }}
                  >
                    Reset Filter
                  </button>
                </div>
              </div>
            )
        }
      </div>

      {/* Homepage Extended Sections: Brand Lookbook & Editorial Story */}
      {selectedCategory === 'ALL' && (
        <>
          {/* Lookbook / Mid Banner */}
          <div className="row g-0 align-items-center bg-dark text-white rounded-4 overflow-hidden mb-5 shadow-lg">
            <div className="col-md-6 p-4 p-md-5">
              <span className="text-uppercase tracking-widest font-semibold" style={{ fontSize: '10px', letterSpacing: '0.25em', color: '#9CA3AF' }}>
                SUMMER COLLECTION LOOKBOOK
              </span>
              <h3 className="font-serif font-bold text-white mt-2 mb-3 display-6" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                Soft Tones & Unrestricted Play
              </h3>
              <p className="small mb-4 text-light" style={{ opacity: '0.85', lineHeight: '1.7' }}>
                Our designer garments embrace muted earthy tones and lightweight knit weaves to maximize comfort. Each button-down, swaddle, and romper is meticulously tested against high physical play thresholds to guarantee long-lasting luxury.
              </p>
              <button 
                type="button" 
                onClick={scrollToCatalog}
                className="btn btn-outline-light px-4 py-2 font-bold tracking-wider text-uppercase"
                style={{ fontSize: '11px', borderRadius: '6px' }}
              >
                View Curated Lookbook
              </button>
            </div>
            <div className="col-md-6" style={{ minHeight: '340px' }}>
              <img 
                src="https://images.unsplash.com/photo-1519689680058-324335c77eb2?w=800&auto=format&fit=crop&q=80" 
                alt="Earthy Kids Tones" 
                className="w-100 h-100 object-cover" 
                style={{ minHeight: '340px' }}
              />
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="bg-light rounded-4 p-4 p-md-5 mb-5 border">
            <div className="text-center mb-5">
              <span className="text-muted text-uppercase tracking-widest font-semibold" style={{ fontSize: '10px', letterSpacing: '0.2em' }}>VERIFIED CUSTOMER EXPERIENCE</span>
              <h3 className="font-serif font-bold text-dark mt-2 mb-2 text-uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '20px' }}>What Parents Say</h3>
              <div className="d-flex justify-content-center gap-1 text-warning fs-5">★★★★★</div>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="bg-white p-4 rounded-3 shadow-sm h-100 d-flex flex-column justify-content-between border">
                  <p className="text-muted small italic mb-4" style={{ lineHeight: '1.6' }}>
                    "The organic cotton Jabla set is amazingly soft! My daughter has very sensitive skin, and this is the only fabric she wears all day without scratching. Beautiful soft pastel colors too."
                  </p>
                  <div>
                    <span className="font-bold text-dark d-block" style={{ fontSize: '12px', fontWeight: '700' }}>Emily R.</span>
                    <span className="text-muted small" style={{ fontSize: '10px' }}>Verified Buyer • California</span>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="bg-white p-4 rounded-3 shadow-sm h-100 d-flex flex-column justify-content-between border">
                  <p className="text-muted small italic mb-4" style={{ lineHeight: '1.6' }}>
                    "Bespoke packaging and incredibly fast shipping! I ordered a few linen dress pieces and shoes for my daughter's birthday party. The presentation alone felt like high-end French luxury."
                  </p>
                  <div>
                    <span className="font-bold text-dark d-block" style={{ fontSize: '12px', fontWeight: '700' }}>Michael S.</span>
                    <span className="text-muted small" style={{ fontSize: '10px' }}>Verified Buyer • United Kingdom</span>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="bg-white p-4 rounded-3 shadow-sm h-100 d-flex flex-column justify-content-between border">
                  <p className="text-muted small italic mb-4" style={{ lineHeight: '1.6' }}>
                    "The silk wrap dress and suede loafer models for my husband are gorgeous. Kiruthis Fashion has expanded into Men & Ladies collections so well. Exceptional customer assistance!"
                  </p>
                  <div>
                    <span className="font-bold text-dark d-block" style={{ fontSize: '12px', fontWeight: '700' }}>Sophia K.</span>
                    <span className="text-muted small" style={{ fontSize: '10px' }}>Verified Buyer • Finland</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Premium FAQ Accordion Section */}
          <div className="bg-white rounded-4 border p-4 p-md-5 mb-5 shadow-sm">
            <div className="text-center mb-4">
              <span className="text-muted text-uppercase tracking-widest font-semibold" style={{ fontSize: '10px', letterSpacing: '0.2em' }}>HELP & CONCIERGE</span>
              <h3 className="font-serif font-bold text-dark mt-2 mb-2 text-uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '20px' }}>Frequently Asked Questions</h3>
            </div>

            <div className="d-flex flex-column gap-3 max-w-2xl mx-auto" style={{ maxWidth: '700px', margin: '0 auto' }}>
              {/* FAQ 1 */}
              <div className="border-bottom pb-3">
                <button 
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === 1 ? null : 1)}
                  className="btn btn-link w-100 d-flex justify-content-between align-items-center text-decoration-none text-dark p-0 font-semibold"
                  style={{ fontSize: '14.5px', fontFamily: '"Space Grotesk", sans-serif' }}
                >
                  <span>Are your garments hypoallergenic and safe for infants?</span>
                  <span className="fs-5">{activeFaq === 1 ? '−' : '+'}</span>
                </button>
                {activeFaq === 1 && (
                  <p className="text-muted small mt-2 mb-0" style={{ lineHeight: '1.6' }}>
                    Absolutely. All baby clothing models are woven from 100% certified combed organic cotton, flax-linen, and organic silk. We apply safe, heavy metal-free vegetable dyes that are hypoallergenic for infants.
                  </p>
                )}
              </div>

              {/* FAQ 2 */}
              <div className="border-bottom pb-3">
                <button 
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === 2 ? null : 2)}
                  className="btn btn-link w-100 d-flex justify-content-between align-items-center text-decoration-none text-dark p-0 font-semibold"
                  style={{ fontSize: '14.5px', fontFamily: '"Space Grotesk", sans-serif' }}
                >
                  <span>How long does the regional express shipping take?</span>
                  <span className="fs-5">{activeFaq === 2 ? '−' : '+'}</span>
                </button>
                {activeFaq === 2 && (
                  <p className="text-muted small mt-2 mb-0" style={{ lineHeight: '1.6' }}>
                    Regional deliveries take between 3-5 business days. Once an order is processed, you will receive an active tracking code to follow your package's express courier journey.
                  </p>
                )}
              </div>

              {/* FAQ 3 */}
              <div className="border-bottom pb-3">
                <button 
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === 3 ? null : 3)}
                  className="btn btn-link w-100 d-flex justify-content-between align-items-center text-decoration-none text-dark p-0 font-semibold"
                  style={{ fontSize: '14.5px', fontFamily: '"Space Grotesk", sans-serif' }}
                >
                  <span>Can I request premium luxury gift wrapping?</span>
                  <span className="fs-5">{activeFaq === 3 ? '−' : '+'}</span>
                </button>
                {activeFaq === 3 && (
                  <p className="text-muted small mt-2 mb-0" style={{ lineHeight: '1.6' }}>
                    Yes, every order includes complimentary artisan tissue wrapping. You can also opt for our heavy cardboard embossed chests and personal letter inserts at checkout.
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

Store.propTypes = {
  products: PropTypes.array,
  selectedCategory: PropTypes.string,
}

export default Store
