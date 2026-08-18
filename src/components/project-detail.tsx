import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Badge } from '@/components/badge'
import { Spotlight } from '@/components/spotlight'
import { GithubIcon } from '@/components/brand-icons'
import { ui } from '@/data/portfolio'
import type { Project } from '@/types/portfolio'

export function ProjectDetail({ project }: { project: Project }) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      key={project.id}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-mono tracking-tight text-ink">{project.name}</p>
        <p className="font-mono text-micro text-faint tabular-nums">{project.year}</p>
      </div>

      <div className="group relative mt-3 overflow-hidden border border-rule bg-sunken">
        <motion.img
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="block aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.012] dark:opacity-90"
        />

        {!reduced && (
          <motion.span
            aria-hidden="true"
            initial={{ top: '-30%' }}
            animate={{ top: '110%' }}
            transition={{ duration: 0.62, ease: 'linear' }}
            className="pointer-events-none absolute inset-x-0 h-[22%] bg-gradient-to-b from-transparent via-ink/[0.14] to-transparent dark:via-white/[0.16]"
          />
        )}

        <Spotlight size={280} />
      </div>

      <p className="mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-ink-soft">{project.description}</p>

      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-mono text-micro">
        <div className="flex gap-2">
          <dt className="text-faint">status</dt>
          <dd className="text-muted">{project.status}</dd>
        </div>
        {project.meta.map((entry) => (
          <div key={entry.label} className="flex gap-2">
            <dt className="text-faint">{entry.label}</dt>
            <dd className="text-muted">{entry.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        {project.links.repo && (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 font-mono text-mono text-muted transition-colors hover:text-ink"
          >
            <GithubIcon className="size-3.5" />
            {ui.labels.openRepo}
            <ArrowUpRight className="size-3.5 text-faint transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 font-mono text-mono text-ink transition-opacity hover:opacity-70"
          >
            {ui.labels.openProject}
            <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
      </div>
    </motion.div>
  )
}
