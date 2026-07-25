import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-react'
import { navLinks } from '../../config/landingData'
import { MagneticButton } from '../MagneticButton'

interface HeaderProps {
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
}

export default function Header({ theme, setTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-[#FBF7F4]/90 dark:bg-[#180C13]/90 backdrop-blur-md border-b-4 border-[#3B1F2B] dark:border-[#2E86AB] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link to="/home" className="flex items-center gap-3 shrink-0 nb-focus" aria-label="OpenBench Homepage">
          <div className="w-10 h-10 bg-[#A23B72] border-2 border-[#3B1F2B] dark:border-[#A23B72] flex items-center justify-center text-[#FBF7F4] font-black text-sm shadow-[3px_3px_0px_#3B1F2B] dark:shadow-[3px_3px_0px_#2E86AB]">
            OB
          </div>
          <div className="hidden sm:block">
            <span className="font-black text-base tracking-tight block leading-none text-[#3B1F2B] dark:text-[#FBF7F4]">OpenBench</span>
            <span className="text-[9px] font-bold text-[#2E86AB] uppercase tracking-widest">Device Repair Tracker</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5" role="navigation" aria-label="Main Navigation">
          {navLinks.map(([href, label]) => (
            <Link key={href} to={href}
              className="px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.1em] hover:bg-[#A23B72] hover:text-[#FBF7F4] transition-colors duration-100 rounded-sm nb-focus">
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <MagneticButton strength={0.25}>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="nb-btn-ghost p-2 w-9 h-9 flex items-center justify-center nb-focus"
              aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </MagneticButton>
          <MagneticButton strength={0.3}>
            <Link to="/home#track" className="nb-btn-primary px-5 py-2.5 text-[11px] uppercase tracking-[0.08em] nb-focus">
              Lacak Tiket →
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="nb-btn-ghost p-2 w-8 h-8 flex items-center justify-center nb-focus"
            aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="nb-btn-black p-2 w-8 h-8 flex items-center justify-center nb-focus"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#FBF7F4] dark:bg-[#180C13] px-4 pt-1 pb-4">
          {navLinks.map(([href, label]) => (
            <Link key={href} to={href} onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-3 px-1 text-sm font-black uppercase tracking-wide border-b-2 border-[#3B1F2B]/15 dark:border-[#2E86AB]/15 hover:text-[#A23B72] transition-colors nb-focus">
              {label} <ArrowRight className="w-4 h-4 opacity-40" />
            </Link>
          ))}
          <div className="pt-3">
            <Link to="/home#track" onClick={() => setMobileMenuOpen(false)}
              className="nb-btn-primary w-full justify-center py-3 text-sm uppercase tracking-wide nb-focus">
              Lacak Tiket Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
