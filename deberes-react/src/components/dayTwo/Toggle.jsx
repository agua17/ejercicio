import { useState } from 'react'

// No funciona y no sabemos por que...

export default function Toggle() {
  const [isOn, setIsOn] = useState(false)

  function handleToggle() {
    setIsOn(isOn)
  }

  return (
    <div>
      <p>Estado: {isOn ? 'ON' : 'OFF'}</p>
      <button onClick={handleToggle}>Cambiar estado</button>
    </div>
  )
}
