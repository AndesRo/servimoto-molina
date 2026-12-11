import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import About from './components/About'
import Gallery from './components/Gallery'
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
        <Services />
        <Products />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
