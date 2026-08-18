import { Badge } from '@/components/badge'
import { Reveal } from '@/components/reveal'
import { Section } from '@/components/layout/section'
import { experience, ui } from '@/data/portfolio'
import { cn } from '@/lib/utils'

export function Experience() {
  return (
    <Section id="experience" command={ui.commands.experience} title="experience">
      <ol>
        {experience.map((entry, index) => (
          <Reveal
            as="li"
            key={entry.id}
            delay={index * 0.04}
            className="group gap-x-10 lg:grid lg:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <p className="font-mono text-mono text-muted tabular-nums lg:pt-px lg:text-right">{entry.period}</p>

            <div className="relative border-l border-rule pb-10 pl-8 group-last:pb-0 max-lg:mt-3 max-lg:ml-[3px]">
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -left-[3.5px] top-[7px] size-1.5 rounded-full',
                  entry.current ? 'bg-signal' : 'bg-rule-strong',
                )}
              />

              <h3 className="text-[1.0625rem] font-medium leading-none tracking-tight text-ink">{entry.role}</h3>

              <p className="mt-2.5 font-mono text-mono text-muted">
                {entry.company} · {entry.location}
              </p>

              <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">{entry.description}</p>

              <ul className="mt-3 space-y-1">
                {entry.highlights.map((highlight) => (
                  <li key={highlight} className="flex max-w-[62ch] gap-2.5 text-[0.9375rem] leading-relaxed text-muted">
                    <span aria-hidden="true" className="font-mono">
                      ·
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {entry.tech.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
