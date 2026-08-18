import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

export function BorderBeam({ duration = 7, className }: { duration?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('beam', className)}
      style={{ '--beam-duration': `${duration}s` } as CSSProperties}
    />
  )
}
