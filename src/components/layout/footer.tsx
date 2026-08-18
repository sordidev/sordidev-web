import { ArrowUp } from 'lucide-react'
import { Container } from '@/components/layout/section'
import { Caret, Prompt } from '@/components/terminal/prompt'
import { personal, seo, ui } from '@/data/portfolio'
import { goToSection } from '@/lib/navigation'

export function Footer() {
  return (
    <footer className="pb-16 pt-2">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-mono">
              <Prompt />
              <Caret className="ml-2 text-signal" />
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <button
              type="button"
              onClick={() => goToSection('home')}
              className="group inline-flex items-center gap-2 self-start font-mono text-micro text-muted transition-colors hover:text-ink sm:self-auto"
            >
              {ui.labels.backToTop}
              <ArrowUp className="size-3 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:-translate-y-0.5" />
            </button>
            <p className="font-mono text-micro text-faint">
              © {new Date().getFullYear()} {personal.name} · {seo.shortTitle}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
