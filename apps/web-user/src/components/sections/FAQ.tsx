import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { faqs } from '../../config/landingData'

interface FAQProps {
  fadeInUp: any
}

export default function FAQ({ fadeInUp }: FAQProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <section id="faq" className="relative z-10 py-20 border-b-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#FBF7F4] dark:bg-[#180C13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">

        {/* Two-Column split layout: Left header column, Right FAQ list */}
        <div className="grid lg:grid-cols-[35fr_65fr] gap-10 items-start">

          {/* LEFT: Section Header Callout */}
          <motion.div {...fadeInUp} className="space-y-6 sticky top-24">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] border-b-2 border-[#3B1F2B] dark:border-[#2E86AB] pb-0.5 inline-block">Pusat Bantuan</span>
              <h2 className="nb-display font-black text-[#3B1F2B] dark:text-[#FBF7F4] mt-4">
                <span className="block">PUNYA</span>
                <span className="block bg-[#A23B72] text-[#FBF7F4] px-2 -mx-1 w-fit mt-1">PERTANYAAN?</span>
              </h2>
            </div>
            <p className="text-sm font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed">
              Temukan jawaban cepat seputar durasi servis, garansi digital cloud, dan kebijakan keamanan data pribadi Anda di sini.
            </p>

            {/* Custom Rotating Helpdesk Badge */}
            <div className="hidden lg:block relative w-32 h-32 my-6">
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-[#A23B72] animate-[spin_25s_linear_infinite]" />
              <div className="absolute inset-2 bg-[#A23B72] border-2 border-[#3B1F2B] dark:border-[#2E86AB] rounded-full flex flex-col items-center justify-center rotate-[-8deg] shadow-[4px_4px_0px_#3B1F2B] dark:shadow-[4px_4px_0px_#2E86AB]">
                <HelpCircle className="w-5 h-5 text-white animate-bounce" />
                <span className="text-[10px] font-black text-white leading-none mt-1">HELP</span>
                <span className="text-[10px] font-black text-white leading-none mt-0.5">CENTER</span>
              </div>
            </div>

            <p className="text-xs font-bold text-[#3B1F2B]/80 dark:text-[#FBF7F4]/80">
              Butuh bantuan mendesak?{' '}
              <a href="mailto:support@openbench.com" className="underline font-black text-[#A23B72] dark:text-[#2E86AB] hover:opacity-85 transition-opacity nb-focus">
                Hubungi support@openbench.com →
              </a>
            </p>
          </motion.div>

          {/* RIGHT: Independent Spaced Pop-Out Cards */}
          <div className="space-y-4" role="region" aria-label="Frequently Asked Questions">
            {faqs.map((faq, idx) => {
              const isActive = activeFaq === idx
              const qNum = `Q.0${idx + 1}`

              return (
                <motion.div
                  key={idx}
                  {...fadeInUp}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className={`nb-card-xl bg-white dark:bg-[#251221] border-4 transition-all duration-300 flex flex-col relative overflow-hidden ${
                    isActive
                      ? 'border-[#A23B72] dark:border-[#2E86AB] shadow-[6px_6px_0px_#A23B72] dark:shadow-[6px_6px_0px_#2E86AB]'
                      : 'border-[#3B1F2B] dark:border-[#2E86AB]/30 shadow-[3px_3px_0px_#3B1F2B] hover:shadow-[5px_5px_0px_#3B1F2B] hover:translate-y-[-2px]'
                  }`}
                >
                  {/* Left Active Color Accent Bar */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#A23B72] dark:bg-[#2E86AB] z-10" />
                  )}

                  {/* Header Button Trigger */}
                  <button
                    onClick={() => setActiveFaq(isActive ? null : idx)}
                    aria-expanded={isActive}
                    className="w-full text-left flex items-start gap-4 font-black text-sm sm:text-base cursor-pointer nb-focus select-none text-[#3B1F2B] dark:text-[#FBF7F4] p-6 hover:bg-[#A23B72]/[0.02] transition-colors"
                  >
                    {/* Prefix label box */}
                    <div className={`px-2 py-0.5 border-2 text-[8px] font-mono font-black shrink-0 ${
                      isActive
                        ? 'bg-[#A23B72] text-[#FBF7F4] border-[#A23B72]'
                        : 'bg-[#3B1F2B] text-[#FBF7F4] border-[#3B1F2B]'
                    }`}>
                      {qNum}
                    </div>

                    <span className="flex-1 pr-4 pt-0.5 leading-snug">{faq.q}</span>

                    <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-300 pt-0.5 ${
                      isActive ? 'rotate-180 text-[#A23B72] dark:text-[#2E86AB]' : 'opacity-40'
                    }`} />
                  </button>

                  {/* Expanding Answer Panel */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 border-t-2 border-dashed border-[#3B1F2B]/10 dark:border-[#2E86AB]/10 text-xs sm:text-sm font-semibold text-[#3B1F2B]/60 dark:text-[#FBF7F4]/60 leading-relaxed pl-18">
                      {faq.a}

                      {/* Quick Takeaway block */}
                      <div className="mt-3 p-3 bg-[#A23B72]/[0.05] dark:bg-[#1C0F19] border-l-4 border-[#A23B72] dark:border-[#2E86AB] font-bold text-[11px] text-[#A23B72] dark:text-[#FBF7F4]/80">
                        Poin Kunci: Pelayanan kami dirancang transparan demi kenyamanan &amp; akuntabilitas penuh data Anda.
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}
