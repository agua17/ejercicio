import { render, screen } from '@testing-library/react'
import TaskList from './TaskList'

describe('TaskList', () => {
  it('muestra solo las tareas pendientes', () => {
    render(<TaskList />)

    expect(screen.getByText('Practicar hooks')).toBeInTheDocument()
    expect(screen.getByText('Hacer los ejercicios')).toBeInTheDocument()
  })

  it('no muestra las tareas completadas', () => {
    render(<TaskList />)

    expect(screen.queryByText('Aprender React')).not.toBeInTheDocument()
    expect(screen.queryByText('Repasar JSX')).not.toBeInTheDocument()
  })

  it('muestra el mensaje cuando no hay tareas pendientes', () => {
    render(<TaskList />)

    expect(screen.queryByText('No hay tareas pendientes')).not.toBeInTheDocument()
  })
})
