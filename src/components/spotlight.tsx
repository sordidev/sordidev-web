import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

export function Spotlight({ size = 340, className }: { size?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(-9999)
  const y = useMotionValue(-9999)
  const opacity = useSpring(0, { stiffness: 260, damping: 30 })
  const background = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, var(--spot), transparent 72%)`

  useEffect(() => {
    const host = ref.current?.parentElement
    if (!host) return

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const rect = host.getBoundingClientRect()
      x.set(event.clientX - rect.left)
      y.set(event.clientY - rect.top)
      opacity.set(1)
    }

    const onLeave = () => opacity.set(0)

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    return () => {
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [x, y, opacity])

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      style={{ background, opacity }}
      className={cn('pointer-events-none absolute inset-0', className)}
    />
  )
}
