import React, {useEffect, useState} from 'react'
import {
  Route,
  BrowserRouter as Router,
  Link,
} from 'react-router-dom'
import {AnimatedSwitch} from 'react-router-transition'
import axios from 'axios'

import localStorageService from './services/localstorage'
import productsService from './services/products'
import storeConfig from './config'

import Notification from './components/utils/Notification'
import Cart from './components/cart/Cart'
import Loader from './components/utils/Loader'
import Navigation from './components/Navigation'
import Order from './components/order/Order'
import Product from './components/Product'
import Store from './components/Store'

const App = () => {
  const [cart, setCart] = useState(localStorageService.getCart())
  const [orders, setOrders] = useState(localStorageService.getOrders())
  const [products, setProducts] = useState([])
  const [orderNotification, setOrderNotification] = useState([])
  const [cartNotification, setCartNotification] = useState([])
  const [connectionNotification, setConnectionNotification] = useState([])
  const [storeInfo, setStoreInfo] = useState(storeConfig)
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')

  // Init store information
  useEffect(() => {
    axios.get('/api/store')
      .then((response) => setStoreInfo({
        ...response.data,
        ...storeConfig,
      }))
      .catch(() => setConnectionNotification(['Sorry, there\'s a problem with the connection!', 'alert-danger']))
  }, [
    storeInfo.brand,
  ])

  // Update document title and description dynamically
  useEffect(() => {
    if (storeInfo.name && storeInfo.description) {
      document.title = `${storeInfo.name} | ${storeInfo.description}`
      let metaDesc = document.querySelector('meta[name="description"]')
      if (!metaDesc) {
        metaDesc = document.createElement('meta')
        metaDesc.setAttribute('name', 'description')
        document.head.appendChild(metaDesc)
      }
      metaDesc.setAttribute('content', storeInfo.description)
    }
  }, [storeInfo.name, storeInfo.description])

  // Init products
  useEffect(() => {
    productsService.getAll()
      .then((prods) => setProducts(prods))
  }, [])

  const productById = (id) => products.find((product) => product.sync_product.id === parseInt(id))

  const addToCart = (item) => {
    setCart(localStorageService.addToCart(item, cart))
    setCartNotification([`${item.name} has been added to your cart!`, 'alert-success'])
  }
  const removeFromCart = (index) => setCart(localStorageService.removeFromCart(index, cart))
  const applyDiscount = (code, amount) => setCart(localStorageService.applyDiscount(code, amount, cart))
  const clearCart = () => setCart(localStorageService.clearCart())

  const addOrder = (id) => setOrders(localStorageService.addOrder(id, orders))

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'ALL' || 
      (product.category && product.category.includes(selectedCategory));
    const matchesSearch = searchQuery === '' || 
      product.sync_product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  })

  return (
    <div>
      <main className="container-fluid p-0">
        <Notification notification={connectionNotification} setNotification={setConnectionNotification} />
        <Notification notification={orderNotification} setNotification={setOrderNotification} />
        <Notification notification={cartNotification} setNotification={setCartNotification} />
        <Router>
          <div>
            <Navigation 
              cart={cart} 
              orders={orders} 
              storeInfo={storeInfo} 
              selectedCategory={selectedCategory} 
              setSelectedCategory={setSelectedCategory} 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery} 
              products={products}
            />
            <div className={`alert alert-danger alert-dismissible fade show mx-3 ${typeof(Storage) !== 'undefined' ? 'd-none' : ''}`} role="alert">
              <button type="button" className="close" data-dismiss="alert" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
              Our store currently only supports modern browsers, sorry!
            </div>
            <div className="container px-4">
              <AnimatedSwitch
                atEnter={{opacity: 0}}
                atLeave={{opacity: 0}}
                atActive={{opacity: 1}}
                className="row switch-wrapper"
              >
                <Route exact path="/" render={() => <Store products={filteredProducts} selectedCategory={selectedCategory} />} />
                <Route exact path="/cart" render={() =>
                  <Cart
                    cart={cart}
                    removeFromCart={removeFromCart}
                    storeInfo={storeInfo}
                    applyDiscount={applyDiscount}
                    clearCart={clearCart} />
                } />
                <Route exact path="/product/:id" render={
                  ({match}) =>
                    productById(match.params.id) ?
                      <Product
                        product={productById(match.params.id)}
                        addToCart={addToCart} /> :
                      <Loader />
                } />
                <Route exact path="/order/:id" render={
                  ({match}) =>
                    <Order
                      orderId={parseInt(match.params.id)}
                      setOrderNotification={setOrderNotification}
                      addOrder={addOrder}
                      orders={orders}
                      storeInfo={storeInfo} />
                } />
              </AnimatedSwitch>
            </div>
            <footer className="bg-white mt-5 py-4 border-top">
              <div className="container text-center">
                {/* Copyright */}
                <p className="text-muted small mb-0" style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                  © {(new Date()).getFullYear()} KIRUTHIS FASHION. All rights reserved.
                </p>
              </div>
            </footer>
          </div>
        </Router>
      </main>
    </div>
  )
}

export default App
