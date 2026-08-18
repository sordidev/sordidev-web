import { useCallback, useState } from 'react'
import { settings } from '@/data/portfolio'

const SESSION_KEY = 'portfolio-boot'

function shouldBoot() {
  if (!settings.boot.enabled) return false
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (window.location.hash) return false
  return window.sessionStorage.getItem(SESSION_KEY) !== 'done'
}

export function useBoot() {
  const [booting, setBooting] = useState(shouldBoot)

  const finish = useCallback(() => {
    window.sessionStorage.setItem(SESSION_KEY, 'done')
    setBooting(false)
  }, [])

  return { booting, finish }
}
