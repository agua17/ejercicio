import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ColorPicker from './ColorPicker'

describe('ColorPicker', () => {
  it('muestra los colores iniciales', () => {
    render(<ColorPicker />)
    expect(screen.getByText('Rojo')).toBeInTheDocument()
    expect(screen.getByText('Verde')).toBeInTheDocument()
    expect(screen.getByText('Azul')).toBeInTheDocument()
  })

  it('muestra Amarillo después de hacer click en el botón', async () => {
    const user = userEvent.setup()
    render(<ColorPicker />)

    await user.click(screen.getByRole('button', { name: /añadir amarillo/i }))

    expect(screen.getByText('Amarillo')).toBeInTheDocument()
  })

  it('la lista crece con cada click', async () => {
    const user = userEvent.setup()
    render(<ColorPicker />)

    const button = screen.getByRole('button', { name: /añadir amarillo/i })
    await user.click(button)
    await user.click(button)

    const items = screen.getAllByRole('listitem')
    expect(items.length).toBe(5)
  })
})
