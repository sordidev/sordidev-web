import { motion, useReducedMotion } from 'motion/react'
import type { ComponentProps, ElementType } from 'react'

const cache = new Map<ElementType, ReturnType<typeof motion.create>>()

function motionComponent(as: ElementType) {
  const cached = cache.get(as)
  if (cached) return cached
  const created = motion.create(as)
  cache.set(as, created)
  return created
}

interface RevealProps extends ComponentProps<typeof motion.div> {
  delay?: number
  distance?: number
  as?: ElementType
}

export function Reveal({ delay = 0, distance = 12, as, children, ...props }: RevealProps) {
  const reduced = useReducedMotion()
  const Comp = as ? motionComponent(as) : motion.div

  return (
    <Comp
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Comp>
  )
}
