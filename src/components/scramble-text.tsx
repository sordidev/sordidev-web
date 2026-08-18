import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const GLYPHS = '01_/\\<>[]{}$#%&*+=~^|'

interface ScrambleTextProps {
  text: string
  duration?: number
  delay?: number
  className?: string
}

export function ScrambleText({ text, duration = 700, delay = 0, className }: ScrambleTextProps) {
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(reduced ? text : '')
  const frame = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const run = useCallback(() => {
    if (reduced) {
      setDisplay(text)
      return
    }

    cancelAnimationFrame(frame.current)
    const start = performance.now()

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const revealed = Math.floor(progress * text.length)

      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (index < revealed || char === ' ') return char
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join(''),
      )

      if (progress < 1) frame.current = requestAnimationFrame(step)
      else setDisplay(text)
    }

    frame.current = requestAnimationFrame(step)
  }, [text, duration, reduced])

  useEffect(() => {
    timer.current = setTimeout(run, delay)
    return () => {
      clearTimeout(timer.current)
      cancelAnimationFrame(frame.current)
    }
  }, [run, delay])

  return (
    <span className={className}>
      <span aria-hidden="true">{display || ' '}</span>
      <span className="sr-only">{text}</span>
    </span>
  )
}
