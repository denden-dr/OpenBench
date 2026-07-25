import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../../config/landingData'

interface TestimonialsProps {
  fadeInUp: any
}

export default function Testimonials({ fadeInUp }: TestimonialsProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => {
    autoPlayRef.current = setInterval(() =>
      setCurrentTestimonial((p) => (p + 1) % testimonials.length), 6000)
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current) }
  }, [])

  return (
    <section className="relative z-10 py-20 border-b-4 border-[#2E86AB] bg-[#3B1F2B]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">

        <motion.div {...fadeInUp}>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] border-b-2 border-[#2E86AB] pb-0.5 inline-block text-[#2E86AB]">Ulasan Pengguna</span>
          <h2 className="nb-display font-black text-white mt-4">
            <span className="block">PENDAPAT NYATA</span>
            <span className="block bg-[#2E86AB] text-[#3B1F2B] px-2 -mx-1 w-fit mt-1">PEMILIK GADGET.</span>
          </h2>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.1 }} className="relative border-4 border-[#2E86AB] bg-[#2A1220] p-8 sm:p-10 shadow-[8px_8px_0px_#2E86AB] min-h-[220px] flex flex-col justify-between">
          {/* Giant quote mark */}
          <span className="absolute -top-7 -left-1 text-[110px] font-black leading-none text-[#A23B72] select-none pointer-events-none"
            style={{ fontFamily: 'Georgia, serif' }}>&ldquo;</span>

          <div className="space-y-5 pt-6">
            {/* Stars */}
            <div className="flex items-center gap-1">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#2E86AB] text-[#2E86AB]" />
              ))}
            </div>

            <p className="text-base sm:text-xl font-black text-white leading-relaxed">
              &ldquo;{testimonials[currentTestimonial].quote}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-4 border-t-2 border-[#2E86AB]/30">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#2E86AB] text-white font-black flex items-center justify-center text-sm border-2 border-[#2E86AB]">
                {testimonials[currentTestimonial].avatar}
              </div>
              <div>
                <h4 className="font-black text-sm text-white">{testimonials[currentTestimonial].name}</h4>
                <p className="text-xs font-semibold text-[#FBF7F4]/50">{testimonials[currentTestimonial].role} · {testimonials[currentTestimonial].location}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentTestimonial((p) => (p === 0 ? testimonials.length - 1 : p - 1))}
                className="border-2 border-[#2E86AB] text-[#2E86AB] hover:bg-[#2E86AB] hover:text-[#FBF7F4] transition-colors w-9 h-9 flex items-center justify-center cursor-pointer nb-focus"
                aria-label="Previous testimonial">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1.5 px-1">
                {testimonials.map((_, idx) => (
                  <button key={idx} onClick={() => setCurrentTestimonial(idx)}
                    className={`h-2 transition-all duration-300 cursor-pointer border border-[#2E86AB] nb-focus ${currentTestimonial === idx ? 'w-6 bg-[#2E86AB]' : 'w-2 bg-transparent'}`}
                    aria-label={`Go to slide ${idx + 1}`} />
                ))}
              </div>
              <button onClick={() => setCurrentTestimonial((p) => (p + 1) % testimonials.length)}
                className="border-2 border-[#2E86AB] text-[#2E86AB] hover:bg-[#2E86AB] hover:text-[#FBF7F4] transition-colors w-9 h-9 flex items-center justify-center cursor-pointer nb-focus"
                aria-label="Next testimonial">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
