import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Collection from './sections/Collection'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import { useState } from 'react'

function App() {
  const [featuredSelection, setFeaturedSelection] = useState(null)

  return (
    <>
      <Navbar />
      <Hero onSelectFeatured={setFeaturedSelection} />
      <About />
      <Collection featuredSelection={featuredSelection} />
      <Contact />
      <Footer />
    </>
  )
}

export default App