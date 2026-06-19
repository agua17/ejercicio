import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ThemeToggle from './ThemeToggle'

describe('ThemeToggle', () => {
  it('muestra la sección de Apariencia', () => {
    render(<ThemeToggle />)
    expect(screen.getByText('Apariencia')).toBeInTheDocument()
  })

  it('muestra la sección de General', () => {
    render(<ThemeToggle />)
    expect(screen.getByText('General')).toBeInTheDocument()
  })

  it('el toggle de modo oscuro empieza desactivado', () => {
    render(<ThemeToggle />)
    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes[0]).not.toBeChecked()
  })

  it('el toggle de modo oscuro se activa al hacer click', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    const checkboxes = screen.getAllByRole('checkbox')
    await user.click(checkboxes[0])

    expect(checkboxes[0]).toBeChecked()
  })

  it('el toggle de notificaciones empieza activado', () => {
    render(<ThemeToggle />)
    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes[1]).toBeChecked()
  })

  it('el selector de idioma muestra las opciones disponibles', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    const selects = screen.getAllByRole('combobox')
    expect(selects.length).toBe(2)
  })

  it('el selector de idioma cambia al seleccionar una opción', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    const selects = screen.getAllByRole('combobox')
    await user.selectOptions(selects[1], 'en')

    expect(selects[1]).toHaveValue('en')
  })
})
