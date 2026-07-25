import { motion } from 'framer-motion'
import { Sparkles, Clock, Check } from 'lucide-react'

interface MetricsProps {
  fadeInUp: any
}

export default function Metrics({ fadeInUp }: MetricsProps) {
  // Overlapping device brand badges for Card 1
  const brandBadges = [
    { text: 'APL', bg: 'bg-[#A23B72]' },
    { text: 'SSG', bg: 'bg-[#2E86AB]' },
    { text: 'MBP', bg: 'bg-[#C73E1D]' },
    { text: 'ROG', bg: 'bg-[#3B1F2B]' },
    { text: 'LEN', bg: 'bg-emerald-600' }
  ]

  return (
    <section className="relative z-10 py-20 border-b-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#FBF7F4] dark:bg-[#180C13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">

        {/* Section Header */}
        <motion.div {...fadeInUp}>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] border-b-2 border-[#3B1F2B] dark:border-[#2E86AB] pb-0.5 inline-block">Statistik Layanan</span>
          <h2 className="nb-display font-black text-[#3B1F2B] dark:text-[#FBF7F4] mt-4">
            <span className="block">KREDIBILITAS NYATA,</span>
            <span className="block bg-[#A23B72] text-[#FBF7F4] px-2 -mx-1 w-fit mt-1">BUKAN DATA TEMPLATE.</span>
          </h2>
          <p className="text-sm font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 mt-4 max-w-lg leading-relaxed">
            Data operasional riil yang terintegrasi langsung dengan database cloud OpenBench dari seluruh konter mitra aktif kami.
          </p>
        </motion.div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* CARD 1: 15,200+ Unit Selesai (Spans 2 columns) */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6 }}
            className="nb-card-xl p-8 bg-white dark:bg-[#251221] md:col-span-2 flex flex-col justify-between min-h-[220px]"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2E86AB]" />
                <span className="font-mono text-[9px] font-black text-[#2E86AB] tracking-widest uppercase">Perangkat Selesai</span>
              </div>
              <h3 className="text-5xl sm:text-6xl font-black text-[#2E86AB] tracking-tight">15,200+</h3>
              <h4 className="font-black text-base text-[#3B1F2B] dark:text-[#FBF7F4]">Total smartphone, laptop, dan tablet mitra yang berhasil direparasi.</h4>
            </div>

            {/* Overlapping device brand badges */}
            <div className="flex items-center gap-[-8px] mt-6 overflow-hidden pt-2">
              {brandBadges.map((badge, i) => (
                <div
                  key={i}
                  className={`w-12 h-8 border-2 border-[#3B1F2B] ${badge.bg} text-white flex items-center justify-center font-black text-[9px] shadow-[2px_2px_0px_#3B1F2B]`}
                  style={{
                    marginLeft: i > 0 ? '-8px' : '0px',
                    transform: `rotate(${i * 3 - 6}deg) translateY(${Math.sin(i) * 2}px)`
                  }}
                >
                  {badge.text}
                </div>
              ))}
              <span className="text-[10px] font-mono font-black text-[#3B1F2B]/40 dark:text-[#FBF7F4]/40 ml-4 select-none">
                &amp; 12 brand lainnya
              </span>
            </div>
          </motion.div>

          {/* CARD 2: 99.4% SLA Tepat Waktu (Spans 1 column) */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="nb-card-xl p-8 bg-white dark:bg-[#251221] md:col-span-1 flex flex-col justify-between items-center text-center min-h-[220px]"
          >
            <div className="space-y-2 w-full">
              <span className="font-mono text-[9px] font-black text-[#A23B72] tracking-widest uppercase block text-center">Ketepatan Waktu</span>
              <h4 className="font-black text-base text-[#3B1F2B] dark:text-[#FBF7F4] leading-snug">SLA Serah Terima Unit</h4>
            </div>

            {/* Rotating circular badge */}
            <div className="my-4 relative w-24 h-24 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-[#A23B72] animate-[spin_20s_linear_infinite]" />
              <div className="w-18 h-18 bg-[#A23B72] border-2 border-[#3B1F2B] dark:border-[#2E86AB] rounded-full flex flex-col items-center justify-center shadow-[3px_3px_0px_#3B1F2B] rotate-[-6deg]">
                <span className="text-sm font-black text-[#FBF7F4] leading-none">99.4%</span>
                <span className="text-[6.5px] font-bold text-[#FBF7F4]/80 tracking-widest uppercase mt-0.5">ON TIME</span>
              </div>
            </div>

            <p className="text-xs font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-normal">
              Perangkat diserahkan kembali tepat waktu sesuai estimasi awal.
            </p>
          </motion.div>

          {/* CARD 3: 0% Biaya Siluman (Spans 1 column) */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="nb-card-xl p-8 bg-white dark:bg-[#251221] md:col-span-1 flex flex-col justify-between min-h-[260px]"
          >
            <div className="space-y-3">
              <span className="font-mono text-[9px] font-black text-[#C73E1D] tracking-widest uppercase block">Transparansi Biaya</span>
              <h4 className="font-black text-base text-[#3B1F2B] dark:text-[#FBF7F4]">0% Biaya Siluman</h4>
            </div>

            {/* Crossed out hidden fee invoice mockup */}
            <div className="my-3 p-3 bg-[#FBF7F4] dark:bg-[#1E0D1A] border-2 border-[#3B1F2B] dark:border-[#2E86AB]/30 font-mono text-[9px] text-[#3B1F2B] dark:text-[#FBF7F4] leading-relaxed relative">
              <div className="space-y-1">
                <div className="flex justify-between"><span>Ganti IC Power</span> <span>Rp 450.000</span></div>
                <div className="flex justify-between"><span>Jasa Solder QC</span> <span>Rp 100.000</span></div>
                <div className="flex justify-between text-[#C73E1D] relative opacity-55">
                  <span className="line-through">Biaya Administrasi</span>
                  <span className="line-through">Rp 75.000</span>
                  <div className="absolute inset-x-0 top-1.5 h-0.5 bg-[#C73E1D] rotate-[-3deg]" />
                </div>
              </div>
            </div>

            <p className="text-xs font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed">
              Jaminan rincian komponen &amp; pengerjaan transparan sejak awal. Tidak ada biaya tambahan gaib susulan.
            </p>
          </motion.div>

          {/* CARD 4: 25 Min Durasi Diagnosa (Spans 2 columns) */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="nb-card-xl p-8 bg-white dark:bg-[#251221] md:col-span-2 flex flex-col justify-between min-h-[260px]"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#A23B72]" />
                <span className="font-mono text-[9px] font-black text-[#A23B72] tracking-widest uppercase">Diagnosa Kilat</span>
              </div>
              <h3 className="text-4xl sm:text-5xl font-black text-[#A23B72] tracking-tight">25 Menit</h3>
              <h4 className="font-black text-base text-[#3B1F2B] dark:text-[#FBF7F4]">Rata-rata waktu inspeksi awal kerusakan di konter mitra.</h4>
            </div>

            {/* Countdown diagnostic stepper progress tracker */}
            <div className="grid grid-cols-3 gap-2 mt-5">
              {[
                { time: '05m', label: 'Cek Fisik' },
                { time: '15m', label: 'Tes IC Kelistrikan' },
                { time: '25m', label: 'Rilis Biaya' }
              ].map((step, i) => (
                <div key={i} className="p-2.5 border-2 border-[#3B1F2B] dark:border-[#2E86AB]/30 bg-[#FBF7F4] dark:bg-[#1E0D1A] flex flex-col justify-between gap-1 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] font-black text-[#A23B72]">{step.time}</span>
                    <div className="w-4 h-4 bg-[#2E86AB] dark:bg-[#A23B72] border border-[#3B1F2B] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <span className="font-sans text-[9px] font-black text-[#3B1F2B] dark:text-[#FBF7F4] tracking-tight mt-1">{step.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
