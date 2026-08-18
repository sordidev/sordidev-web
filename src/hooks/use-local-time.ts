import { useEffect, useState } from 'react'

export function useLocalTime(timeZone: string, locale = 'pt-BR') {
  const [time, setTime] = useState(() => format(timeZone, locale))

  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone, locale)), 1000)
    return () => clearInterval(id)
  }, [timeZone, locale])

  return time
}

function format(timeZone: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return ''
  }
}
