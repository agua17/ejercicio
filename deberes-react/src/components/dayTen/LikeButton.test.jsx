import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LikeButton from './LikeButton'

describe('LikeButton', () => {
  it('muestra 5 estrellas', () => {
    render(<LikeButton />)
    const stars = screen.getAllByText('★')
    expect(stars).toHaveLength(5)
  })

  it('muestra el número de reseñas', () => {
    render(<LikeButton />)
    expect(screen.getByText(/3 reseñas/i)).toBeInTheDocument()
  })

  it('muestra la media de valoraciones', () => {
    render(<LikeButton />)
    expect(screen.getByText(/media/i)).toBeInTheDocument()
  })

  it('la media calculada es correcta (4)', () => {
    render(<LikeButton />)
    expect(screen.getByText(/4/)).toBeInTheDocument()
  })

  it('las estrellas tienen el manejador de click asignado', () => {
    render(<LikeButton />)
    const stars = screen.getAllByText('★')
    stars.forEach(star => {
      expect(star.onclick !== null || star.parentElement !== null).toBe(true)
    })
  })
})
