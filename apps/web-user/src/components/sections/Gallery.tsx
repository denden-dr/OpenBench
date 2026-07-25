import { motion } from 'framer-motion'

interface GalleryProps {
  fadeInUp: any
}

export default function Gallery({ fadeInUp }: GalleryProps) {
  const galleryItems = [
    { img: '/diagnosa_kelistrikan_ic.png', label: 'Aktivitas Servis #01', caption: 'Diagnosa Kelistrikan IC', rotate: '-rotate-2', tape: 'bg-[#2E86AB]' },
    { img: '/penyolderan_presisi_qc.png', label: 'Pengerjaan Fisik #02', caption: 'Penyolderan Presisi & QC', rotate: 'rotate-3', tape: 'bg-[#A23B72]' },
    { img: '/garansi_cloud_terbit.png', label: 'Sertifikat #03', caption: 'Garansi Cloud Terbit', rotate: '-rotate-1', tape: 'bg-white' },
  ]

  return (
    <section id="gallery" className="relative z-10 py-20 border-b-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#2E86AB] dark:bg-[#1A0D16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">

        <motion.div {...fadeInUp}>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] border-b-2 border-[#3B1F2B] dark:border-[#2E86AB] pb-0.5 inline-block text-[#FBF7F4] dark:text-[#2E86AB]">Galeri Transparansi</span>
          <h2 className="nb-display font-black text-[#FBF7F4] mt-4">
            <span className="block">DOKUMENTASI PROSES</span>
            <span className="block bg-[#3B1F2B] dark:bg-[#2E86AB] text-[#2E86AB] dark:text-[#3B1F2B] px-2 -mx-1 w-fit mt-1">SERVIS NYATA.</span>
          </h2>
          <p className="text-sm font-semibold text-[#FBF7F4]/80 dark:text-[#FBF7F4]/70 mt-4 max-w-lg leading-relaxed">
            Kami mendokumentasikan setiap proses perbaikan secara transparan. Dari pemeriksaan sirkuit hingga penerbitan sertifikat garansi cloud.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-start justify-center gap-12 pt-6">
          {galleryItems.map(({ img, label, caption, rotate, tape }, idx) => (
            <motion.div
              key={idx}
              {...fadeInUp}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
              className={`w-72 bg-white border-4 border-[#3B1F2B] p-4 ${rotate} transition-all duration-300 relative shadow-[8px_8px_0px_#3B1F2B] cursor-pointer`}
            >
              <div className={`absolute -top-5 left-1/2 -translate-x-1/2 w-28 h-8 ${tape} border border-[#3B1F2B] opacity-90 rotate-1 z-10`} />
              <div className="w-full h-64 bg-[#FBF7F4] overflow-hidden border-2 border-[#3B1F2B]">
                <img src={img} alt={caption} className="w-full h-full object-cover" />
              </div>
              <div className="pt-4 text-center">
                <p className="font-mono text-[9px] font-black text-[#3B1F2B]/50 uppercase tracking-[0.2em]">{label}</p>
                <p className="font-black text-sm text-[#3B1F2B] mt-1">{caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
