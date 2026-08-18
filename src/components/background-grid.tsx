import { useEffect, useRef } from 'react'
import { useTheme } from '@/hooks/use-theme'

const PITCH = 24
const DOT = 1.5
const FPS = 24
const FLICKER_CHANCE = 0.018
const EASING = 0.12
const SPOT_RADIUS = 160

export function BackgroundGrid() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const styles = getComputedStyle(document.documentElement)
    const color = styles.getPropertyValue('--decor').trim() || '#888888'
    const spotColor = styles.getPropertyValue('--ink').trim() || '#ffffff'
    const maxAlpha = theme === 'dark' ? 0.72 : 0.5
    const spotAlpha = theme === 'dark' ? 0.5 : 0.38

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let alphas = new Float32Array(0)
    let targets = new Float32Array(0)
    let frame = 0
    let last = 0
    let pointerX = -9999
    let pointerY = -9999
    let spotStrength = 0
    let spotTarget = 0

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const radiusSquared = SPOT_RADIUS * SPOT_RADIUS

      for (let row = 0; row < rows; row += 1) {
        const y = row * PITCH
        const dy = y - pointerY
        for (let col = 0; col < cols; col += 1) {
          const x = col * PITCH
          const base = alphas[row * cols + col] ?? 0
          const dx = x - pointerX
          const distance = dx * dx + dy * dy

          if (spotStrength > 0.01 && distance < radiusSquared) {
            const falloff = (1 - distance / radiusSquared) ** 2
            const lift = falloff * spotStrength
            ctx.fillStyle = spotColor
            ctx.globalAlpha = Math.min(1, base + lift * spotAlpha)
            ctx.fillRect(x, y, DOT + lift, DOT + lift)
            continue
          }

          ctx.fillStyle = color
          ctx.globalAlpha = base
          ctx.fillRect(x, y, DOT, DOT)
        }
      }

      ctx.globalAlpha = 1
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * ratio)
      canvas.height = Math.floor(height * ratio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      cols = Math.ceil(width / PITCH) + 1
      rows = Math.ceil(height / PITCH) + 1
      alphas = new Float32Array(cols * rows)
      targets = new Float32Array(cols * rows)
      for (let i = 0; i < alphas.length; i += 1) {
        alphas[i] = Math.random() * maxAlpha
        targets[i] = Math.random() * maxAlpha
      }
      draw()
    }

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick)
      if (document.hidden || time - last < 1000 / FPS) return
      last = time

      for (let i = 0; i < alphas.length; i += 1) {
        if (Math.random() < FLICKER_CHANCE) targets[i] = Math.random() * maxAlpha
        alphas[i] = (alphas[i] ?? 0) + ((targets[i] ?? 0) - (alphas[i] ?? 0)) * EASING
      }

      spotStrength += (spotTarget - spotStrength) * 0.1
      draw()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointerX = event.clientX
      pointerY = event.clientY
      spotTarget = 1
    }

    const onPointerLeave = () => {
      spotTarget = 0
    }

    resize()
    window.addEventListener('resize', resize)

    if (!reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('pointerleave', onPointerLeave)
      frame = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [theme])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_74%,transparent)]"
    />
  )
}
