import { createContext, use } from 'react'
import type { ThemeName, ThemePreference } from '@/types/portfolio'

export interface ThemeContextValue {
  preference: ThemePreference
  theme: ThemeName
  setPreference: (preference: ThemePreference) => void
  toggle: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const context = use(ThemeContext)
  if (!context) throw new Error('useTheme deve ser usado dentro de ThemeProvider')
  return context
}
