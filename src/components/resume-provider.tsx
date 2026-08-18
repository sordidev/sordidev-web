import { Suspense, lazy, useCallback, useMemo, useState, type ReactNode } from 'react'
import { ResumeContext } from '@/hooks/use-resume'

const ResumeDialog = lazy(() =>
  import('@/components/resume-dialog').then((module) => ({ default: module.ResumeDialog })),
)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const openResume = useCallback(() => {
    setMounted(true)
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ open, openResume, setOpen }), [open, openResume])

  return (
    <ResumeContext value={value}>
      {children}
      {mounted && (
        <Suspense fallback={null}>
          <ResumeDialog open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </ResumeContext>
  )
}
