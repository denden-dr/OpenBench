import { motion } from 'framer-motion'
import { Calculator, Bell, Receipt, Check } from 'lucide-react'

interface BentoFeaturesProps {
  fadeInUp: any
}

export default function BentoFeatures({ fadeInUp }: BentoFeaturesProps) {
  return (
    <section id="bento" className="relative z-10 py-20 border-b-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#FBF7F4] dark:bg-[#180C13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">

        <motion.div {...fadeInUp}>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] border-b-2 border-[#3B1F2B] dark:border-[#2E86AB] pb-0.5 inline-block">Teknologi Pelacak</span>
          <h2 className="nb-display font-black text-[#3B1F2B] dark:text-[#FBF7F4] mt-4">
            <span className="block">LIHAT APA YANG TERJADI</span>
            <span className="block bg-[#A23B72] text-[#FBF7F4] px-2 -mx-1 w-fit mt-1">DI BALIK KONTER SERVIS.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">

          {/* Widget 1: Live Log */}
          <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.1 }} className="md:col-span-2 nb-card-xl p-7 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#C73E1D] border-2 border-[#3B1F2B] dark:border-[#C73E1D] animate-pulse" />
                <span className="text-[9px] font-black uppercase tracking-[0.2em]">Live Activity Feed</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight">
                Pembaruan Tahapan Kerja<br />dari Meja Teknisi
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed">
                Setiap langkah pengerjaan tercatat secara kronologis. Tidak ada lagi proses yang disembunyikan dari Anda.
              </p>
            </div>
            {/* Terminal log */}
            <div className="border-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#3B1F2B]/[0.04] dark:bg-[#251221] p-4 space-y-3 font-mono text-xs">
              <div className="flex justify-between text-[9px] text-[#3B1F2B]/50 dark:text-[#FBF7F4]/50 pb-2 border-b-2 border-[#3B1F2B]/20 dark:border-[#2E86AB]/20">
                <span className="font-black">LOG_STREAM_MONITOR: ACTIVE</span>
                <span>4 PERUBAHAN TERCATAT</span>
              </div>
              {[
                { time: '10:15', text: 'Unit terdaftar di sistem OpenBench oleh toko partner' },
                { time: '11:30', text: 'Diagnosa kapasitas baterai & kelistrikan IC selesai' },
                { time: '14:02', text: 'Pelepasan baterai kembung & pembersihan korosi selesai' },
              ].map((log, i) => (
                <div key={i} className="flex items-center gap-2.5 font-semibold">
                  <div className="w-4 h-4 bg-[#A23B72] border-2 border-[#3B1F2B] dark:border-[#2E86AB] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-[#FBF7F4]" />
                  </div>
                  <span className="flex-1">{log.text}</span>
                  <span className="text-[9px] text-[#3B1F2B]/40 dark:text-[#FBF7F4]/40 shrink-0">{log.time} WIB</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Widget 2: Garansi Cloud */}
          <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }} className="nb-card-xl p-7 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-[#2E86AB] border-[3px] border-[#3B1F2B] dark:border-[#2E86AB] flex items-center justify-center shadow-[3px_3px_0px_#3B1F2B] dark:shadow-[3px_3px_0px_#2E86AB]">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-black leading-tight">Garansi Digital Cloud</h3>
              <p className="text-xs font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed">
                Sertifikat garansi tersimpan otomatis di cloud, terikat pada ID Tiket & Serial Number perangkat Anda.
              </p>
            </div>
            <div className="border-[3px] border-[#3B1F2B] dark:border-[#2E86AB] bg-[#3B1F2B]/[0.04] dark:bg-[#251221] text-[10px] font-black">
              {[
                ['ID TIKET', 'TKT-89302', false],
                ['SERIAL NO', 'SN-98302-XYZ', false],
                ['STATUS', '● AKTIF · 90 HARI', true],
              ].map(([label, val, isGreen], idx, arr) => (
                <div key={String(label)} className={`flex justify-between px-3 py-2.5 ${idx < arr.length - 1 ? 'border-b-2 border-[#3B1F2B]/15 dark:border-[#2E86AB]/20' : ''}`}>
                  <span className="text-[#3B1F2B]/50 dark:text-[#FBF7F4]/50">{label}</span>
                  <span className={isGreen ? 'text-[#2E86AB]' : ''}>{val}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Widget 3: WhatsApp */}
          <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.25 }} className="md:col-span-2 nb-card-xl p-7 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-[#2E86AB] border-[3px] border-[#3B1F2B] dark:border-[#2E86AB] flex items-center justify-center shadow-[3px_3px_0px_#3B1F2B] dark:shadow-[3px_3px_0px_#2E86AB]">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-black leading-tight">Pemberitahuan Instan WhatsApp</h3>
              <p className="text-xs sm:text-sm font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed max-w-sm">
                Begitu perangkat Anda selesai diperbaiki, notifikasi WhatsApp dikirim otomatis. Tidak perlu bolak-balik menelepon toko.
              </p>
            </div>
            <div className="w-full max-w-[260px] shrink-0 border-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#3B1F2B]/[0.04] dark:bg-[#2E1B28] p-3 shadow-[5px_5px_0px_#3B1F2B] dark:shadow-[5px_5px_0px_#2E86AB]">
              <div className="border-2 border-[#3B1F2B] dark:border-[#2E86AB] bg-white dark:bg-[#251221] p-3 text-[10px] leading-relaxed font-bold">
                <p className="font-black text-[9px] text-[#2E86AB] uppercase tracking-widest">WhatsApp Notification</p>
                <p className="text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 mt-1.5 font-semibold">
                  Halo Kak! Perangkat iPhone Anda selesai diperbaiki. Rincian biaya: Rp 1.450.000. Silakan diambil di toko mitra kami.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Widget 4: Rincian Biaya */}
          <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.3 }} className="nb-card-xl p-7 space-y-4">
            <div className="w-12 h-12 bg-[#A23B72] border-[3px] border-[#3B1F2B] dark:border-[#A23B72] flex items-center justify-center shadow-[3px_3px_0px_#3B1F2B] dark:shadow-[3px_3px_0px_#2E86AB]">
              <Receipt className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-black leading-tight">Rincian Biaya Transparan</h3>
            <p className="text-xs font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed">
              Biaya jasa & harga komponen disepakati secara pasti sebelum perbaikan dimulai. Tanpa biaya siluman.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
