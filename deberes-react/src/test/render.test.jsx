import { render, screen } from '@testing-library/react'
import StudentList from '../components/extra/StudentList'

it('1', () => {
  render(<StudentList />)
  const items = screen.getAllByTestId('student-item')
  const codes = items.map(el => el.textContent.split('—')[1].trim())
  expect(codes).toEqual(['2a', '2a', '5e', 'b3', 'c1', 'f7'])
})

it('2', () => {
  render(<StudentList />)
  const items = screen.getAllByTestId('student-item')
  expect(items[0].textContent).toContain('Beatriz')
  expect(items[1].textContent).toContain('Diana')
})

it('3', () => {
  render(<StudentList />)
  expect(screen.getByRole('status')).toBeInTheDocument()
})
