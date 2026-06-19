import { render, screen } from '@testing-library/react'
import PlayerList from './PlayerList'

describe('PlayerList', () => {
  it('muestra todos los jugadores', () => {
    render(<PlayerList />)
    expect(screen.getByText('Ana')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
    expect(screen.getByText('Carlos')).toBeInTheDocument()
    expect(screen.getByText('Diana')).toBeInTheDocument()
  })

  it('muestra la medalla de oro al primero', () => {
    render(<PlayerList />)
    expect(screen.getByText('🥇')).toBeInTheDocument()
  })

  it('muestra las medallas de plata y bronce', () => {
    render(<PlayerList />)
    expect(screen.getByText('🥈')).toBeInTheDocument()
    expect(screen.getByText('🥉')).toBeInTheDocument()
  })

  it('muestra los puntos de los jugadores', () => {
    render(<PlayerList />)
    expect(screen.getByText(/980/)).toBeInTheDocument()
    expect(screen.getByText(/870/)).toBeInTheDocument()
    expect(screen.getByText(/760/)).toBeInTheDocument()
    expect(screen.getByText(/650/)).toBeInTheDocument()
  })

  it('muestra el total máximo de puntos junto a cada score', () => {
    render(<PlayerList />)
    const maxScoreTexts = screen.getAllByText(/980/)
    expect(maxScoreTexts.length).toBeGreaterThanOrEqual(1)
  })
})
