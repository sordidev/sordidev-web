import { Reveal } from '@/components/reveal'
import { Section } from '@/components/layout/section'
import { about, certificates, education, ui } from '@/data/portfolio'
import { cn, pad } from '@/lib/utils'
import type { AboutLine } from '@/types/portfolio'

export function About() {
  return (
    <Section id="about" command={ui.commands.about} title="about">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal delay={0.05}>
          <div className="max-w-[64ch]">
            {about.lines.map((line, index) => (
              <div key={index} className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-baseline gap-x-1">
                <span className="select-none pr-3 text-right font-mono text-micro text-faint tabular-nums">
                  {pad(index + 1)}
                </span>
                <Line line={line} />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="space-y-7">
            <div>
              <h3 className="font-mono text-micro text-faint">{ui.labels.education}</h3>
              <ul className="mt-3 space-y-4">
                {education.map((item) => (
                  <li key={item.id}>
                    <p className="text-[0.9375rem] leading-snug tracking-tight text-ink">{item.degree}</p>
                    <p className="mt-1 font-mono text-micro text-muted">{item.institution}</p>
                    <p className="mt-1 font-mono text-micro text-faint tabular-nums">{item.period}</p>
                  </li>
                ))}
              </ul>
            </div>

            {certificates.length > 0 && (
              <div>
                <h3 className="font-mono text-micro text-faint">{ui.labels.certificates}</h3>
                <ul className="mt-3 space-y-4">
                  {certificates.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group block"
                      >
                        <span className="text-[0.9375rem] leading-snug tracking-tight text-ink decoration-rule-strong underline-offset-4 group-hover:underline">
                          {item.name}
                        </span>
                        <span className="mt-1 block font-mono text-micro text-faint">
                          {item.issuer} · {item.year}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function Line({ line }: { line: AboutLine }) {
  if (line.type === 'blank') return <span className="block h-[0.9rem]" aria-hidden="true" />

  if (line.type === 'heading') {
    const [marker, ...rest] = line.text.split(' ')
    return (
      <p
        className={cn(
          'py-0.5 tracking-tight text-ink',
          marker === '#' ? 'text-[1.0625rem] font-medium' : 'text-[0.9375rem] font-medium',
        )}
      >
        <span className="font-mono text-faint">{marker} </span>
        {rest.join(' ')}
      </p>
    )
  }

  if (line.type === 'list') {
    return (
      <p className="py-0.5 text-[0.9375rem] leading-relaxed text-muted">
        <span className="font-mono text-faint">- </span>
        {line.text.replace(/^-\s*/, '')}
      </p>
    )
  }

  return <p className="py-0.5 text-[0.9375rem] leading-relaxed text-ink-soft">{line.text}</p>
}
