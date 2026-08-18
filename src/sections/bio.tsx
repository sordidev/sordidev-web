import { Reveal } from '@/components/reveal'
import { Section } from '@/components/layout/section'
import { about, ui } from '@/data/portfolio'

export function Bio() {
  return (
    <Section id="bio" command={ui.commands.bio} title="bio">
      <Reveal delay={0.05}>
        <p className="max-w-[58ch] text-[clamp(1.125rem,2.1vw,1.5rem)] leading-[1.45] tracking-[-0.015em] text-ink-soft">
          {about.bio}
        </p>
      </Reveal>
    </Section>
  )
}
