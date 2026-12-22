import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import MobileActionBar from './components/MobileActionBar.jsx'
import Seo from './components/Seo.jsx'
import Home from './pages/Home.jsx'
import Book from './pages/Book.jsx'
import Confirmation from './pages/Confirmation.jsx'
import Landing from './pages/Landing.jsx'
import NotFound from './pages/NotFound.jsx'
import { BUSINESS } from './lib/businessInfo.js'
import { LANDING_PAGES } from './lib/pages.js'

// The checkout page pulls in Stripe (~1 MB of scripts). Load it only when someone
// reaches /checkout, so the marketing pages don't download it.
const Checkout = lazy(() => import('./pages/Checkout.jsx'));

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); return }
    }
    // 'instant': html has scroll-behavior: smooth, which would otherwise slide up from the bottom.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  const location = useLocation()
  const hideActionBar = ['/book', '/checkout', '/confirmation'].some(p => location.pathname.startsWith(p))

  return (
    <>
      <ScrollToTop />
      <Seo />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {LANDING_PAGES.map((page) => (
            <Route key={page.path} path={page.path} element={<Landing page={page} />} />
          ))}
          <Route path="/book" element={<Book />} />
          <Route path="/checkout" element={<Suspense fallback={null}><Checkout /></Suspense>} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {!hideActionBar && (
        <MobileActionBar phone={BUSINESS.phoneRaw} phoneDisplay={BUSINESS.phoneDisplay} />
      )}
      <Toaster position="top-center" toastOptions={{
        style: { background: '#181c21', color: '#f5f7f9', border: '1px solid #2b9fe0' }
      }} />
    </>
  )
}
