import { cn } from '@/lib/utils'

export function Badge({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center border border-rule px-2.5 py-1.5 font-mono text-[0.8125rem] tracking-tight text-ink-soft transition-colors hover:border-rule-strong hover:text-ink',
        className,
      )}
    >
      {children}
    </span>
  )
}
