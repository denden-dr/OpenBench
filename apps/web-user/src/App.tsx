import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { SmoothScroll } from './components/SmoothScroll'
import { CustomCursor } from './components/CustomCursor'
import Header from './components/sections/Header'
import Hero from './components/sections/Hero'
import VelocityMarquee from './components/sections/VelocityMarquee'
import BentoFeatures from './components/sections/BentoFeatures'
import Gallery from './components/sections/Gallery'
import Steps from './components/sections/Steps'
import Metrics from './components/sections/Metrics'
import Testimonials from './components/sections/Testimonials'
import FAQ from './components/sections/FAQ'
import CTA from './components/sections/CTA'
import Footer from './components/sections/Footer'

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme')
      if (saved === 'dark' || saved === 'light') return saved
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    }
    return 'dark'
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const { hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          if ((window as any).lenis) {
            (window as any).lenis.scrollTo(element)
          } else {
            element.scrollIntoView({ behavior: 'smooth' })
          }
        }, 100) // slight timeout to allow DOM to settle
      }
    }
  }, [hash])

  const fadeInUp = {
    initial: { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
  }

  return (
    <Routes>
      {/* Redirect root to /home */}
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Main Home Route */}
      <Route
        path="/home"
        element={
          <SmoothScroll>
            <CustomCursor />
            <div className="min-h-screen bg-[#FBF7F4] dark:bg-[#180C13] text-[#3B1F2B] dark:text-[#FBF7F4] font-sans selection:bg-[#A23B72] selection:text-[#FBF7F4] transition-colors duration-200 relative">
              {/* Grid BG */}
              <div className="fixed inset-0 nb-grid pointer-events-none z-0" />

              <Header theme={theme} setTheme={setTheme} />
              <Hero fadeInUp={fadeInUp} />
              <VelocityMarquee />
              <BentoFeatures fadeInUp={fadeInUp} />
              <Gallery fadeInUp={fadeInUp} />
              <Steps fadeInUp={fadeInUp} />
              <Metrics fadeInUp={fadeInUp} />
              <Testimonials fadeInUp={fadeInUp} />
              <FAQ fadeInUp={fadeInUp} />
              <CTA fadeInUp={fadeInUp} />
              <Footer />
            </div>
          </SmoothScroll>
        }
      />

      {/* Catch-all fallback redirect */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}

export default App
