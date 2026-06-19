import { render, screen } from '@testing-library/react'
import ShowMessage from './ShowMessage'

const user = {
  name: 'Ana García',
  email: 'ana@example.com',
  initials: 'AG',
  role: 'admin',
}

describe('ShowMessage', () => {
  it('muestra las iniciales del usuario', () => {
    render(<ShowMessage isLoggedIn={true} user={user} />)
    expect(screen.getByText('AG')).toBeInTheDocument()
  })

  it('muestra el nombre completo', () => {
    render(<ShowMessage isLoggedIn={true} user={user} />)
    expect(screen.getByText('Ana García')).toBeInTheDocument()
  })

  it('muestra el email', () => {
    render(<ShowMessage isLoggedIn={true} user={user} />)
    expect(screen.getByText('ana@example.com')).toBeInTheDocument()
  })

  it('muestra el rol', () => {
    render(<ShowMessage isLoggedIn={true} user={user} />)
    expect(screen.getByText('admin')).toBeInTheDocument()
  })

  it('muestra un mensaje de inicio de sesión cuando no está autenticado', () => {
    render(<ShowMessage isLoggedIn={false} user={user} />)
    expect(screen.getByText(/inicia sesión/i)).toBeInTheDocument()
  })

  it('no muestra el perfil cuando no está autenticado', () => {
    render(<ShowMessage isLoggedIn={false} user={user} />)
    expect(screen.queryByText('Ana García')).not.toBeInTheDocument()
  })
})
