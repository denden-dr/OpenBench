import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Lock, Clock, Check } from 'lucide-react'
import { mockTickets } from '../../config/landingData'

interface HeroProps {
  fadeInUp: any
}

export default function Hero({ fadeInUp }: HeroProps) {
  const [ticketInput, setTicketInput] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [searchError, setSearchError] = useState('')

  const [trackingResult, setTrackingResult] = useState<typeof mockTickets[string] | null>(
    mockTickets['TKT-2026-89304']
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ticketInput.trim()) { setSearchError('Silakan masukkan nomor tiket'); return }
    setIsSearching(true); setSearchError('')
    setTimeout(() => {
      const n = ticketInput.trim().toUpperCase()
      if (mockTickets[n]) {
        setTrackingResult(mockTickets[n])
      } else if (n.startsWith('TKT-')) {
        setTrackingResult({
          id: n, status: 'Menunggu Pemeriksaan', statusColor: 'blue',
          phase: 'Tahap 1: Antrean Servis',
          phaseDesc: 'Perangkat Anda telah masuk daftar antrean meja teknisi.',
          device: 'Gadget Terdaftar', eta: 'Besok, 12:00 WIB', progress: 25,
          logs: [
            { time: 'Baru saja', text: 'Nomor tiket divalidasi di sistem pelacakan', done: true },
            { time: '10 menit lalu', text: 'Pendaftaran tiket selesai oleh petugas counter', done: true },
          ]
        })
      } else {
        setSearchError('Tiket tidak ditemukan. Coba: TKT-2026-89304 atau TKT-89302')
        setTrackingResult(null)
      }
      setIsSearching(false)
    }, 800)
  }

  const statusBadge = (color: string) => {
    if (color === 'blue') return 'bg-[#2E86AB] text-white border-[#3B1F2B] dark:border-[#2E86AB]'
    return 'bg-[#A23B72] text-white border-[#3B1F2B] dark:border-[#A23B72]'
  }

  return (
    <section id="track" className="relative z-10 border-b-4 border-[#3B1F2B] dark:border-[#2E86AB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[58fr_42fr]">

          {/* LEFT */}
          <motion.div {...fadeInUp} className="py-16 sm:py-24 space-y-8 lg:border-r-4 lg:border-[#3B1F2B] dark:lg:border-[#2E86AB] lg:pr-14">

            {/* Live badge */}
            <div className="inline-flex items-center gap-2 border-2 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#A23B72] text-[#FBF7F4] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em] shadow-[2px_2px_0px_#3B1F2B] dark:shadow-[2px_2px_0px_#2E86AB]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C73E1D] opacity-70"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C73E1D]"></span>
              </span>
              Platform Pelacakan Servis Resmi Mitra Toko
            </div>

            {/* MEGA HEADLINE */}
            <h1 className="nb-display font-black text-[#3B1F2B] dark:text-[#FBF7F4]">
              <span className="block">SERVIS</span>
              <span className="block">GADGET ANDA,</span>
              <span className="block bg-[#A23B72] text-[#FBF7F4] px-2 -mx-1 w-fit mt-1">
                100%&nbsp;TRANSPARAN.
              </span>
            </h1>

            {/* Sub */}
            <p className="text-sm sm:text-base font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 max-w-md leading-relaxed">
              Foto log pengerjaan. Rincian biaya sparepart. Garansi digital cloud. Semua tersedia secara real-time — langsung dari tangan teknisi ke layar Anda.
            </p>

            {/* Tracking form */}
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.18em] mb-2.5 text-[#3B1F2B]/50 dark:text-[#FBF7F4]/50">
                ↳ Masukkan Nomor Tiket Anda
              </p>
              <form onSubmit={handleSearch} className="max-w-lg">
                <div
                  key={searchError ? 'error-' + searchError : 'normal'}
                  className={`flex items-stretch border-4 bg-white dark:bg-[#251221] shadow-[5px_5px_0px_#3B1F2B] dark:shadow-[5px_5px_0px_#2E86AB] overflow-hidden transition-all duration-200 ${
                    searchError
                      ? 'border-[#C73E1D] dark:border-[#C73E1D] animate-shake shadow-[5px_5px_0px_#C73E1D]'
                      : 'border-[#3B1F2B] dark:border-[#2E86AB]'
                  }`}
                >
                  <input
                    type="text"
                    placeholder="Contoh: TKT-2026-89304 atau TKT-89302"
                    value={ticketInput}
                    onChange={(e) => setTicketInput(e.target.value)}
                    className="flex-1 min-w-0 px-4 py-4 bg-transparent font-bold text-xs sm:text-sm focus:outline-none text-[#3B1F2B] dark:text-[#FBF7F4] placeholder-[#3B1F2B]/30 dark:placeholder-[#FBF7F4]/30 nb-focus"
                  />
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="px-6 py-4 bg-[#A23B72] text-[#FBF7F4] font-black text-xs sm:text-sm uppercase tracking-wider border-l-4 border-[#3B1F2B] dark:border-[#2E86AB] hover:bg-[#8b2f61] transition-colors cursor-pointer disabled:opacity-50 shrink-0 flex items-center gap-2 nb-focus"
                  >
                    {isSearching ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-[#FBF7F4]" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        MENCARI...
                      </>
                    ) : (
                      'LACAK'
                    )}
                  </button>
                </div>
                {searchError && (
                  <p className="text-[#C73E1D] text-xs font-black mt-2 ml-1" role="alert">⚠ {searchError}</p>
                )}
              </form>
            </div>

            {/* Trust pills */}
            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: Lock,        text: 'Privasi Terjamin',    color: '#2E86AB' },
                { icon: ShieldCheck, text: 'Garansi Resmi Mitra', color: '#A23B72' },
                { icon: Clock,       text: 'Update Real-time',    color: '#2E86AB' },
              ].map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-2 border-2 border-[#3B1F2B] dark:border-[#2E86AB] px-3 py-2 text-[10px] font-black bg-[#FBF7F4] dark:bg-[#251221] shadow-[2px_2px_0px_#3B1F2B] dark:shadow-[2px_2px_0px_#2E86AB]">
                  <Icon className="w-3.5 h-3.5" style={{ color }} />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — tracking card */}
          <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.15 }} className="hidden lg:flex flex-col justify-center py-14 pl-14">
            {trackingResult ? (
              <div className="relative overflow-hidden nb-card-xl">
                <div className="absolute left-0 right-0 h-0.5 bg-[#A23B72] pointer-events-none animate-scan z-20" />

                <div className="p-6 space-y-4">
                  {/* Top */}
                  <div className="flex items-start justify-between gap-3 pb-4 border-b-[3px] border-[#3B1F2B] dark:border-[#2E86AB]">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3B1F2B]/50 dark:text-[#FBF7F4]/50">Pelacakan Live</p>
                      <h3 className="text-xl font-black tracking-tight mt-0.5">{trackingResult.id}</h3>
                    </div>
                    <span className={`px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wide border-2 shrink-0 ${statusBadge(trackingResult.statusColor)}`}>
                      {trackingResult.status}
                    </span>
                  </div>

                  {/* Phase */}
                  <div>
                    <h4 className="font-black text-sm">{trackingResult.phase}</h4>
                    <p className="text-xs font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 mt-1 leading-relaxed">{trackingResult.phaseDesc}</p>
                  </div>

                  {/* Device + ETA */}
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Perangkat',        value: trackingResult.device },
                      { label: 'Estimasi Selesai', value: trackingResult.eta },
                    ].map(({ label, value }) => (
                      <div key={label} className="p-2.5 bg-[#A23B72]/10 border-2 border-[#3B1F2B] dark:border-[#A23B72]">
                        <p className="text-[9px] font-black uppercase tracking-wide text-[#3B1F2B]/50 dark:text-[#FBF7F4]/50">{label}</p>
                        <p className="font-black text-xs mt-1">{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-black">
                      <span>Progres Pengerjaan</span>
                      <span>{trackingResult.progress}%</span>
                    </div>
                    <div className="w-full h-4 bg-[#A23B72]/15 border-2 border-[#3B1F2B] dark:border-[#2E86AB] overflow-hidden">
                      <motion.div
                        className="h-full bg-[#A23B72]"
                        initial={{ width: 0 }}
                        animate={{ width: `${trackingResult.progress}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  {/* Logs */}
                  <div className="space-y-2 pt-1">
                    {trackingResult.logs.slice(-3).map((log, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] font-semibold">
                        <div className={`mt-0.5 w-4 h-4 border-2 border-[#3B1F2B] dark:border-[#2E86AB] flex items-center justify-center shrink-0 ${log.done ? 'bg-[#A23B72]' : 'bg-transparent'}`}>
                          {log.done && <Check className="w-2.5 h-2.5 text-[#FBF7F4]" />}
                        </div>
                        <span className={log.done ? '' : 'text-[#3B1F2B]/40 dark:text-[#FBF7F4]/40'}>{log.text}</span>
                        <span className="ml-auto text-[9px] font-mono text-[#3B1F2B]/40 dark:text-[#FBF7F4]/40 shrink-0">{log.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="nb-card-xl p-8 flex flex-col items-center justify-center text-center min-h-[360px] space-y-4">
                <div className="w-16 h-16 border-4 border-dashed border-[#3B1F2B] dark:border-[#2E86AB] flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-[#3B1F2B]/30 dark:text-[#FBF7F4]/30" />
                </div>
                <h4 className="font-black text-base">Menunggu Nomor Tiket</h4>
                <p className="text-xs font-semibold text-[#3B1F2B]/50 dark:text-[#FBF7F4]/50 max-w-xs leading-relaxed">
                  Masukkan nomor tiket pada kolom pencarian di sebelah kiri untuk melihat progres secara real-time.
                </p>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
