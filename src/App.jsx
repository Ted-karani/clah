import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner';
import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { About } from './About';
import { Services } from './Services';
import { Pricing } from './Pricing';
import { HouseCalls } from './HouseCalls';
import { Gallery } from './Gallery';
import { Testimonials } from './Testimonials';
import { Contact } from './Contact';
import { Footer } from './Footer';

const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const HomePage = () => (
  <>
    <Hero />
    <Testimonials />
    <About />
  </>
)

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen" style={{ backgroundColor: '#F5E8EA' }}>
        <div
          className="fixed inset-0 pointer-events-none watercolor-texture"
          style={{ zIndex: -1 }}
        />
        <Toaster position="top-center" richColors />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/booking" element={<Contact />} />
            <Route path="/house-calls" element={<HouseCalls />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App