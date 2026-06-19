import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import InputField from './InputField'

describe('InputField', () => {
  it('muestra un textarea', () => {
    render(<InputField />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('muestra 140 caracteres restantes al inicio', () => {
    render(<InputField />)
    expect(screen.getByText(/140/)).toBeInTheDocument()
  })

  it('actualiza el contador al escribir', async () => {
    const user = userEvent.setup()
    render(<InputField />)

    await user.type(screen.getByRole('textbox'), 'Hola')

    expect(screen.getByText(/136/)).toBeInTheDocument()
  })

  it('el textarea acepta texto', async () => {
    const user = userEvent.setup()
    render(<InputField />)

    await user.type(screen.getByRole('textbox'), 'React mola')

    expect(screen.getByRole('textbox')).toHaveValue('React mola')
  })

  it('muestra 0 caracteres restantes al llegar al límite', async () => {
    const user = userEvent.setup()
    render(<InputField />)

    await user.type(screen.getByRole('textbox'), 'a'.repeat(140))

    expect(screen.getByText(/^0$/)).toBeInTheDocument()
  })
})
