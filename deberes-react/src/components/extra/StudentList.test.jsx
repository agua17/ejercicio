import { render, screen } from '@testing-library/react'
import StudentList from './StudentList'

describe('StudentList', () => {
  it('ordena los estudiantes por code ascendente', () => {
    render(<StudentList />)
    const items = screen.getAllByTestId('student-item')
    const codes = items.map(el => el.textContent.split('—')[1].trim())
    expect(codes).toEqual(['2a', '2a', '5e', 'b3', 'c1', 'f7'])
  })

  it('en caso de colisión de code, ordena por nombre alfabéticamente', () => {
    render(<StudentList />)
    const items = screen.getAllByTestId('student-item')
    // Beatriz y Diana comparten code '2a' — Beatriz va primero por orden alfabético
    expect(items[0].textContent).toContain('Beatriz')
    expect(items[1].textContent).toContain('Diana')
  })

  it('muestra un banner de éxito cuando el orden es correcto', () => {
    render(<StudentList />)
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByRole('status').textContent).toBe('El orden es correcto')
  })
})
