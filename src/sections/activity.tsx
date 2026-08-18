import { ActivityGraph } from '@/components/activity-graph'
import { Reveal } from '@/components/reveal'
import { Section } from '@/components/layout/section'
import { ui } from '@/data/portfolio'

export function Activity() {
  return (
    <Section id="activity" command={ui.commands.activity} title="activity">
      <Reveal delay={0.05}>
        <ActivityGraph />
      </Reveal>
    </Section>
  )
}
