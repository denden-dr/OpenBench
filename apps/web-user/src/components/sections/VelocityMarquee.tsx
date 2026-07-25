import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity, useAnimationFrame, useMotionValue } from 'framer-motion'
import { supportedBrands } from '../../config/landingData'

export default function VelocityMarquee() {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3], { clamp: false })

  const x = useTransform(baseX, (v) => `${v}%`)
  const directionFactor = useRef<number>(1)

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -0.04 * (delta / 16)

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }

    moveBy += directionFactor.current * moveBy * Math.abs(velocityFactor.get())
    const currentX = baseX.get() + moveBy
    if (currentX <= -50) {
      baseX.set(0)
    } else if (currentX >= 0) {
      baseX.set(-50)
    } else {
      baseX.set(currentX)
    }
  })

  return (
    <section className="relative z-10 border-b-4 border-[#3B1F2B] dark:border-[#2E86AB] bg-[#3B1F2B] dark:bg-[#A23B72] overflow-hidden">
      <div className="overflow-hidden flex whitespace-nowrap py-4">
        <motion.div className="flex gap-10 items-center shrink-0" style={{ x }}>
          {supportedBrands.concat(supportedBrands, supportedBrands, supportedBrands).map((brand, i) => (
            <div key={i} className="flex items-center gap-4 shrink-0">
              <span className="font-black text-[11px] uppercase tracking-[0.1em] text-[#FBF7F4] dark:text-[#3B1F2B] whitespace-nowrap">{brand}</span>
              <span className="w-2 h-2 bg-[#A23B72] dark:bg-[#3B1F2B] rotate-45 shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
