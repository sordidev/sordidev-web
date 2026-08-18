import { ChevronUp } from 'lucide-react'
import { Prompt } from '@/components/terminal/prompt'
import { personal, settings, shell, ui } from '@/data/portfolio'
import { useLocalTime } from '@/hooks/use-local-time'
import { useScrollProgress } from '@/hooks/use-scroll-progress'

const BAR_CELLS = 12

interface StatusBarProps {
  active: string
  onOpenNav: () => void
}

export function StatusBar({ active, onOpenNav }: StatusBarProps) {
  const time = useLocalTime(personal.timezone)
  const progress = useScrollProgress()
  const item = ui.nav.find((entry) => entry.id === active)
  const filled = Math.round(progress * BAR_CELLS)

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper/70 backdrop-blur-lg">
      <button
        type="button"
        onClick={onOpenNav}
        aria-label={ui.labels.openNav}
        className="mx-auto flex h-9 w-full max-w-[70rem] items-center gap-3 px-6 text-left transition-colors hover:bg-sunken sm:px-10"
      >
        <Prompt user={shell.visitor} path={active === 'home' ? '~' : `~/${active}`} className="text-micro" />
        <span className="hidden truncate font-mono text-micro text-faint sm:inline">{item?.hint}</span>

        <span className="ml-auto flex items-center gap-3 font-mono text-micro text-faint">
          <span className="hidden items-center gap-2 sm:flex" aria-hidden="true">
            <span>
              <span className="text-ink-soft">{'█'.repeat(filled)}</span>
              <span className="text-rule-strong">{'░'.repeat(BAR_CELLS - filled)}</span>
            </span>
            <span className="w-8 tabular-nums text-muted">{Math.round(progress * 100)}%</span>
          </span>
          <kbd className="hidden font-mono md:inline">⌘K</kbd>
          {settings.statusBar.clock && <span className="tabular-nums text-muted">{time}</span>}
          <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
          <ChevronUp className="size-3.5 md:hidden" />
        </span>
      </button>
    </div>
  )
}
