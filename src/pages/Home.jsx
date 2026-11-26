import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import ServicesSection from '../components/ServicesSection.jsx'
import GallerySection from '../components/GallerySection.jsx'
import WhyUsSection from '../components/WhyUsSection.jsx'
import AreaSection from '../components/AreaSection.jsx'
import ReviewsSection from '../components/ReviewsSection.jsx'
import FaqSection from '../components/FaqSection.jsx'
import CTASection from '../components/CTASection.jsx'

export default function Home() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <div className="reveal"><ServicesSection /></div>
      <div className="reveal"><GallerySection /></div>
      <div className="reveal"><WhyUsSection /></div>
      <AreaSection />
      <ReviewsSection />
      <FaqSection />
      <CTASection />
    </>
  )
}
