import { render, screen, act } from '@testing-library/react'
import Clock from './Clock'

describe('Clock', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('muestra el título Reloj', () => {
    render(<Clock />)
    expect(screen.getByText('Reloj')).toBeInTheDocument()
  })

  it('muestra la hora en un formato válido', () => {
    render(<Clock />)
    expect(screen.getByText(/\d{1,2}:\d{2}:\d{2}/)).toBeInTheDocument()
  })

  it('actualiza la hora después de 1 segundo', async () => {
    vi.setSystemTime(new Date('2024-06-01T10:00:00'))
    render(<Clock />)

    const before = screen.getByText(/\d{1,2}:\d{2}:\d{2}/).textContent

    vi.setSystemTime(new Date('2024-06-01T10:00:05'))
    await act(() => vi.advanceTimersByTime(5000))

    const after = screen.getByText(/\d{1,2}:\d{2}:\d{2}/).textContent
    expect(before).not.toBe(after)
  })
})
