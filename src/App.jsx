import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import MobileActionBar from './components/MobileActionBar.jsx'
import Home from './pages/Home.jsx'
import Book from './pages/Book.jsx'
import Checkout from './pages/Checkout.jsx'
import Confirmation from './pages/Confirmation.jsx'
import { BUSINESS } from './lib/businessInfo.js'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  const hideActionBar = ['/book', '/checkout', '/confirmation'].some(p => location.pathname.startsWith(p))

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </main>
      <Footer />
      {!hideActionBar && (
        <MobileActionBar phone={BUSINESS.phoneRaw} phoneDisplay={BUSINESS.phoneDisplay} />
      )}
    </>
  )
}
