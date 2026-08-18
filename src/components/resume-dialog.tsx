import { Download, Printer, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge } from '@/components/badge'
import { Prompt } from '@/components/terminal/prompt'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import {
  certificates,
  education,
  experience,
  personal,
  skills,
  social,
  ui,
} from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface ResumeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const contactLinks = social.filter((link) => link.id !== 'resume')

export function ResumeDialog({ open, onOpenChange }: ResumeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-resume
        aria-describedby="resume-description"
        className="flex max-h-[calc(100dvh-1rem)] flex-col top-2 sm:top-[6vh] sm:max-h-[86vh] sm:w-[min(48rem,calc(100vw-2rem))]"
      >
        <div
          data-resume-chrome
          className="flex shrink-0 items-center gap-3 border-b border-rule px-4 py-3 sm:px-6"
        >
          <p className="min-w-0 truncate font-mono text-mono tracking-tight">
            <Prompt className="text-micro" />
            <span className="text-ink"> {ui.commands.resume}</span>
          </p>

          <DialogClose
            aria-label={ui.labels.closeResume}
            className="ml-auto shrink-0 text-faint transition-colors hover:text-ink"
          >
            <X className="size-4" />
          </DialogClose>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-8 sm:py-8">
          <DialogTitle asChild>
            <h2 className="text-[clamp(1.5rem,4vw,2rem)] font-medium leading-none tracking-[-0.03em] text-ink">
              {personal.name}
            </h2>
          </DialogTitle>

          <p className="mt-2.5 font-mono text-mono text-muted">
            {personal.role} · {personal.location}
          </p>

          <DialogDescription id="resume-description" className="sr-only">
            {ui.labels.resumeDescription}
          </DialogDescription>

          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-micro">
            {contactLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer noopener' : undefined}
                  className="text-muted decoration-rule-strong underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {link.handle}
                </a>
              </li>
            ))}
          </ul>

          <ResumeBlock title={ui.labels.resumeExperience}>
            <ol className="space-y-6">
              {experience.map((entry) => (
                <li key={entry.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[1rem] font-medium leading-none tracking-tight text-ink">{entry.role}</h4>
                    <p className="font-mono text-micro text-faint tabular-nums">{entry.period}</p>
                  </div>

                  <p className="mt-2 font-mono text-micro text-muted">
                    {entry.company} · {entry.location}
                  </p>

                  <ul className="mt-2.5 space-y-1">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex max-w-[68ch] gap-2.5 text-[0.9375rem] leading-relaxed text-muted">
                        <span aria-hidden="true" className="font-mono text-faint">
                          ·
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {entry.tech.map((tech) => (
                      <li key={tech}>
                        <Badge className="px-2 py-1 text-[0.75rem]">{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </ResumeBlock>

          <ResumeBlock title={ui.labels.resumeSkills}>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {skills.map((group) => (
                <div key={group.id} className="break-inside-avoid">
                  <dt className="font-mono text-micro text-faint">{group.label}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </ResumeBlock>

          <div className="grid gap-x-10 sm:grid-cols-2">
            <ResumeBlock title={ui.labels.education}>
              <ul className="space-y-4">
                {education.map((item) => (
                  <li key={item.id} className="break-inside-avoid">
                    <p className="text-[0.9375rem] leading-snug tracking-tight text-ink">{item.degree}</p>
                    <p className="mt-1 font-mono text-micro text-muted">{item.institution}</p>
                    <p className="mt-1 font-mono text-micro text-faint tabular-nums">{item.period}</p>
                  </li>
                ))}
              </ul>
            </ResumeBlock>

            {certificates.length > 0 && (
              <ResumeBlock title={ui.labels.certificates}>
                <ul className="space-y-4">
                  {certificates.map((item) => (
                    <li key={item.id} className="break-inside-avoid">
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
              </ResumeBlock>
            )}
          </div>
        </div>

        <div
          data-resume-chrome
          className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule px-4 py-3 sm:px-6"
        >
          <a
            href={personal.resumeUrl}
            download
            className="group inline-flex items-center gap-2 font-mono text-mono tracking-tight text-ink transition-opacity hover:opacity-70"
          >
            <Download className="size-3.5 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:translate-y-0.5" />
            {ui.labels.downloadResume}
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 font-mono text-mono tracking-tight text-muted transition-colors hover:text-ink"
          >
            <Printer className="size-3.5" />
            {ui.labels.printResume}
          </button>

          <span className="ml-auto hidden font-mono text-micro text-faint sm:inline">{ui.labels.navHintClose}</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ResumeBlock({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn('mt-8 border-t border-rule pt-5', className)}>
      <h3 className="font-mono text-micro text-faint">
        <span className="text-decor">## </span>
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  )
}
