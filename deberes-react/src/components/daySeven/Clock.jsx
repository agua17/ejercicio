import { useState, useEffect } from 'react'

// No funciona y no sabemos por que...
export default function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(id)
  })

  return (
    <div>
      <h2>Reloj</h2>
      <p>{time}</p>
    </div>
  )
}
