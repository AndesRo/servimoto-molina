import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandsStrip from './components/BrandsStrip'
import Services from './components/Services'
import Products from './components/Products'
import About from './components/About'
import BikeParts from './components/BikeParts'
import Gallery from './components/Gallery'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import { useReveal } from './hooks'
import './App.css'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#servicios">Saltar al contenido</a>
      <Navbar />
      <main>
        <Hero />
        <BrandsStrip />
        <Services />
        <Products />
        <About />
        <BikeParts />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}