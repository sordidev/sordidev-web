import { FileText } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { BorderBeam } from '@/components/border-beam'
import { Container } from '@/components/layout/section'
import { ScrambleText } from '@/components/scramble-text'
import { Spotlight } from '@/components/spotlight'
import { CommandLine } from '@/components/terminal/command-line'
import { Caret, Prompt } from '@/components/terminal/prompt'
import { TypedText } from '@/components/terminal/typed-text'
import { personal, ui } from '@/data/portfolio'
import { useResume } from '@/hooks/use-resume'

export function Hero() {
  const reduced = useReducedMotion()
  const { openResume } = useResume()

  const rise = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section
      id="home"
      data-section="home"
      aria-labelledby="home-title"
      className="pb-12 pt-20 sm:pb-14 sm:pt-24 lg:pb-16 lg:pt-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,38rem)] lg:gap-14">
          <div className="flex flex-col">
            <motion.p {...rise(0.05)} className="font-mono text-mono tracking-tight">
              <Prompt />
              <span className="text-ink">
                {' '}
                <TypedText text={ui.commands.whoami} charDelay={38} startDelay={reduced ? 0 : 200} />
              </span>
              <Caret className="ml-1 text-signal" />
            </motion.p>

            <div className="mt-6 flex flex-col justify-center lg:mt-0 lg:flex-1 lg:py-6">
              <motion.h1
                {...rise(0.22)}
                id="home-title"
                className="text-[clamp(2.25rem,5.2vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em]"
              >
                <ScrambleText text={personal.name} duration={760} delay={340} />
              </motion.h1>

              <motion.p {...rise(0.28)} className="mt-3 font-mono text-mono text-muted">
                {personal.role}
              </motion.p>
            </div>

            <motion.div {...rise(0.36)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-0">
              <p className="inline-flex items-center gap-2 font-mono text-micro text-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
                {personal.availability}
              </p>

              <button
                type="button"
                onClick={openResume}
                className="group inline-flex items-center gap-2 border border-rule px-3 py-2 font-mono text-mono tracking-tight text-ink transition-colors hover:border-rule-strong hover:bg-sunken"
              >
                <FileText className="size-3.5 text-faint transition-colors group-hover:text-ink" />
                {ui.labels.openResume}
              </button>
            </motion.div>
          </div>

          <motion.div {...rise(0.4)}>
            <CommandLine command={ui.commands.neofetch} startDelay={reduced ? 0 : 620} />

            <div className="relative mt-5 flex flex-col gap-6 overflow-hidden border border-rule bg-raised p-5 sm:flex-row sm:items-center sm:justify-center sm:gap-10 sm:p-7">
              <Spotlight />
              <BorderBeam duration={9} />
              <pre
                aria-hidden="true"
                className="shrink-0 font-mono text-[1.375rem] leading-[0.82] text-muted"
              >
                {personal.ascii.join('\n')}
              </pre>

              <dl className="grid min-w-0 grid-cols-[5rem_minmax(0,max-content)] gap-x-4 gap-y-1.5 font-mono text-mono">
                {personal.neofetch.map((entry) => (
                  <div key={entry.label} className="contents">
                    <dt className="text-faint">{entry.label}</dt>
                    <dd className="truncate text-ink-soft">{entry.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
