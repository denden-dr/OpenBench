import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MagneticButton } from '../MagneticButton'

interface CTAProps {
  fadeInUp: any
}

export default function CTA({ fadeInUp }: CTAProps) {
  return (
    <section className="relative z-10 py-20 border-b-4 border-[#3B1F2B] bg-[#A23B72]">
      <motion.div {...fadeInUp} className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 className="nb-display font-black text-[#FBF7F4]">
          <span className="block">SIAP MENSERVIS GADGET ANDA</span>
          <span className="block bg-[#3B1F2B] text-[#A23B72] px-2 -mx-1 w-fit mx-auto mt-1">TANPA KEKHAWATIRAN?</span>
        </h2>
        <p className="text-sm sm:text-base font-bold text-[#FBF7F4]/90 max-w-xl mx-auto leading-relaxed">
          Kunjungi toko mitra OpenBench terdekat untuk mendapatkan layanan servis transparan dengan garansi digital cloud.
        </p>
        <div className="flex flex-col items-center gap-4 pt-2">
          <MagneticButton strength={0.4}>
            <Link to="/home#track" className="nb-btn-black px-10 py-4 text-sm font-black uppercase tracking-wide inline-flex items-center gap-3 nb-focus">
              Mulai Lacak Tiket Sekarang
              <ArrowRight className="w-5 h-5" />
            </Link>
          </MagneticButton>
          <p className="text-xs font-bold text-[#FBF7F4]/80">
            Punya bisnis servis gadget?{' '}
            <a href="mailto:mitra@openbench.com" className="underline font-black text-[#FBF7F4] hover:text-[#FBF7F4]/80 transition-colors nb-focus">
              Hubungi kami untuk mendaftar sebagai Mitra Toko →
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  )
}
