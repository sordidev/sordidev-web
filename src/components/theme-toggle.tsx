import { Moon, Sun } from 'lucide-react'
import { ui } from '@/data/portfolio'
import { useTheme } from '@/hooks/use-theme'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ui.labels.toggleTheme}
      title={ui.labels.toggleTheme}
      className={cn(
        'relative grid size-8 place-items-center rounded-[2px] text-muted transition-colors hover:bg-sunken hover:text-ink',
        className,
      )}
    >
      <Sun
        className={cn(
          'absolute size-4 transition-[opacity,rotate,scale] duration-300 ease-[var(--ease-out-quint)]',
          theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0',
        )}
      />
      <Moon
        className={cn(
          'absolute size-4 transition-[opacity,rotate,scale] duration-300 ease-[var(--ease-out-quint)]',
          theme === 'dark' ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100',
        )}
      />
    </button>
  )
}
