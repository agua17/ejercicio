import { useState } from 'react'

// No funciona y no sabemos por que...
export default function ColorPicker() {
  const [colors, setColors] = useState(['Rojo', 'Verde', 'Azul'])

  function addColor() {
    colors.push('Amarillo')
    setColors(colors)
  }

  return (
    <div>
      <ul>
        {colors.map((color, i) => (
          <li key={i}>{color}</li>
        ))}
      </ul>
      <button onClick={addColor}>Añadir Amarillo</button>
    </div>
  )
}
