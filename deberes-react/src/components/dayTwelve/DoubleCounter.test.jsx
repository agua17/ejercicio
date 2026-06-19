import { render, screen } from '@testing-library/react'
import DoubleCounter from './DoubleCounter'

describe('DoubleCounter', () => {
  it('muestra todas las descripciones de transacciones', () => {
    render(<DoubleCounter />)
    expect(screen.getByText('Sueldo')).toBeInTheDocument()
    expect(screen.getByText('Supermercado')).toBeInTheDocument()
    expect(screen.getByText('Autobús mensual')).toBeInTheDocument()
    expect(screen.getByText(/streaming/i)).toBeInTheDocument()
  })

  it('muestra los iconos de categoría correctos', () => {
    render(<DoubleCounter />)
    expect(screen.getByText('💰')).toBeInTheDocument()
    expect(screen.getByText('🍕')).toBeInTheDocument()
    expect(screen.getByText('🚌')).toBeInTheDocument()
    expect(screen.getByText('🎮')).toBeInTheDocument()
  })

  it('muestra el total de ingresos correctamente (+1500€)', () => {
    render(<DoubleCounter />)
    expect(screen.getByText('+1500€')).toBeInTheDocument()
  })

  it('muestra el total de gastos correctamente (-138€)', () => {
    render(<DoubleCounter />)
    expect(screen.getByText('-138€')).toBeInTheDocument()
  })

  it('muestra el balance correcto (1362€)', () => {
    render(<DoubleCounter />)
    expect(screen.getByText(/1362/)).toBeInTheDocument()
  })
})
