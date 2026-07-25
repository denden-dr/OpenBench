import { Link } from 'react-router-dom'
import { ShieldCheck, Lock, ArrowRight } from 'lucide-react'
import { navLinks } from '../../config/landingData'
import { MagneticButton } from '../MagneticButton'

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#3B1F2B] border-t-8 border-[#2E86AB] text-[#FBF7F4] pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b-2 border-[#FBF7F4]/15">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#A23B72] border-2 border-[#FBF7F4] flex items-center justify-center text-[#FBF7F4] font-black text-xs shadow-[2px_2px_0px_#2E86AB]">
                OB
              </div>
              <span className="font-display font-black text-xl tracking-tight uppercase text-[#FBF7F4]">
                OpenBench
              </span>
            </div>
            <p className="text-xs font-semibold text-[#FBF7F4]/60 leading-relaxed max-w-xs">
              Membawa standar baru kejujuran ke konter servis gadget. Rincian biaya, riwayat pengerjaan, dan garansi terverifikasi cloud.
            </p>
          </div>

          {/* Navigation links Col */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#2E86AB]">Navigasi</h4>
            <ul className="space-y-2.5 text-xs font-bold">
              {navLinks.map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="hover:text-[#A23B72] transition-colors duration-150 flex items-center gap-1.5 w-fit">
                    <span className="text-[8px] text-[#A23B72]">●</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Status & Security Col */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#2E86AB]">Keamanan</h4>
            <ul className="space-y-2.5 text-xs font-bold text-[#FBF7F4]/60">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#C73E1D] animate-pulse" />
                <span>SLA Diagnosa: 25 Menit</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A23B72]" />
                <span>Garansi Digital Cloud Aktif</span>
              </li>
              <li className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#A23B72]" />
                <span>Data Privacy Compliant</span>
              </li>
            </ul>
          </div>

          {/* Contact & Socials Col */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#2E86AB]">Hubungi Kami</h4>
            <p className="text-xs font-semibold text-[#FBF7F4]/60 leading-relaxed">
              Pertanyaan kerja sama mitra atau bantuan teknis:
            </p>
            <div className="space-y-2">
              <a href="mailto:support@openbench.com" className="block text-xs font-black hover:underline text-[#FBF7F4]">
                support@openbench.com
              </a>
              <div className="flex gap-2.5 pt-1">
                {['Instagram', 'Dribbble', 'LinkedIn'].map((social) => (
                  <a key={social} href="#" className="border-2 border-[#FBF7F4]/20 hover:border-[#A23B72] hover:bg-[#A23B72] hover:text-[#FBF7F4] px-2.5 py-1 text-[9px] font-black uppercase tracking-wide transition-all duration-150">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Giant Watermark and Credits */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <p className="text-[#FBF7F4]/30 text-xs font-semibold order-2 md:order-1">
            &copy; {new Date().getFullYear()} OpenBench. Dikembangkan dengan standar integritas tinggi.
          </p>
          
          {/* Back to Top */}
          <div className="order-1 md:order-2">
            <MagneticButton strength={0.35}>
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="border-2 border-[#FBF7F4] text-[#FBF7F4] hover:bg-[#2E86AB] hover:text-[#FBF7F4] hover:border-[#2E86AB] px-4 py-2 text-xs font-black uppercase tracking-wide flex items-center gap-2 transition-all duration-150 nb-focus"
                aria-label="Kembali ke atas">
                <span>KE ATAS</span>
                <ArrowRight className="w-3.5 h-3.5 -rotate-90" />
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Huge background outline watermark */}
        <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 text-[140px] font-display font-black tracking-tighter opacity-[0.03] select-none pointer-events-none whitespace-nowrap text-[#FBF7F4]">
          OPENBENCH
        </div>

      </div>
    </footer>
  )
}
