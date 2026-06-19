import { render, screen } from '@testing-library/react'
import Greeting from './Greeting'

describe('Greeting', () => {
  it('muestra el nombre recibido por props', () => {
    render(<Greeting name="React" />)
    expect(screen.getByText('Hola, React!')).toBeInTheDocument()
  })

  it('no muestra "mundo" cuando se pasa un nombre', () => {
    render(<Greeting name="React" />)
    expect(screen.queryByText('Hola, mundo!')).not.toBeInTheDocument()
  })

  it('funciona con nombres diferentes', () => {
    render(<Greeting name="María" />)
    expect(screen.getByText('Hola, María!')).toBeInTheDocument()
  })
})
