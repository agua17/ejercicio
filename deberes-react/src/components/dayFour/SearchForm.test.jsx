import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchForm from './SearchForm'

describe('SearchForm', () => {
  it('llama a onSearch con el valor del input al enviar el formulario', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<SearchForm onSearch={onSearch} />)

    await user.type(screen.getByPlaceholderText('Buscar...'), 'react hooks')
    await user.click(screen.getByRole('button', { name: /buscar/i }))

    expect(onSearch).toHaveBeenCalledTimes(1)
    expect(onSearch).toHaveBeenCalledWith('react hooks')
  })

  it('llama a onSearch con un string vacío si no se ha escrito nada', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<SearchForm onSearch={onSearch} />)

    await user.click(screen.getByRole('button', { name: /buscar/i }))

    expect(onSearch).toHaveBeenCalledWith('')
  })
})
