import { shell } from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface PromptProps {
  user?: string
  path?: string
  showUser?: boolean
  className?: string
}

export function Prompt({ user = shell.user, path = '~', showUser = true, className }: PromptProps) {
  return (
    <span className={cn('font-mono select-none', className)}>
      {showUser && (
        <>
          <span className="text-muted">
            {user}@{shell.host}
          </span>
          <span className="text-faint">:</span>
        </>
      )}
      <span className="text-muted">{path}</span>
      <span className="text-faint">{shell.symbol}</span>
    </span>
  )
}

export function Caret({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block h-[0.95em] w-[0.5em] translate-y-[0.1em] bg-current [animation:blink_1.15s_steps(1)_infinite]', className)}
    />
  )
}
