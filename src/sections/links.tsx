import { ArrowUpRight, FileText } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Section } from '@/components/layout/section'
import { social, ui } from '@/data/portfolio'
import { useResume } from '@/hooks/use-resume'

const itemClass =
  'group inline-flex items-center gap-2 border border-rule px-3 py-2 font-mono text-mono tracking-tight text-muted transition-colors hover:border-rule-strong hover:text-ink'

const iconClass =
  'size-3.5 text-faint transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink'

export function Links() {
  const { openResume } = useResume()

  return (
    <Section id="links" command={ui.commands.links} title="links">
      <Reveal delay={0.05}>
        <ul className="flex flex-wrap gap-2">
          {social.map((link) =>
            link.id === 'resume' ? (
              <li key={link.id}>
                <button type="button" onClick={openResume} className={itemClass}>
                  {link.label}
                  <FileText className="size-3.5 text-faint transition-colors group-hover:text-ink" />
                </button>
              </li>
            ) : (
              <li key={link.id}>
                <a
                  href={link.url}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer noopener' : undefined}
                  className={itemClass}
                >
                  {link.label}
                  <ArrowUpRight className={iconClass} />
                </a>
              </li>
            ),
          )}
        </ul>
      </Reveal>
    </Section>
  )
}
