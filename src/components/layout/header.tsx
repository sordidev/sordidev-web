import { motion } from 'motion/react'
import { Prompt } from '@/components/terminal/prompt'
import { ThemeToggle } from '@/components/theme-toggle'
import { ui } from '@/data/portfolio'
import { goToSection } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function Header({ active }: { active: string }) {
  return (
    <header className="fixed inset-x-0 top-3 z-40 flex justify-center px-3 sm:top-4">
      <div className="glass flex h-10 items-center gap-1 rounded-xl px-2 sm:h-11 sm:gap-2 sm:px-2.5">
        <button
          type="button"
          onClick={() => goToSection('home')}
          aria-label="home"
          className="shrink-0 rounded-lg px-2 py-1 text-mono transition-opacity hover:opacity-60"
        >
          <Prompt path={active === 'home' ? '~' : `~/${active}`} />
        </button>

        <span aria-hidden="true" className="hidden h-4 w-px bg-rule md:block" />

        <nav aria-label="Seções" className="hidden items-center md:flex">
          {ui.nav.map((item) => {
            const isActive = item.id === active
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSection(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative rounded-lg px-2.5 py-1.5 font-mono text-mono tracking-tight transition-colors',
                  isActive ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-ink/[0.055] dark:bg-white/[0.07]"
                  />
                )}
                {item.label}
              </button>
            )
          })}
        </nav>

        <span aria-hidden="true" className="hidden h-4 w-px bg-rule md:block" />

        <ThemeToggle className="size-7 shrink-0 rounded-lg" />
      </div>
    </header>
  )
}
