import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { Caret, Prompt } from '@/components/terminal/prompt'
import { TypedText } from '@/components/terminal/typed-text'
import { settings, ui } from '@/data/portfolio'

const BAR_CELLS = 24

export function BootSequence({ onFinish }: { onFinish: () => void }) {
  const { command, steps, charDelay, stepDelay, exitDelay } = settings.boot
  const [typed, setTyped] = useState(false)
  const [step, setStep] = useState(0)
  const [filled, setFilled] = useState(0)
  const [leaving, setLeaving] = useState(false)

  const finish = useCallback(() => {
    setLeaving(true)
    setTimeout(onFinish, 260)
  }, [onFinish])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const skip = () => finish()
    window.addEventListener('keydown', skip, { once: true })
    window.addEventListener('pointerdown', skip, { once: true })
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
  }, [finish])

  useEffect(() => {
    if (!typed) return

    const total = steps.length * stepDelay
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / total)
      setFilled(Math.round(progress * BAR_CELLS))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    const interval = setInterval(() => setStep((current) => Math.min(current + 1, steps.length)), stepDelay)
    const done = setTimeout(finish, total + exitDelay)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(interval)
      clearTimeout(done)
    }
  }, [typed, steps.length, stepDelay, exitDelay, finish])

  const percent = Math.round((filled / BAR_CELLS) * 100)

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] bg-paper"
          role="status"
          aria-live="polite"
          aria-label={command}
        >
          <div className="mx-auto flex h-full w-full max-w-[70rem] flex-col justify-center px-6 sm:px-10">
            <p className="font-mono text-mono">
              <Prompt />
              <span className="text-ink">
                {' '}
                <TypedText text={command} charDelay={charDelay} onDone={() => setTyped(true)} />
              </span>
              {!typed && <Caret className="ml-1 text-signal" />}
            </p>

            <div className="mt-5 space-y-1 font-mono text-micro">
              {steps.slice(0, step).map((line, index) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.14 }}
                  className="flex items-center gap-2 text-muted"
                >
                  <span className={index === steps.length - 1 ? 'text-signal' : 'text-faint'}>›</span>
                  {line}
                </motion.p>
              ))}
            </div>

            {typed && (
              <p className="mt-6 font-mono text-micro text-faint" aria-hidden="true">
                <span className="text-ink-soft">{'█'.repeat(filled)}</span>
                {'░'.repeat(BAR_CELLS - filled)}
                <span className="ml-3 tabular-nums text-muted">{percent}%</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-6 right-6 font-mono text-micro text-faint transition-colors hover:text-ink sm:right-10"
          >
            {ui.labels.skipBoot}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
