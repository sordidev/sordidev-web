import { useInView, useReducedMotion } from 'motion/react'
import { useRef, useState, type ElementType } from 'react'
import { Caret, Prompt } from '@/components/terminal/prompt'
import { TypedText } from '@/components/terminal/typed-text'
import { cn } from '@/lib/utils'

interface CommandLineProps {
  command: string
  path?: string
  title?: string
  id?: string
  as?: ElementType
  charDelay?: number
  startDelay?: number
  className?: string
}

export function CommandLine({
  command,
  path = '~',
  title,
  id,
  as,
  charDelay = 20,
  startDelay = 0,
  className,
}: CommandLineProps) {
  const Comp = as ?? 'p'
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -18% 0px' })
  const reduced = useReducedMotion()
  const [done, setDone] = useState(false)

  return (
    <Comp id={id} className={cn('font-mono text-mono tracking-tight', className)}>
      <span ref={ref}>
        <Prompt path={path} />
        <span className="text-ink">
          {' '}
          {reduced || !inView ? (
            <span className={reduced ? undefined : 'sr-only'}>{command}</span>
          ) : (
            <TypedText text={command} charDelay={charDelay} startDelay={startDelay} onDone={() => setDone(true)} />
          )}
        </span>
        {!reduced && inView && !done && <Caret className="ml-0.5 text-signal" />}
        {title && <span className="sr-only"> — {title}</span>}
      </span>
    </Comp>
  )
}
