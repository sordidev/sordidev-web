import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'
import { CommandLine } from '@/components/terminal/command-line'
import { cn } from '@/lib/utils'

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[70rem] px-6 sm:px-10', className)}>{children}</div>
}

interface SectionProps {
  id: string
  command: string
  title: string
  path?: string
  children: ReactNode
  className?: string
}

export function Section({ id, command, title, path, children, className }: SectionProps) {
  return (
    <section
      id={id}
      data-section={id}
      aria-labelledby={`${id}-title`}
      className={cn('py-12 sm:py-16 lg:py-20', className)}
    >
      <Container>
        <Reveal>
          <CommandLine as="h2" id={`${id}-title`} command={command} title={title} path={path} />
        </Reveal>
        <div className="mt-6 sm:mt-8">{children}</div>
      </Container>
    </section>
  )
}
