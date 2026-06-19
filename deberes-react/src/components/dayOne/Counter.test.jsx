import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from './Counter'

describe('Counter', () => {
  it('muestra el contador a 0 al inicio', () => {
    render(<Counter />)
    expect(screen.getByText('Contador: 0')).toBeInTheDocument()
  })

  it('incrementa el contador al hacer click en el botón', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    await user.click(screen.getByRole('button', { name: /incrementar/i }))

    expect(screen.getByText('Contador: 1')).toBeInTheDocument()
  })

  it('incrementa varias veces correctamente', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const button = screen.getByRole('button', { name: /incrementar/i })
    await user.click(button)
    await user.click(button)
    await user.click(button)

    expect(screen.getByText('Contador: 3')).toBeInTheDocument()
  })
})
