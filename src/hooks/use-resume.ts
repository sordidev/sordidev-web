import { createContext, use } from 'react'

export interface ResumeContextValue {
  open: boolean
  openResume: () => void
  setOpen: (open: boolean) => void
}

export const ResumeContext = createContext<ResumeContextValue | null>(null)

export function useResume() {
  const context = use(ResumeContext)
  if (!context) throw new Error('useResume deve ser usado dentro de ResumeProvider')
  return context
}
