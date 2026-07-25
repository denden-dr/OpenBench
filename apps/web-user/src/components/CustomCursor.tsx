import { useEffect, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 280 }
  const cursorX = useSpring(mouseX, springConfig)
  const cursorY = useSpring(mouseY, springConfig)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true)
      return
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)

      const target = e.target as HTMLElement
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('.nb-card') ||
        target.closest('.nb-card-xl')
      ) {
        setIsHovered(true)
      } else {
        setIsHovered(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  if (isTouchDevice) return null

  return (
    <motion.div
      style={{
        left: cursorX,
        top: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: isHovered ? 2.4 : 1,
        backgroundColor: isHovered ? 'rgba(162, 59, 114, 0.45)' : 'rgba(162, 59, 114, 0.95)',
      }}
      transition={{ scale: { type: 'spring', stiffness: 350, damping: 22 } }}
      className="fixed z-50 pointer-events-none w-5 h-5 rounded-full border-2 border-[#3B1F2B] dark:border-[#2E86AB] shadow-[2px_2px_0px_#3B1F2B] dark:shadow-[2px_2px_0px_#2E86AB]"
    />
  )
}
