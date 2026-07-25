import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ClipboardList, Shield, ShieldCheck, FileText, Activity } from 'lucide-react'

export default function Steps({ fadeInUp }: { fadeInUp: any }) {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      num: '01',
      title: 'Terima Tiket & Registrasi',
      desc: 'Unit terdaftar secara digital di konter mitra OpenBench. IMEI/Serial Number dicatat, fisik perangkat difoto, dan tiket kasir thermal dengan barcode unik dicetak.',
      icon: FileText,
      accent: '#2E86AB',
    },
    {
      num: '02',
      title: 'Diagnosa & Estimasi Biaya',
      desc: 'Teknisi mendeteksi kerusakan kelistrikan IC atau komponen. Foto sirkuit/baterai yang bermasalah diunggah secara transparan, serta rincian biaya sparepart langsung diajukan ke cloud.',
      icon: Activity,
      accent: '#A23B72',
    },
    {
      num: '03',
      title: 'Perbaikan & QC 12-Titik',
      desc: 'Proses replacement dikerjakan secara presisi oleh teknisi berlisensi. Setelah selesai, unit melewati tahap pengujian fungsionalitas 12-titik QC (Layar, Touch, Kamera, Waterproof Seal, dll).',
      icon: ClipboardList,
      accent: '#2E86AB',
    },
    {
      num: '04',
      title: 'Penyerahan & Garansi Cloud',
      desc: 'Unit diserahkan kembali dalam kondisi prima. Sertifikat garansi digital cloud 90 hari langsung aktif di database tanpa membutuhkan nota kertas fisik lagi.',
      icon: Shield,
      accent: '#C73E1D',
    },
  ]

  // Render mock thermal receipt for Step 1
  const renderReceiptMockup = () => (
    <div className="w-full max-w-[280px] mx-auto bg-white border-2 border-[#3B1F2B] p-4 text-[#3B1F2B] font-mono text-[10px] leading-relaxed shadow-[5px_5px_0px_#3B1F2B] relative"
      style={{
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 96%, 98% 100%, 96% 96%, 94% 100%, 92% 96%, 90% 100%, 88% 96%, 86% 100%, 84% 96%, 82% 100%, 80% 96%, 78% 100%, 76% 96%, 74% 100%, 72% 96%, 70% 100%, 68% 96%, 66% 100%, 64% 96%, 62% 100%, 60% 96%, 58% 100%, 56% 96%, 54% 100%, 52% 96%, 50% 100%, 48% 96%, 46% 100%, 44% 96%, 42% 100%, 40% 96%, 38% 100%, 36% 96%, 34% 100%, 32% 96%, 30% 100%, 28% 96%, 26% 100%, 24% 96%, 22% 100%, 20% 96%, 18% 100%, 16% 96%, 14% 100%, 12% 96%, 10% 100%, 8% 96%, 6% 100%, 4% 96%, 2% 100%, 0% 96%)'
      }}
    >
      <div className="text-center font-black border-b border-dashed border-[#3B1F2B] pb-2 mb-2">
        <p className="text-[12px] tracking-widest">OPENBENCH CO.</p>
        <p className="text-[8px] opacity-60">REGISTRATION TICKET</p>
      </div>

      <div className="space-y-1 border-b border-dashed border-[#3B1F2B] pb-2 mb-2 font-bold">
        <div className="flex justify-between"><span>TICKET NO</span> <span className="font-black">TKT-2026-89304</span></div>
        <div className="flex justify-between"><span>TANGGAL</span> <span>24 JUL 2026</span></div>
        <div className="flex justify-between"><span>DEVICE</span> <span>iPhone 13 Pro</span></div>
        <div className="flex justify-between"><span>IMEI</span> <span>359820-***-***</span></div>
      </div>

      <p className="text-center font-bold text-[8px] opacity-80 uppercase leading-normal tracking-wide px-2">
        Simpan tiket ini untuk melacak status pengerjaan secara live melalui cloud portal.
      </p>

      {/* CSS drawn Barcode */}
      <div className="flex justify-center items-stretch h-8 gap-[1.5px] mt-3 bg-white p-1 border border-[#3B1F2B]">
        {[1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 1, 3, 2, 1, 3, 1].map((w, i) => (
          <div key={i} className="bg-[#3B1F2B] shrink-0" style={{ width: `${w * 1.5}px` }} />
        ))}
      </div>
      <p className="text-center text-[7px] font-black mt-1 tracking-[0.2em]">*TKT-2026-89304*</p>
    </div>
  )

  // Render diagnostics dashboard mockup for Step 2
  const renderDiagnosticsMockup = () => (
    <div className="w-full max-w-[300px] mx-auto bg-[#180C13] border-4 border-[#3B1F2B] text-green-400 font-mono text-[10px] p-4 shadow-[5px_5px_0px_#3B1F2B] dark:shadow-[5px_5px_0px_#2E86AB] relative overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-[#3B1F2B] pb-1.5 mb-2.5 text-[8px] text-[#A23B72] font-black uppercase">
        <span className="w-2.5 h-2.5 rounded-full bg-[#C73E1D] animate-ping shrink-0" />
        <span>DIAGNOSTIC_PORTAL: READY</span>
      </div>

      <div className="space-y-2">
        {/* Battery critical section */}
        <div className="flex items-center gap-3 border border-[#3B1F2B] p-2 bg-[#251221]">
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="none" stroke="#3B1F2B" strokeWidth="3" />
              <circle cx="18" cy="18" r="16" fill="none" stroke="#C73E1D" strokeWidth="3" strokeDasharray="15 100" />
            </svg>
            <span className="absolute text-[8px] font-black text-[#C73E1D]">12%</span>
          </div>
          <div>
            <p className="text-[9px] text-[#FBF7F4] font-black leading-none">BATERAI: CRITICAL</p>
            <p className="text-[7.5px] text-[#C73E1D] mt-1 font-semibold leading-normal">Direkomendasikan penggantian unit baru</p>
          </div>
        </div>

        {/* Fault logs */}
        <div className="p-2 border border-[#3B1F2B] bg-[#1F0E1A] space-y-1 font-bold text-[8.5px] leading-tight">
          <p className="text-[#A23B72]">[WARN] Screen IC: Short Circuit detected</p>
          <p className="text-green-500">[OK] FaceID Module: Operational</p>
        </div>

        {/* Cost estimate table */}
        <div className="border-t border-dashed border-green-900 pt-2 space-y-1 text-[#FBF7F4] font-sans">
          <div className="flex justify-between text-[8px]"><span>Baterai iPhone 13 Pro</span> <span>Rp 850.000</span></div>
          <div className="flex justify-between text-[8px]"><span>Seal Waterproof</span> <span>Rp 150.000</span></div>
          <div className="flex justify-between text-[8px] text-[#2E86AB] font-bold"><span>Jasa Teknisi</span> <span>Rp 150.000</span></div>
          <div className="flex justify-between border-t border-[#3B1F2B] pt-1 font-black text-xs text-[#A23B72]">
            <span>Estimasi Total</span>
            <span>Rp 1.150.000</span>
          </div>
        </div>
      </div>
    </div>
  )

  // Render Quality Control checklist mockup for Step 3
  const renderQCMockup = () => {
    const tests = [
      { name: 'TOUCH SENSITIVITY', stat: 'PASS' },
      { name: 'AMOLED CONTRAST', stat: 'PASS' },
      { name: 'WATERPROOF SEAL', stat: 'PASS' },
      { name: 'CHARGING SPEED', stat: 'PASS' },
      { name: 'CAMERA FOCUS', stat: 'PASS' },
      { name: 'AUDIO DECIBS', stat: 'PASS' },
    ]

    return (
      <div className="w-full max-w-[290px] mx-auto bg-white dark:bg-[#251221] border-4 border-[#3B1F2B] dark:border-[#2E86AB] p-4 shadow-[5px_5px_0px_#3B1F2B] dark:shadow-[5px_5px_0px_#2E86AB] relative">
        <div className="flex justify-between items-center border-b-2 border-[#3B1F2B] dark:border-[#2E86AB] pb-2 mb-3">
          <h5 className="font-mono text-[9px] font-black text-[#A23B72] tracking-wider uppercase">QC 12-Point Test Bench</h5>
          <span className="px-2 py-0.5 bg-[#2E86AB] text-[#FBF7F4] text-[8px] font-black border border-[#3B1F2B]">LULUS UJI</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {tests.map((t, i) => (
            <div key={i} className="p-2 border-2 border-[#3B1F2B] dark:border-[#2E86AB]/30 bg-[#FBF7F4] dark:bg-[#1E0D1A] flex items-center justify-between gap-1">
              <span className="font-mono text-[7px] font-black tracking-tight leading-tight truncate">{t.name}</span>
              <div className="w-3.5 h-3.5 bg-[#2E86AB] dark:bg-[#A23B72] border border-[#3B1F2B] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3.5 border-t-2 border-dashed border-[#3B1F2B]/20 dark:border-[#2E86AB]/20 pt-2.5 text-center">
          <p className="text-[7.5px] font-mono font-black text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60">
            TOTAL QC POINTS: 12 / 12 PASSED CERTIFIED
          </p>
        </div>
      </div>
    )
  }

  // Render Virtual Cloud Warranty Card for Step 4
  const renderWarrantyMockup = () => (
    <div className="w-full max-w-[280px] mx-auto bg-gradient-to-br from-[#2E86AB] to-[#A23B72] border-4 border-[#3B1F2B] p-4 text-[#FBF7F4] shadow-[6px_6px_0px_#3B1F2B] dark:shadow-[6px_6px_0px_#2E86AB] relative overflow-hidden rounded-xl">
      {/* Gloss reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none" />

      {/* Hologram stamp */}
      <div className="absolute top-3 right-3 w-10 h-10 bg-radial from-yellow-300 via-emerald-400 to-indigo-500 rounded-full border border-white/40 shadow-inner flex items-center justify-center opacity-90 rotate-12 shrink-0 z-10 select-none">
        <ShieldCheck className="w-6 h-6 text-white" />
      </div>

      <div className="space-y-4 relative z-10">
        <div>
          <p className="text-[7.5px] font-mono font-black tracking-widest text-[#FBF7F4]/60 uppercase">Cloud Certificate</p>
          <h4 className="font-display font-black text-sm tracking-tight mt-0.5">OPENBENCH PASS</h4>
        </div>

        <div className="pt-2">
          <p className="text-[6.5px] font-mono text-[#FBF7F4]/55">SERIAL NUMBER</p>
          <p className="font-mono text-[9px] font-black tracking-widest mt-0.5">OB-WNT-2026-89302-XYZ</p>
        </div>

        <div className="flex justify-between items-end pt-3 border-t border-white/20">
          <div>
            <p className="text-[6.5px] font-mono text-[#FBF7F4]/55">GARANSI DIGITAL</p>
            <p className="text-[10px] font-black text-white mt-0.5">● AKTIF · 90 HARI</p>
          </div>
          <span className="px-2 py-1 bg-[#3B1F2B] text-[#FBF7F4] border border-[#FBF7F4]/30 font-black text-[8px] uppercase tracking-wider shadow-[2px_2px_0px_#2E86AB]">
            SECURE
          </span>
        </div>
      </div>
    </div>
  )

  const activeIllustration = () => {
    switch (activeStep) {
      case 0: return renderReceiptMockup()
      case 1: return renderDiagnosticsMockup()
      case 2: return renderQCMockup()
      case 3: return renderWarrantyMockup()
      default: return null
    }
  }

  const activeStepDetails = steps[activeStep]
  const IconComponent = activeStepDetails.icon

  return (
    <section id="alur" className="relative z-10 py-20 border-b-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#F0E8E4] dark:bg-[#130A0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">

        {/* Section Header */}
        <motion.div {...fadeInUp}>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] border-b-2 border-[#3B1F2B] dark:border-[#2E86AB] pb-0.5 inline-block">Alur Kerja</span>
          <h2 className="nb-display font-black text-[#3B1F2B] dark:text-[#FBF7F4] mt-4">
            <span className="block">PROSEDUR SERVIS</span>
            <span className="block bg-[#3B1F2B] dark:bg-[#A23B72] text-[#FBF7F4] dark:text-[#3B1F2B] px-2 -mx-1 w-fit mt-1">HAND-CRAFTED & DYNAMIC.</span>
          </h2>
          <p className="text-sm font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 mt-4 max-w-lg leading-relaxed">
            Dari konter servis fisik hingga status pelacakan di cloud, klik tiap tahapan alur di bawah untuk melihat wujud transparansi data secara real-time.
          </p>
        </motion.div>

        {/* Layout split: Left controls, Right Showcase */}
        <div className="grid lg:grid-cols-[40fr_60fr] gap-10 items-stretch">
          
          {/* LEFT: Stepper controls */}
          <div className="flex flex-col gap-3 justify-center">
            {steps.map((s, idx) => {
              const StepIcon = s.icon
              const isActive = activeStep === idx

              return (
                <button
                  key={s.num}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4.5 border-4 transition-all duration-200 cursor-pointer flex items-start gap-4 rounded-[4px] nb-focus select-none ${
                    isActive
                      ? 'bg-[#A23B72] text-[#FBF7F4] border-[#3B1F2B] dark:border-[#2E86AB] shadow-[4px_4px_0px_#3B1F2B] dark:shadow-[4px_4px_0px_#2E86AB]'
                      : 'bg-white dark:bg-[#251221] text-[#3B1F2B] dark:text-[#FBF7F4] border-[#3B1F2B]/35 dark:border-[#2E86AB]/35 hover:border-[#3B1F2B] dark:hover:border-[#2E86AB] hover:shadow-[3px_3px_0px_#3B1F2B] dark:hover:shadow-[3px_3px_0px_#2E86AB]'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-sm border-2 border-[#3B1F2B] flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-[#FBF7F4] text-[#A23B72]' : 'bg-[#2E86AB] text-[#FBF7F4]'
                  }`}>
                    <StepIcon className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-mono text-[9px] font-black uppercase tracking-wider block opacity-75">
                      Tahapan {s.num}
                    </span>
                    <h4 className="font-black text-sm tracking-tight">{s.title}</h4>
                  </div>
                </button>
              )
            })}
          </div>

          {/* RIGHT: Mockup Showcase Panel */}
          <div className="nb-card-xl p-8 sm:p-12 flex flex-col md:flex-row items-center gap-10 bg-[#FBF7F4] dark:bg-[#251221] justify-between relative overflow-hidden min-h-[380px]">
            
            {/* Outline bg code watermark */}
            <div className="absolute top-2 right-2 text-[60px] font-display font-black opacity-[0.02] dark:opacity-[0.03] select-none pointer-events-none tracking-widest text-[#3B1F2B] dark:text-[#FBF7F4]">
              STP-0{activeStep + 1}
            </div>

            {/* Panel Description */}
            <div className="flex-1 space-y-4 max-w-sm relative z-10 order-2 md:order-1">
              <div className="flex items-center gap-2">
                <IconComponent className="w-5 h-5" style={{ color: activeStepDetails.accent }} />
                <span className="font-mono text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: activeStepDetails.accent }}>
                  Prosedur Transparansi
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black leading-tight tracking-tight text-[#3B1F2B] dark:text-[#FBF7F4]">
                {activeStepDetails.title}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed">
                {activeStepDetails.desc}
              </p>
            </div>

            {/* Panel Interactive UI mockup container */}
            <div className="w-full md:w-fit shrink-0 flex items-center justify-center relative z-10 order-1 md:order-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -15 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                  className="w-full flex items-center justify-center"
                >
                  {activeIllustration()}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
