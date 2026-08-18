import { useEffect, useRef, useState } from 'react'
import { Caret } from '@/components/terminal/prompt'

interface TypedTextProps {
  text: string
  charDelay?: number
  startDelay?: number
  onDone?: () => void
  caret?: boolean
  className?: string
}

export function TypedText({ text, charDelay = 30, startDelay = 0, onDone, caret = false, className }: TypedTextProps) {
  const [count, setCount] = useState(0)
  const done = useRef(onDone)
  done.current = onDone

  useEffect(() => {
    setCount(0)
    let index = 0
    let interval: ReturnType<typeof setInterval>

    const start = setTimeout(() => {
      interval = setInterval(() => {
        index += 1
        setCount(index)
        if (index >= text.length) {
          clearInterval(interval)
          done.current?.()
        }
      }, charDelay)
    }, startDelay)

    return () => {
      clearTimeout(start)
      clearInterval(interval)
    }
  }, [text, charDelay, startDelay])

  return (
    <span className={className}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className="sr-only">{text}</span>
      {caret && count >= text.length && <Caret className="ml-1" />}
    </span>
  )
}
