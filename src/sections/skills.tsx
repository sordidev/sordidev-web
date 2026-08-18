import { Badge } from '@/components/badge'
import { Reveal } from '@/components/reveal'
import { Section } from '@/components/layout/section'
import { skills, ui } from '@/data/portfolio'

export function Skills() {
  return (
    <Section id="skills" command={ui.commands.skills} title="skills">
      <div className="space-y-3.5">
        {skills.map((group, index) => (
          <Reveal key={group.id} delay={index * 0.04}>
            <div className="grid gap-2 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
              <p className="font-mono text-mono tracking-tight text-ink-soft">
                {group.label}
                <span className="text-faint">/</span>
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
