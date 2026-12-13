import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Collection from './sections/Collection'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import { useEffect, useState } from 'react'
import { fetchProducts } from './data/sanity.js'

function App() {
  const [featuredSelection, setFeaturedSelection] = useState(null)

  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true

    fetchProducts()
      .then((items) => {
        if (!active) return
        setProducts(items)
        setStatus('ready')
      })
      .catch((error) => {
        if (!active) return
        console.error('Could not load products from Sanity', error)
        setStatus('error')
      })

    return () => {
      active = false
    }
  }, [])

  const featuredProduct = products.find((item) => item.featured)

  return (
    <>
      <Navbar />
      <Hero featuredProduct={featuredProduct} onSelectFeatured={setFeaturedSelection} />
      <About />
      <Collection products={products} status={status} featuredSelection={featuredSelection} />
      <Contact />
      <Footer />
    </>
  )
}

export default App
