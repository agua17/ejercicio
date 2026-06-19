import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Multiplier from './Multiplier'

describe('Multiplier', () => {
  it('muestra los tres productos', () => {
    render(<Multiplier />)
    expect(screen.getByText(/manzana/i)).toBeInTheDocument()
    expect(screen.getByText(/pan/i)).toBeInTheDocument()
    expect(screen.getByText(/leche/i)).toBeInTheDocument()
  })

  it('muestra el precio de cada producto', () => {
    render(<Multiplier />)
    expect(screen.getByText(/1[,.]20/)).toBeInTheDocument()
    expect(screen.getByText(/0[,.]90/)).toBeInTheDocument()
    expect(screen.getByText(/1[,.]50/)).toBeInTheDocument()
  })

  it('muestra el total del carrito', () => {
    render(<Multiplier />)
    expect(screen.getByText(/total/i)).toBeInTheDocument()
  })

  it('el total empieza en 0', () => {
    render(<Multiplier />)
    expect(screen.getByText(/0[,.]00|0 €|total.*0/i)).toBeInTheDocument()
  })

  it('el total aumenta al añadir un producto', async () => {
    const user = userEvent.setup()
    render(<Multiplier />)

    const addButtons = screen.getAllByRole('button', { name: /\+/ })
    await user.click(addButtons[0])

    expect(screen.getByText(/1[,.]20/)).toBeInTheDocument()
  })

  it('muestra la cantidad de cada producto', () => {
    render(<Multiplier />)
    const zeros = screen.getAllByText('0')
    expect(zeros.length).toBeGreaterThanOrEqual(3)
  })
})
