import { AnimatePresence, motion } from 'motion/react'
import { useState, type KeyboardEvent } from 'react'
import { ProjectDetail } from '@/components/project-detail'
import { Reveal } from '@/components/reveal'
import { Section } from '@/components/layout/section'
import { projects, ui } from '@/data/portfolio'
import { useMediaQuery } from '@/hooks/use-media-query'
import { cn, pad } from '@/lib/utils'

export function Projects() {
  const [selected, setSelected] = useState(projects[0]?.id ?? '')
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const current = projects.find((project) => project.id === selected)

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const index = projects.findIndex((project) => project.id === selected)
    const next = event.key === 'ArrowDown' ? index + 1 : index - 1
    const target = projects[(next + projects.length) % projects.length]
    if (target) setSelected(target.id)
  }

  return (
    <Section id="projects" command={ui.commands.projects} title="projects">
      <div className="lg:grid lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-14">
        <Reveal delay={0.05}>
          <ul onKeyDown={onKeyDown}>
            {projects.map((project, index) => {
              const isSelected = project.id === selected
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(project.id)}
                    onMouseEnter={() => isDesktop && setSelected(project.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    aria-expanded={!isDesktop ? isSelected : undefined}
                    className="group flex w-full items-center gap-3 py-2.5 text-left font-mono text-mono tracking-tight lg:py-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'w-2 shrink-0 transition-opacity',
                        isSelected ? 'text-signal opacity-100' : 'opacity-0',
                      )}
                    >
                      ▸
                    </span>
                    <span className="truncate">
                      <span className="text-faint tabular-nums">{pad(index + 1)}_</span>
                      <span
                        className={cn(
                          'transition-colors',
                          isSelected ? 'text-ink' : 'text-muted group-hover:text-ink',
                        )}
                      >
                        {project.slug}
                      </span>
                    </span>
                    <span className="ml-auto shrink-0 text-micro text-faint tabular-nums">{project.year}</span>
                  </button>

                  {!isDesktop && (
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 pt-2">
                            <ProjectDetail project={project} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>

        {isDesktop && (
          <div>
            <AnimatePresence mode="wait">
              {current ? (
                <ProjectDetail key={current.id} project={current} />
              ) : (
                <p className="font-mono text-mono text-faint">{ui.labels.selectProject}</p>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </Section>
  )
}
