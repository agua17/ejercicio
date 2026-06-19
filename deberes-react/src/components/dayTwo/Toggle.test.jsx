import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Toggle from './Toggle'

describe('Toggle', () => {
  it('muestra OFF al inicio', () => {
    render(<Toggle />)
    expect(screen.getByText('Estado: OFF')).toBeInTheDocument()
  })

  it('cambia a ON al hacer click', async () => {
    const user = userEvent.setup()
    render(<Toggle />)

    await user.click(screen.getByRole('button', { name: /cambiar estado/i }))

    expect(screen.getByText('Estado: ON')).toBeInTheDocument()
  })

  it('vuelve a OFF al hacer click dos veces', async () => {
    const user = userEvent.setup()
    render(<Toggle />)

    const button = screen.getByRole('button', { name: /cambiar estado/i })
    await user.click(button)
    await user.click(button)

    expect(screen.getByText('Estado: OFF')).toBeInTheDocument()
  })
})
