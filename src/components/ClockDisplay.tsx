import { useState, useEffect } from 'react'

export function ClockDisplay() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const pad = (n: number) => String(n).padStart(2, '0')
  const display = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`

  return (
    <span className="text-amber-300 font-mono text-lg tracking-widest">
      🕐 {display}
    </span>
  )
}
