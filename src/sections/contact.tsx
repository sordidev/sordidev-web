import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { BorderBeam } from '@/components/border-beam'
import { Reveal } from '@/components/reveal'
import { Spotlight } from '@/components/spotlight'
import { Section } from '@/components/layout/section'
import { TypedText } from '@/components/terminal/typed-text'
import { personal, social, ui } from '@/data/portfolio'
import { useCopy } from '@/hooks/use-copy'

export function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  const reduced = useReducedMotion()
  const { copied, copy } = useCopy()

  return (
    <Section id="contact" command={ui.commands.contact} title="contact">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <div ref={ref} className="space-y-1 font-mono text-mono">
            <p className="text-faint">
              {inView && !reduced ? <TypedText text={ui.labels.connecting} charDelay={22} /> : ui.labels.connecting}
            </p>
            <p className="text-muted">
              {inView && !reduced ? (
                <TypedText text={ui.labels.connected} charDelay={16} startDelay={520} />
              ) : (
                ui.labels.connected
              )}
            </p>
          </div>

          <p className="mt-8 font-mono text-mono text-ink">{ui.labels.reachMe}</p>

          <ul className="mt-4 max-w-[30rem]">
            {social.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer noopener' : undefined}
                  className="group flex items-baseline gap-4 py-2 font-mono text-mono"
                >
                  <span className="w-24 shrink-0 text-ink">{link.label}</span>
                  <span className="min-w-0 flex-1 truncate text-mono text-muted transition-colors group-hover:text-ink">
                    {link.handle}
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-faint transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden border border-rule bg-raised p-5 sm:p-7">
            <Spotlight />
            <BorderBeam duration={12} />
            <p className="font-mono text-micro text-faint">{personal.email}</p>
            <a
              href={`mailto:${personal.email}`}
              className="mt-3 block text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium leading-tight tracking-[-0.02em] text-ink transition-opacity hover:opacity-70"
            >
              {personal.availability}
            </a>

            <button
              type="button"
              onClick={() => copy(personal.email)}
              className="mt-5 inline-flex items-center gap-2 border border-rule px-3 py-2 font-mono text-micro text-muted transition-colors hover:border-rule-strong hover:text-ink"
            >
              {copied ? <Check className="size-3 text-signal" /> : <Copy className="size-3" />}
              {copied ? ui.labels.copied : ui.labels.copy}
            </button>

            <dl className="mt-6 grid grid-cols-[5rem_minmax(0,1fr)] gap-y-2 font-mono text-micro">
              <dt className="text-faint">local</dt>
              <dd className="text-muted">{personal.location}</dd>
              <dt className="text-faint">timezone</dt>
              <dd className="text-muted">{personal.timezone}</dd>
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
